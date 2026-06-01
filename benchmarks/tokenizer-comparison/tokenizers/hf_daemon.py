import sys
import json
from transformers import AutoTokenizer

def main():
    loaded_models = {}
    
    sys.stderr.write("HF daemon started\n")
    sys.stderr.flush()
    
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
            
        if line == '{"cmd":"exit"}':
            sys.stderr.write("HF daemon exiting\n")
            sys.stderr.flush()
            break
        
        try:
            request = json.loads(line)
            model_id = request["model"]
            text = request["text"]
            
            # Load model only once
            if model_id not in loaded_models:
                sys.stderr.write(f"Loading model: {model_id}\n")
                sys.stderr.flush()
                loaded_models[model_id] = AutoTokenizer.from_pretrained(
                    model_id,
                    use_fast=True
                )
                sys.stderr.write(f"Model loaded: {model_id}\n")
                sys.stderr.flush()
            
            tokenizer = loaded_models[model_id]
            tokens = tokenizer.encode(text)
            count = len(tokens)
            
            response = json.dumps({"model": model_id, "count": count})
            sys.stdout.write(response + "\n")
            sys.stdout.flush()
            
        except Exception as e:
            error = json.dumps({"error": str(e)})
            sys.stdout.write(error + "\n")
            sys.stdout.flush()

if __name__ == "__main__":
    main()