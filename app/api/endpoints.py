from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from translator.languages import Language
import translator.service as service

router = APIRouter()

class TranslationRequest(BaseModel):
    code: str
    source_lang: Language
    target_lang: Language

class TranslationResponse(BaseModel):
    translated_code: str
    source_lang: Language
    target_lang: Language

@router.post("/translate", response_model=TranslationResponse)
async def translate_code_endpoint(request: TranslationRequest):
    try:
        translated_code = service.translate_code(
            request.code, request.source_lang, request.target_lang
        )
        return TranslationResponse(
            translated_code=translated_code,
            source_lang=request.source_lang,
            target_lang=request.target_lang
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
