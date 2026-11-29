import path from "path";
import { access } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const uploadsRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../uploads",
);

export const folderExists = async (file) => {
  try {
    const extension = path.extname(file.originalname).slice(1);
    const targetDir = path.join(uploadsRoot, extension);
    await access(targetDir);
    return true;
  } catch (err) {
    return false;
  }
};
