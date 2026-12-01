import { readFile } from "node:fs/promises";

export async function getAllProductData(category) {
  try {
    const fileContent = await readFile(
      new URL("../products/db.json", import.meta.url),
      {
        encoding: "utf-8",
      },
    );

    const parsedData = JSON.parse(fileContent);

    console.log("cat:", category);
    if (category === "undefined" || category === undefined) {
      return parsedData;
    }

    return parsedData.filter((product) => {
      return product.category.includes(category.trim());
    });
  } catch (err) {
    throw err;
  }
}
