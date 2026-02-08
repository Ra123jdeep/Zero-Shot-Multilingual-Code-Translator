from enum import Enum

class Language(str, Enum):
    PYTHON = "python"
    JAVA = "java"
    JAVASCRIPT = "javascript"
    CPP = "cpp"
    GO = "go"
    RUBY = "ruby"
    C_SHARP = "c_sharp"
    PHP = "php"

    @classmethod
    def list(cls):
        return list(map(lambda c: c.value, cls))
