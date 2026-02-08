from translator.model import CodeTranslatorModel
from translator.languages import Language

# Singleton instance placeholder
_model_instance = None

def get_model():
    global _model_instance
    if _model_instance is None:
        _model_instance = CodeTranslatorModel()
    return _model_instance

def translate_code(code: str, source_lang: Language, target_lang: Language) -> str:
    model = get_model()
    return model.translate(code, source_lang.value, target_lang.value)
