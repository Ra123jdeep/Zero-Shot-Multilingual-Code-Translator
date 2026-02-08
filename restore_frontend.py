import shutil
import os
import subprocess

def restore():
    base_src = "frontend_backup/src"
    target_src = "frontend/src"
    
    print("Restoring frontend files...")
    
    # Files to restore
    files = [
        ("app/globals.css", "app/globals.css"),
        ("app/layout.tsx", "app/layout.tsx"),
        ("app/page.tsx", "app/page.tsx"),
    ]
    
    for src, dst in files:
        src_path = os.path.join(base_src, src)
        dst_path = os.path.join(target_src, dst)
        if os.path.exists(src_path):
            shutil.copy2(src_path, dst_path)
            print(f"Restored {dst}")
        else:
            print(f"Warning: Source {src} not found")

    # Directories to restore
    dirs = ["components"]
    for d in dirs:
        src_path = os.path.join(base_src, d)
        dst_path = os.path.join(target_src, d)
        if os.path.exists(src_path):
            if os.path.exists(dst_path):
                shutil.rmtree(dst_path)
            shutil.copytree(src_path, dst_path)
            print(f"Restored directory {d}")
        else:
            print(f"Warning: Directory {d} not found")

    print("Installing additional dependencies...")
    subprocess.run("npm install lucide-react framer-motion @monaco-editor/react clsx tailwind-merge", shell=True, cwd="frontend", check=True)
    print("Frontend restoration complete.")

if __name__ == "__main__":
    restore()
