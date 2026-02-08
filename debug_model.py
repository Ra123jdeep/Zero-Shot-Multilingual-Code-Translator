try:
    from translator.model import CodeTranslatorModel
    print("Attempting to load model (InCoder-1B)...")
    model = CodeTranslatorModel() # Uses default config
    print("Model loaded successfully!")
    
    # Test 1: Python -> Java
    src = "print('Hello World')"
    res = model.translate(src, "python", "java")
    print(f"Translation (Python -> Java):\n{res}\n")
    
    # Test 2: Python -> C++
    res = model.translate(src, "python", "cpp")
    print(f"Translation (Python -> C++):\n{res}\n")
    
except Exception as e:
    print(f"Error: {e}")
    import traceback
    traceback.print_exc()
