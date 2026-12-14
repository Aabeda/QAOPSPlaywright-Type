import ExcelJs from 'exceljs';
import { test, expect }  from '@playwright/test'

interface ExcelChange {
    rowChange: number;
    columnChange: number;
    colNumber?: number;
}

interface ExcelPosition {
    row: number;
    column: number;
}

async function writeExcelTest(searchText: ExcelJs.CellValue, replaceTest: ExcelJs.CellValue, change: ExcelChange, filepath: string): Promise<void>{
    const Workbook = new ExcelJs.Workbook();
    await Workbook.xlsx.readFile(filepath)
    const Worksheet = Workbook.getWorksheet('Sheet1');
    if (!Worksheet) {
        throw new Error("Worksheet 'Sheet1' was not found");
    }
    const output = await readExcel(Worksheet, searchText);

    const cell = Worksheet.getCell(output.row + change.rowChange, output.column + (change.colNumber ?? change.columnChange));
    cell.value = replaceTest;
    await Workbook.xlsx.writeFile(filepath);
}

async function readExcel(Worksheet: ExcelJs.Worksheet, searchText: ExcelJs.CellValue): Promise<ExcelPosition> {
    const output: ExcelPosition = {row: -1, column: -1};

    Worksheet.eachRow((row: ExcelJs.Row, rowNumber: number) => {
        row.eachCell((cell: ExcelJs.Cell, colNumber: number) => {
            if (cell.value === searchText) {
                output.row = rowNumber;
                output.column = colNumber;
            }
        });
    });

    return output;
}

// writeExcelTest("Mango",350,{rowChange:0,columnChange:2},"C:\\Users\\DILSHAD AHMAD\\Downloads\\download.xlsx");

test("file upload-download", async({page})=> {
    const searchText = 'Mango';
    const updatedText = 350;
    await page.goto("https://rahulshettyacademy.com/upload-download-test/");
    const download = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole("button",{name:"Download"}).click()
    ]);
    await writeExcelTest(searchText,updatedText,{rowChange:0,columnChange:2},"C:\\Users\\DILSHAD AHMAD\\Downloads\\download.xlsx");
  
    await page.locator("#fileinput").setInputFiles("C:\\Users\\DILSHAD AHMAD\\Downloads\\download.xlsx");
    const desireLocator = page.getByRole('row').filter({ hasText: searchText });
    await expect(desireLocator.locator('[data-column-id="4"]')).toHaveText(updatedText.toString());

});


