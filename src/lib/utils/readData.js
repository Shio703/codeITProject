import { readFile } from "node:fs/promises";

const readData = async () => {
  const fileContent = await readFile(
    new URL("../products/db.json", import.meta.url),
    {
      encoding: "utf-8",
    },
  );
  return JSON.parse(fileContent);
};
export default readData;
