import { useRef } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { Button } from "./ui/button";

export function AvatarUpload({ value, onChange, onRemove }) {
  const inputRef = useRef(null);

  const handleFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange(String(reader.result));
    reader.readAsDataURL(file);
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-4">
      <p className="mb-3 text-sm font-medium text-slate-700 dark:text-slate-200">Profile Image</p>
      <div className="flex items-center gap-3">
        <div className="h-16 w-16 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          {value ? <img src={value} alt="avatar preview" className="h-full w-full object-cover" /> : null}
        </div>
        <div className="flex gap-2">
          <input ref={inputRef} type="file" className="hidden" accept="image/*" onChange={handleFile} />
          <Button variant="secondary" onClick={() => inputRef.current?.click()}>
            <ImagePlus size={16} className="mr-2" />
            Upload
          </Button>
          <Button variant="ghost" onClick={onRemove}>
            <Trash2 size={16} className="mr-2" />
            Remove
          </Button>
        </div>
      </div>
    </div>
  );
}
