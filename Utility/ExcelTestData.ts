import * as ExcelJS from 'exceljs';
import path from 'path';

export type EmployeeTestData = {
    'First Name': string;
    'Middle Name': string;
    'Last Name': string;
    'Employee ID': string;
};

export class TestData {
    private readonly filePath = path.resolve(__dirname, '..', 'testData', 'employees.xlsx');

    async getTestCaseData(testCaseName: string): Promise<EmployeeTestData> {
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(this.filePath);

        const worksheet = workbook.getWorksheet('Employees');
        if (!worksheet) {
            throw new Error(`Worksheet "Employees" was not found in ${this.filePath}`);
        }

        const headerRow = worksheet.getRow(1);
        const columnIndexes = new Map<string, number>();
        headerRow.eachCell((cell, columnIndex) => {
            const headerName = cell.text.trim();
            if (headerName) {
                columnIndexes.set(headerName.toLowerCase(), columnIndex);
            }
        });

        const requiredHeaders = [
            'TC Name',
            'First Name',
            'Middle Name',
            'Last Name',
            'Employee ID',
        ];
        for (const headerName of requiredHeaders) {
            if (!columnIndexes.has(headerName.toLowerCase())) {
                throw new Error(`Required header "${headerName}" was not found in row 1 of the Employees worksheet.`);
            }
        }

        const testCaseColumn = columnIndexes.get('tc name');
        if (testCaseColumn === undefined) {
            throw new Error('Required header "TC Name" was not found in row 1 of the Employees worksheet.');
        }

        const matchingRows: ExcelJS.Row[] = [];
        worksheet.eachRow((row, rowNumber) => {
            if (rowNumber > 1 && row.getCell(testCaseColumn).text.trim() === testCaseName.trim()) {
                matchingRows.push(row);
            }
        });

        if (matchingRows.length === 0) {
            throw new Error(`No employee test data found for test case "${testCaseName}".`);
        }
        if (matchingRows.length > 1) {
            throw new Error(`Multiple employee data rows found for test case "${testCaseName}".`);
        }

        const matchingRow = matchingRows[0];
        if (!matchingRow) {
            throw new Error(`No employee test data found for test case "${testCaseName}".`);
        }

        const employeeData: Partial<EmployeeTestData> = {};
        for (const [headerName, columnIndex] of columnIndexes) {
            if (headerName !== 'tc name') {
                const originalHeader = headerRow.getCell(columnIndex).text.trim();
                if (
                    originalHeader === 'First Name' ||
                    originalHeader === 'Middle Name' ||
                    originalHeader === 'Last Name' ||
                    originalHeader === 'Employee ID'
                ) {
                    employeeData[originalHeader] = matchingRow.getCell(columnIndex).text.trim();
                }
            }
        }

        const getRequiredValue = (headerName: keyof EmployeeTestData): string => {
            const value = employeeData[headerName];
            if (!value) {
                throw new Error(`The "${headerName}" value is empty for test case "${testCaseName}".`);
            }
            return value;
        };

        return {
            'First Name': getRequiredValue('First Name'),
            'Middle Name': getRequiredValue('Middle Name'),
            'Last Name': getRequiredValue('Last Name'),
            'Employee ID': getRequiredValue('Employee ID'),
        };
    }
}
