from transformers import AutoTokenizer, AutoModelForCausalLM
import torch
import traceback

class CodeTranslatorModel:
    def __init__(self, model_name="Salesforce/codegen-350M-multi"):
        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        print(f"Loading model {model_name} on {self.device}...")
        try:
            self.tokenizer = AutoTokenizer.from_pretrained(model_name)
            self.model = AutoModelForCausalLM.from_pretrained(model_name).to(self.device)
            print("Model loaded successfully.")
        except Exception as e:
            print(f"Error loading model: {e}")
            with open("model_error.txt", "w") as f:
                f.write(traceback.format_exc())
            raise e

    def _get_comment_style(self, lang: str) -> str:
        lang = lang.lower()
        if lang in ["python", "ruby", "perl", "shell"]:
            return "#"
        if lang in ["html", "xml"]:
            return "<!--"
        return "//"

    def translate(self, source_code: str, source_lang: str, target_lang: str) -> str:
        # CodeGen Prompting: Standard Comment Prompting
        # // Python
        # def add(a, b): return a + b
        # // Java
        # ...
        
        s_cmt = self._get_comment_style(source_lang)
        t_cmt = self._get_comment_style(target_lang)
        
        # We add a small example to guide it if needed, but 350M might struggle with few-shot context window.
        # Let's try direct prompting first.
        
        prompt = (
            f"{s_cmt} {source_lang} Code\n"
            f"{source_code}\n\n"
            f"{t_cmt} {target_lang} Code\n"
        )
        
        inputs = self.tokenizer(prompt, return_tensors="pt").to(self.device)
        
        # Generate
        with torch.no_grad():
            generated_ids = self.model.generate(
                inputs.input_ids, 
                max_length=inputs.input_ids.shape[1] + 128, 
                pad_token_id=self.tokenizer.eos_token_id,
                no_repeat_ngram_size=2
            )
            
        full_output = self.tokenizer.decode(generated_ids[0], skip_special_tokens=True)
        
        # Extract response
        if prompt in full_output:
            translated_code = full_output.split(prompt)[-1]
        else:
            translated_code = full_output[len(prompt):]
            
        # Stop at next language marker if generated
        if f"{s_cmt} " in translated_code: 
            translated_code = translated_code.split(f"{s_cmt} ")[0]
            
        return translated_code.strip()
