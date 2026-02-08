from transformers import RobertaTokenizer, T5ForConditionalGeneration
import torch

def test_prompts():
    model_name = "Salesforce/codet5-base"
    print(f"Loading {model_name}...")
    tokenizer = RobertaTokenizer.from_pretrained(model_name)
    model = T5ForConditionalGeneration.from_pretrained(model_name)
    
    device = "cuda" if torch.cuda.is_available() else "cpu"
    model = model.to(device)
    
    source_code = "def hello():\n    print('Hello World')"
    pairs = [
        ("python", "java"),
        ("python", "cpp"),
    ]
    
    prompts = [
        "Translate from {s} to {t}: {c}",
        "{s} to {t}: {c}",
        "translate {s} to {t}: {c}",
        "{c}", # Raw code
        "<s> {c} </s>" # With special tokens (tokenizer adds them usually)
    ]
    
    for s, t in pairs:
        print(f"\n--- Testing {s} -> {t} ---")
        for p_template in prompts:
            prompt = p_template.format(s=s, t=t, c=source_code)
            print(f"Prompt: {prompt}")
            input_ids = tokenizer(prompt, return_tensors="pt").input_ids.to(device)
            generated_ids = model.generate(input_ids, max_length=100)
            output = tokenizer.decode(generated_ids[0], skip_special_tokens=True)
            print(f"Output: {output}")

if __name__ == "__main__":
    test_prompts()
