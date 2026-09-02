import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// ─── LESSON 1: Introduction to Data Analytics & Excel Basics ─────
const lesson1Content = `
<h2>Why Data Analytics Matters</h2>
<p>We live in a world overflowing with information. Every transaction, every click, every sensor reading generates data. Organizations that can extract meaningful insights from this data gain a massive competitive advantage — they make better decisions, serve customers more effectively, and operate more efficiently. This is the essence of data analytics: turning raw data into actionable knowledge.</p>

<p>Data analytics is not just for scientists or engineers. Marketers use it to understand customer behavior. Farmers use it to optimize crop yields. Shop owners use it to manage inventory. Healthcare workers use it to track disease patterns. Regardless of your field, the ability to work with data is becoming as fundamental as reading and writing.</p>

<p>In Africa, data analytics is transforming entire industries. M-Pesa processes over a billion transactions per month in Kenya alone, and each transaction generates data that can be analyzed to understand spending patterns, detect fraud, and improve financial inclusion. The African Development Bank estimates that the continent's data economy will be worth $13 billion by 2025, creating enormous demand for professionals who can turn data into decisions. Whether you are in Lagos, Nairobi, Accra, or Cape Town, data skills are your passport to opportunity.</p>

<h3>The Four Types of Data Analytics</h3>
<p>Understanding the landscape of data analytics helps you know what questions you can answer:</p>
<ul>
<li><strong>Descriptive Analytics:</strong> What happened? This is the most common type — sales reports, website traffic summaries, inventory counts. It transforms raw data into summaries that describe the current or past state. For example, a Nairobi supermarket chain might use descriptive analytics to show that last month they sold 12,000 kilograms of sukuma wiki, up 15% from the month before.</li>
<li><strong>Diagnostic Analytics:</strong> Why did it happen? This goes deeper to identify causes and correlations. Why did sales drop in March? Which marketing channel brought the most conversions? For instance, if M-Pesa transactions spike during salary payment dates, diagnostic analytics would identify the causal relationship between pay cycles and transaction volumes.</li>
<li><strong>Predictive Analytics:</strong> What is likely to happen? Using historical patterns to forecast future outcomes. Predicting customer churn, forecasting demand, or estimating project timelines. A Kenyan agricultural cooperative might predict which farmers are likely to need fertilizer loans based on planting season data and rainfall patterns.</li>
<li><strong>Prescriptive Analytics:</strong> What should we do? The most advanced type — recommending specific actions based on predictions. Optimizing pricing, suggesting next-best-actions, or automating decisions. Ride-hailing companies in Lagos use prescriptive analytics to dynamically adjust pricing based on demand, traffic, and supply of drivers.</li>
</ul>

<h3>Why Excel is Still the World's Most Popular Analytics Tool</h3>
<p>Despite the rise of Python, R, and specialized analytics platforms, Microsoft Excel remains the most widely used data analysis tool on the planet. There are good reasons for this:</p>
<ul>
<li><strong>Ubiquity:</strong> Excel is installed on over a billion computers worldwide. Almost every organization uses it. From small shops in Kampala to multinational corporations in Johannesburg, Excel is the common language of data.</li>
<li><strong>Accessibility:</strong> No programming knowledge required. If you can type, you can analyze data in Excel. This makes it the perfect entry point for anyone starting their data analytics journey.</li>
<li><strong>Visual Interface:</strong> You can see your data, manipulate it directly, and create charts without writing code. The visual nature makes patterns obvious and mistakes easy to spot.</li>
<li><strong>Integration:</strong> Excel connects to almost everything — databases, web services, other applications. You can import data from SQL databases, web APIs, CSV files, and even other Excel workbooks.</li>
<li><strong>Power:</strong> Modern Excel includes Power Query, Power Pivot, and over 450 built-in functions that rival dedicated analytics tools. These features alone make Excel a serious analytics platform.</li>
</ul>
<p>Learning Excel for analytics is not a stepping stone to "real" programming — it is a professional skill that millions of employers value right now.</p>

<h3>Navigating the Excel Interface</h3>
<p>Before diving into data work, let's orient yourself in Excel's interface:</p>
<p><strong>The Ribbon:</strong> The horizontal toolbar at the top contains all Excel commands, organized into tabs (Home, Insert, Data, Formulas, Review, View). The Data tab is where most analytics work happens — it contains tools for importing, sorting, filtering, and summarizing data.</p>
<p><strong>The Formula Bar:</strong> Located above the grid, this shows the contents of the selected cell. When you click on a cell containing a formula, the formula appears here while the cell shows the result. Understanding the distinction between what a cell displays and what it contains is fundamental to working with data.</p>
<p><strong>Cells, Rows, and Columns:</strong> Data lives in cells, identified by column letter and row number (A1, B2, C3). Columns run vertically (A, B, C...), rows run horizontally (1, 2, 3...). A well-structured dataset has column headers in row 1 and data starting from row 2.</p>
<p><strong>Sheets:</strong> Each workbook can contain multiple worksheets, like pages in a notebook. You can organize different datasets or analyses on separate sheets. Use descriptive sheet names — "Raw Data," "Analysis," "Dashboard" — rather than the default "Sheet1," "Sheet2."</p>

<h3>Essential Keyboard Shortcuts</h3>
<p>Speed matters when working with data. These shortcuts will save you hours over time:</p>
<ul>
<li><strong>Ctrl+C / Ctrl+V:</strong> Copy and paste — the fundamentals.</li>
<li><strong>Ctrl+Z:</strong> Undo your last action. Use this liberally.</li>
<li><strong>Ctrl+Home:</strong> Jump to cell A1 instantly.</li>
<li><strong>Ctrl+End:</strong> Jump to the last cell with data.</li>
<li><strong>Ctrl+Arrow:</strong> Jump to the edge of a data region.</li>
<li><strong>Ctrl+Shift+Arrow:</strong> Select from current cell to edge of data.</li>
<li><strong>Ctrl+Space:</strong> Select entire column.</li>
<li><strong>Shift+Space:</strong> Select entire row.</li>
<li><strong>F2:</strong> Edit the selected cell.</li>
<li><strong>F4:</strong> Toggle absolute/relative references in formulas.</li>
<li><strong>Ctrl+1:</strong> Open Format Cells dialog for number, font, and border formatting.</li>
<li><strong>Ctrl+T:</strong> Create a Table from selected data — automatically adds filters and structured references.</li>
</ul>

<h3>Entering and Formatting Data</h3>
<p>Data quality starts at entry. Here are principles for clean data input:</p>
<p><strong>One datum per cell:</strong> Each cell should contain one piece of information. Do not put "John Smith, Marketing, Nairobi" in one cell — split it across three columns (Name, Department, City). This structure enables filtering, sorting, and aggregation on each attribute independently.</p>

<p><strong>No formatting in data cells:</strong> Do not type "KES 50,000" — type 50000 and format the cell as currency. Do not type "Jan 15, 2025" — type 2025-01-15 or use Excel's date format. Raw data should be unformatted numbers, text, or dates. Formatting is for display; the underlying value should be clean and parseable.</p>

<p><strong>Consistent naming:</strong> If your department is "Marketing," do not also use "Mktg," "MKT," or "marketing" elsewhere. Consistency enables accurate analysis. Create a data dictionary listing every column and its allowed values.</p>

<p><strong>No blank rows or columns:</strong> Gaps in your data create problems for sorting, filtering, and formulas. Keep your data as a continuous block. If you need visual separation between sections, use borders or spacing outside the data area.</p>

<p><strong>Headers in row 1:</strong> Always place column names in the first row. This is required for PivotTables, Tables, and most Excel data tools to work correctly.</p>

<h3>Your First Analysis: Summarizing Data</h3>
<p>Let's walk through a basic analysis scenario. Imagine you have a spreadsheet tracking sales for a small business in Nairobi:</p>
<ul>
<li>Column A: Date</li>
<li>Column B: Product</li>
<li>Column C: Quantity</li>
<li>Column D: Unit Price (KES)</li>
<li>Column E: Total (=C*D)</li>
</ul>

<p>To summarize this data, you need aggregation functions — formulas that combine many values into a single result:</p>
<ul>
<li><strong>=SUM(E:E):</strong> Total revenue from all sales. This single number tells you how much money the business made.</li>
<li><strong>=AVERAGE(E:E):</strong> Average sale amount. Helps you understand the typical transaction size.</li>
<li><strong>=COUNT(C:C):</strong> Number of transactions. Shows volume of business activity.</li>
<li><strong>=MAX(E:E):</strong> Largest single sale. Identifies your best-performing transactions.</li>
<li><strong>=MIN(E:E):</strong> Smallest single sale. Flags potentially problematic entries.</li>
<li><strong>=SUMIF(B:B,"Sukuma Wiki",E:E):</strong> Total revenue from Sukuma Wiki sales only. Conditional aggregation lets you drill into specific products.</li>
</ul>

<p>These functions are the building blocks of data analysis. Master them, and you can answer most basic business questions. For a real-world Kenyan business, you might track daily M-Pesa payments, weekly inventory levels, and monthly profit margins — all summarized with these same functions.</p>

<h3>Data Types and Why They Matter</h3>
<p>Excel treats different types of data differently, and this affects what you can do with it:</p>
<ul>
<li><strong>Numbers:</strong> Can be summed, averaged, and used in calculations. Stored as numerical values even if formatted as text.</li>
<li><strong>Text (Strings):</strong> Names, descriptions, categories. Can be concatenated, searched, and filtered, but not mathematically aggregated. A common mistake is storing numbers as text — watch for the small green triangle in the corner of cells.</li>
<li><strong>Dates:</strong> Stored as serial numbers internally (January 1, 1900 = 1). This allows date arithmetic — you can subtract dates to find the number of days between them. This is why Excel can automatically calculate "days remaining" or "months since last order."</li>
<li><strong>Booleans:</strong> TRUE or FALSE values, often the result of logical comparisons. Useful for flags like "Is Active" or "Meets Target."</li>
</ul>
<p>A common mistake is entering numbers as text. If you type "50000" but Excel treats it as text (often indicated by left alignment and a small green triangle), calculations like SUM will ignore it. Always verify your data types by checking alignment — numbers align right, text aligns left by default.</p>

<h3>Building Your First Pivot Table</h3>
<p>Pivot tables are Excel's most powerful analytics feature. They let you summarize, group, and cross-tabulate data without writing formulas. Here's how to create one:</p>
<ol>
<li>Click anywhere inside your data range.</li>
<li>Go to Insert > PivotTable.</li>
<li>Confirm the data range and choose where to place the PivotTable (new worksheet recommended).</li>
<li>Drag fields into the four areas:
<ul>
<li><strong>Rows:</strong> What you want to group by (e.g., Product).</li>
<li><strong>Values:</strong> What you want to measure (e.g., Sum of Total).</li>
<li><strong>Columns:</strong> Additional breakdown (e.g., Month).</li>
<li><strong>Filters:</strong> Slicers to filter the entire table (e.g., Region).</li>
</ul>
</li>
</ol>
<p>In seconds, you can answer questions like "Which product generated the most revenue in March?" without writing a single formula. For a Kenyan business, you might group sales by county, payment method (M-Pesa, Cash, Card), or product category to uncover patterns that raw data hides.</p>

<h3>Data Cleaning Fundamentals</h3>
<p>Real-world data is messy. Before analysis, you must clean it. Common issues include:</p>
<ul>
<li><strong>Duplicate rows:</strong> The same transaction recorded twice. Use Data > Remove Duplicates to eliminate them. Always count duplicates before and after to verify the correct number was removed.</li>
<li><strong>Missing values:</strong> Empty cells that should contain data. Decide whether to fill with averages, zeros, or leave blank. The right approach depends on the context — missing income data is different from missing zip codes.</li>
<li><strong>Inconsistent formatting:</strong> Dates in different formats, mixed capitalization, extra spaces. Use Find & Replace and TRIM() function to standardize. A customer named "john smith" should match "John Smith" in your analysis.</li>
<li><strong>Invalid entries:</strong> Negative quantities, future dates, impossible values. Filter and review outliers carefully. A transaction of -500 items is likely a data entry error, not a legitimate return.</li>
</ul>
<p>A useful rule of thumb: spend 60-80% of your analysis time on data cleaning. The quality of your insights depends entirely on the quality of your data. Dirty data leads to wrong decisions — and wrong decisions cost money.</p>

<h3>Practical Exercise: Sales Dashboard</h3>
<p>Using the sales data example from earlier, create a one-page dashboard that shows:</p>
<ol>
<li>Total revenue by product (use a PivotTable with Product in Rows, Sum of Total in Values).</li>
<li>Monthly revenue trend (use a PivotTable with Date in Rows grouped by Month, Sum of Total in Values).</li>
<li>A chart visualizing the monthly trend (insert a line chart from the PivotTable).</li>
<li>A summary card showing total revenue, total transactions, and average sale value using SUM, COUNT, and AVERAGE functions.</li>
</ol>
<p>This exercise combines data entry, formula usage, PivotTables, and visualization — the core skills of Excel-based analytics. Try it with your own data, or download a free dataset from Kaggle to practice with.</p>

<h3>Common Pitfalls to Avoid</h3>
<ul>
<li><strong>Hardcoding values in formulas:</strong> Instead of =5000*12, reference a cell containing 5000. This makes your analysis flexible and auditable. If the value changes, you update one cell, not every formula.</li>
<li><strong>Merging cells:</strong> Merged cells break sorting, filtering, and PivotTables. Use "Center Across Selection" instead if you need centered headings.</li>
<li><strong>Using color as the only indicator:</strong> Not everyone sees color the same way, and printing in black-and-white loses color information. Use labels and patterns alongside color.</li>
<li><strong>Not saving frequently:</strong> Excel can crash with large datasets. Save often, and enable auto-save. Consider saving incremental versions (v1, v2) so you can backtrack if something goes wrong.</li>
<li><strong>Forgetting to freeze panes:</strong> When scrolling through large datasets, Freeze Panes (View > Freeze Panes) keeps headers visible. Without it, you lose context as you scroll.</li>
</ul>

<h3>Real-World Case Study: Tracking M-Pesa Business Revenue</h3>
<p>Consider a small retail business in Nairobi that accepts M-Pesa payments. The owner receives a daily CSV export from their M-Pesa business portal containing transaction IDs, amounts, dates, customer phone numbers, and payment references. By importing this data into Excel, they can use SUM to calculate daily revenue, COUNT to track transaction volume, and PivotTables to identify which products are most popular. This simple analysis takes less than an hour but provides insights that previously required an accountant. Data analytics is not about complex tools — it is about asking the right questions and using the right functions to answer them.</p>

<h3>Key Takeaways</h3>
<ul>
<li>Data analytics transforms raw data into actionable insights — it is a skill valuable across every industry, especially in Africa's growing digital economy.</li>
<li>Excel remains the world's most popular analytics tool due to its accessibility, power, and ubiquity.</li>
<li>Clean data entry is the foundation of reliable analysis — one datum per cell, no formatting in data cells, consistent naming.</li>
<li>Aggregation functions (SUM, AVERAGE, COUNT, MAX, MIN, SUMIF) are the building blocks of analysis.</li>
<li>Pivot tables are Excel's most powerful feature for summarizing and cross-tabulating data without formulas.</li>
<li>Data cleaning takes 60-80% of analysis time — invest in it to ensure reliable results.</li>
<li>Master keyboard shortcuts to work faster and more efficiently.</li>
<li>The four types of analytics — descriptive, diagnostic, predictive, and prescriptive — represent increasing levels of sophistication in turning data into decisions.</li>
</ul>
`;

// ─── LESSON 2: Formulas, Functions & Logical Operations ─────
const lesson2Content = `
<h2>Mastering Excel Formulas</h2>
<p>Formulas are the engine of Excel analysis. A formula is any expression that begins with an equals sign (=). When you type =A1+B1, Excel calculates the result and displays it in the cell. But formulas can become extraordinarily powerful — combining multiple functions, referencing other sheets, and making logical decisions.</p>

<p>Understanding formula syntax is essential. Excel formulas follow a consistent pattern: =FUNCTION_NAME(argument1, argument2, ...). Arguments can be values, cell references, other functions, or text strings (in quotes). Mastering this pattern unlocks hundreds of built-in functions. Think of formulas as recipes — each function is an ingredient, and formulas combine them into a finished dish.</p>

<p>In professional data analytics work, formulas are how you transform raw data into meaningful metrics. Whether you are calculating profit margins for a Kenyan startup, determining commission structures for a sales team in Lagos, or analyzing exam results for a school in Accra, formulas are your primary tool for computation.</p>

<h3>Cell References: Relative, Absolute, and Mixed</h3>
<p>The type of cell reference you use determines how formulas behave when copied. Getting this wrong is one of the most common sources of formula errors:</p>
<ul>
<li><strong>Relative (A1):</strong> Changes when copied. If =A1+B1 is copied one cell down, it becomes =A2+B2. This is the default and most common type. Use it when each row should reference its own data.</li>
<li><strong>Absolute ($A$1):</strong> Stays fixed when copied. The $ signs lock the row and column. Essential when referencing a fixed value like tax rate, exchange rate, or commission percentage.</li>
<li><strong>Mixed ($A1 or A$1):</strong> Locks either the row or column. Useful in two-dimensional lookups where you need to fix one dimension but let the other vary.</li>
</ul>
<p>Example: If you have a tax rate of 16% in cell H1 and want to calculate tax for each sale in column E, you would write =E2*$H$1. When copied down, E2 changes to E3, E4, etc., but $H$1 always points to the tax rate. Without the $ signs, your formula would reference empty cells and produce wrong results.</p>

<h3>Essential Text Functions</h3>
<p>Data often arrives as text that needs parsing, cleaning, or restructuring. These functions are your text processing toolkit:</p>
<ul>
<li><strong>=TRIM(text):</strong> Removes extra spaces. Essential for cleaning data imported from other systems. "  Hello   World  " becomes "Hello World". Data from web forms and CSV files often contains hidden spaces that break VLOOKUP and other functions.</li>
<li><strong>=LEFT(text, num) / RIGHT(text, num):</strong> Extract characters from the start or end. =LEFT("Nairobi", 3) returns "Nai". Useful for extracting area codes, product prefixes, or department codes from longer strings.</li>
<li><strong>=MID(text, start, num):</strong> Extract from the middle. =MID("ABC-123-XYZ", 5, 3) returns "123". Useful for parsing fixed-format data like ID numbers or product codes.</li>
<li><strong>=LEN(text):</strong> Counts characters. Useful for validating data length — Kenyan phone numbers should be 10 digits, ID numbers should be 8 characters.</li>
<li><strong>=UPPER(text) / LOWER(text) / PROPER(text):</strong> Change case. PROPER capitalizes first letter of each word. Use these to standardize names and categories that arrive in inconsistent case.</li>
<li><strong>=CONCATENATE(text1, text2) or & operator:</strong> Join text. ="Hello" & " " & "World" returns "Hello World". Useful for creating full names from first and last name columns, or building unique identifiers.</li>
<li><strong>=FIND(find_text, within_text) / SEARCH(...):</strong> Locate text within a string. FIND is case-sensitive; SEARCH is not. Use these to check if a text pattern exists or to find the position of a delimiter.</li>
<li><strong>=SUBSTITUTE(text, old, new):</strong> Replace text. =SUBSTITUTE("2024-01-15", "-", "/") returns "2024/01/15". More precise than Find & Replace because it works within formulas.</li>
</ul>

<h3>Working with Dates</h3>
<p>Dates in Excel are actually numbers — January 1, 1900 is serial number 1, January 2, 1900 is 2, and so on. This means you can perform arithmetic on dates, which is incredibly powerful for time-based analysis:</p>
<ul>
<li><strong>=TODAY():</strong> Returns today's date. Updates automatically when the file is opened. Useful for calculating "days since last order" or "days until contract expires."</li>
<li><strong>=NOW():</strong> Returns current date and time. Updates automatically. Useful for timestamping reports.</li>
<li><strong>=DATE(year, month, day):</strong> Creates a date from components. =DATE(2025, 6, 15) returns June 15, 2025. Useful when dates arrive as separate columns.</li>
<li><strong>=YEAR(date) / MONTH(date) / DAY(date):</strong> Extract date components. Essential for grouping data by month, quarter, or year in PivotTables.</li>
<li><strong>=DATEDIF(start, end, "unit"):</strong> Calculate difference. Unit can be "Y" (years), "M" (months), or "D" (days). Useful for calculating customer tenure, employee years of service, or project duration.</li>
<li><strong>=EOMONTH(start_date, months):</strong> Returns the last day of a month. Useful for month-end reporting and deadline calculations.</li>
<li><strong>=WEEKDAY(date):</strong> Returns the day of the week as a number. Useful for analyzing patterns by day — do sales increase on weekends?</li>
</ul>
<p>Example: To calculate age in years from a birth date in cell A1: =DATEDIF(A1, TODAY(), "Y"). This is useful for HR analytics, healthcare data, or any demographic analysis.</p>

<h3>Logical Functions for Decision-Making</h3>
<p>Logical functions let your formulas make decisions — they return different values based on conditions. These are the building blocks of automated analysis:</p>
<ul>
<li><strong>=IF(condition, value_if_true, value_if_false):</strong> The fundamental decision-maker. =IF(A1>=50, "Pass", "Fail") returns "Pass" if A1 is 50 or above. IF is the most-used logical function in Excel.</li>
<li><strong>=AND(condition1, condition2, ...):</strong> Returns TRUE only if ALL conditions are TRUE. =AND(A1>0, A1<100) checks if A1 is between 0 and 100. Use inside IF for multi-condition logic.</li>
<li><strong>=OR(condition1, condition2, ...):</strong> Returns TRUE if ANY condition is TRUE. =OR(A1="Sales", A1="Marketing") checks if A1 is either department.</li>
<li><strong>=NOT(condition):</strong> Reverses the result. =NOT(A1="") checks if A1 is NOT empty. Useful for filtering out blank rows.</li>
<li><strong>=IFERROR(value, value_if_error):</strong> Catches errors gracefully. =IFERROR(A1/B1, 0) returns 0 instead of #DIV/0! when B1 is zero. Always wrap VLOOKUP and other potentially failing functions in IFERROR.</li>
<li><strong>=IFS(condition1, value1, condition2, value2, ...):</strong> Multiple conditions without nesting. Cleaner than nested IFs for 3+ conditions.</li>
</ul>

<h3>Nesting IF Statements</h3>
<p>When you need multiple conditions, you can nest IF functions — putting one IF inside another:</p>
<p>=IF(A1>=80, "Distinction", IF(A1>=60, "Merit", IF(A1>=50, "Pass", "Fail")))</p>
<p>This formula checks grades in order: 80+ gets "Distinction," 60-79 gets "Merit," 50-59 gets "Pass," and below 50 gets "Fail." Each IF handles one tier.</p>

<p><strong>Caution:</strong> Nested IFs become hard to read beyond 3 levels. For complex logic, consider using SWITCH (Excel 2019+) or IFS function:</p>
<p>=IFS(A1>=80, "Distinction", A1>=60, "Merit", A1>=50, "Pass", TRUE, "Fail")</p>

<h3>VLOOKUP and HLOOKUP</h3>
<p>Lookup functions search for a value in one table and return a corresponding value from another column. They are essential for joining data from different sources:</p>
<ul>
<li><strong>=VLOOKUP(lookup_value, table, col_index, [range_lookup]):</strong> Searches the first column of a table and returns a value from the specified column. Example: =VLOOKUP("Widget", A1:D100, 3, FALSE) finds "Widget" in column A and returns the value from column C.</li>
<li><strong>=HLOOKUP(...):</strong> Same concept but searches horizontally across rows instead of down columns. Less commonly used.</li>
</ul>
<p>The fourth argument is critical: FALSE means exact match (what you almost always want), TRUE means approximate match (only for sorted data). Using TRUE when you need FALSE is a recipe for wrong results.</p>
<p>Practical example: You have a product table with product names in column A and prices in column C. When entering a sale, =VLOOKUP(A2, Products!A:C, 3, FALSE) automatically pulls the correct price. This prevents manual pricing errors and ensures consistency.</p>

<h3>XLOOKUP: The Modern Replacement</h3>
<p>Excel 365/2021 introduced XLOOKUP, which addresses VLOOKUP's limitations:</p>
<ul>
<li>Can search in any direction (left, right, up, down). VLOOKUP can only search left-to-right.</li>
<li>Returns the first match by default (no need for exact match argument).</li>
<li>Returns a default value if not found. No more IFERROR wrapping.</li>
<li>Supports wildcard matching for partial text searches.</li>
</ul>
<p>=XLOOKUP("Widget", A:A, C:C, "Not found") searches column A for "Widget" and returns the corresponding value from column C. If "Widget" is not found, it returns "Not found" instead of an error.</p>

<h3>COUNTIF and SUMIF: Conditional Aggregation</h3>
<p>These functions combine counting or summing with conditions — they are how you answer questions like "how many" and "how much" for specific categories:</p>
<ul>
<li><strong>=COUNTIF(range, criteria):</strong> Counts cells meeting a condition. =COUNTIF(B:B, "Sales") counts how many cells in column B contain "Sales". Useful for counting transactions by type, customers by region, or orders by status.</li>
<li><strong>=SUMIF(criteria_range, criteria, sum_range):</strong> Sums values where criteria are met. =SUMIF(B:B, "Sales", D:D) sums column D where column B is "Sales".</li>
<li><strong>=COUNTIFS(...) / =SUMIFS(...):</strong> Multiple conditions. =SUMIFS(D:D, B:B, "Sales", C:C, ">1000") sums column D where B is "Sales" AND C is greater than 1000.</li>
</ul>
<p>Example for a Kenyan business: =SUMIFS(E:E, A:A, ">=2025-01-01", A:A, "<=2025-03-31", B:B, "M-Pesa") calculates total M-Pesa revenue for Q1 2025. This kind of conditional aggregation is at the heart of business analytics.</p>

<h3>AVERAGEIF and Conditional Formatting</h3>
<p>Conditional logic extends beyond formulas into visual analysis:</p>
<ul>
<li><strong>=AVERAGEIF(range, criteria, avg_range):</strong> Averages values meeting a condition. =AVERAGEIF(B:B, "Marketing", E:E) averages column E for Marketing rows. Useful for calculating average performance by department, region, or product category.</li>
<li><strong>Conditional Formatting:</strong> Highlight cells based on rules. Select your data, go to Home > Conditional Formatting, and set rules like "greater than 1000 = green" or "less than 0 = red." This creates visual dashboards without formulas.</li>
</ul>
<p>Conditional formatting is a powerful but underused tool. Use data bars to compare magnitudes within a column, color scales to create heat maps, and icon sets to show performance indicators (green check, yellow warning, red cross).</p>

<h3>Array Formulas for Complex Analysis</h3>
<p>Array formulas perform calculations on multiple values simultaneously. In Excel 365, the dynamic array engine makes this easier:</p>
<ul>
<li><strong>=FILTER(array, condition):</strong> Returns rows meeting criteria. =FILTER(A1:D100, B1:B100="Sales") returns all Sales rows. This replaces complex INDEX/MATCH combinations.</li>
<li><strong>=SORT(array, column, order):</strong> Sorts data. =SORT(A1:D100, 4, -1) sorts by column 4 descending. No more manual sorting.</li>
<li><strong>=UNIQUE(array):</strong> Returns distinct values. =UNIQUE(B1:B100) lists all unique department names. Essential for creating category lists.</li>
<li><strong>=SEQUENCE(rows, columns):</strong> Generates number sequences. =SEQUENCE(10) creates 1-10 vertically. Useful for creating numbered lists or date ranges.</li>
<li><strong>=XLOOKUP with multiple criteria:</strong> Combine conditions for complex lookups. =XLOOKUP(1, (A:A="Sales")*(C:C="Q1"), D:D) finds the first value in D where both conditions are true.</li>
</ul>
<p>These functions are powerful but only available in Excel 365/2021. For older versions, you need Ctrl+Shift+Enter to enter array formulas.</p>

<h3>Debugging Formulas</h3>
<p>When formulas don't work as expected, use these debugging techniques to find and fix the problem:</p>
<ul>
<li><strong>F2:</strong> Edit the cell and see which cells are referenced (highlighted in color). This is the fastest way to verify your formula is referencing the right cells.</li>
<li><strong>Evaluate Formula:</strong> Formulas tab > Evaluate Formula to step through calculation. Excel shows you each step, revealing exactly how the result is computed.</li>
<li><strong>Trace Precedents/Dependents:</strong> Formulas tab > Trace Precedents shows which cells feed into a formula. Trace Dependents shows which cells use the current cell. These create blue arrows on your sheet showing data flow.</li>
<li><strong>Error checking:</strong> Green triangles indicate potential errors. Click the warning icon for options — often Excel can fix the formula for you.</li>
<li><strong>Formulas tab > Show Formulas:</strong> Displays all formulas instead of results for auditing. Press Ctrl + grave accent to toggle.</li>
</ul>

<h3>Real-World Example: Employee Bonus Calculator</h3>
<p>Combine multiple functions to calculate employee bonuses — a common HR analytics task:</p>
<ol>
<li>Use VLOOKUP to pull employee salary from a lookup table.</li>
<li>Use IF to determine bonus percentage based on performance rating.</li>
<li>Use AND to check multiple conditions (tenure >= 2 years AND rating >= "B").</li>
<li>Use TEXT to format the result as currency.</li>
</ol>
<p>Formula: =VLOOKUP(A2, EmployeeTable, 3, FALSE) * IF(AND(VLOOKUP(A2, EmployeeTable, 4, FALSE)>=2, VLOOKUP(A2, EmployeeTable, 5, FALSE)>="B"), 0.15, 0.08)</p>
<p>This demonstrates how real-world analytics often requires combining 3-4 functions in a single formula. Break complex formulas into steps if needed — intermediate columns make debugging easier and your logic clearer to others.</p>

<h3>Key Takeaways</h3>
<ul>
<li>Formulas begin with = and can combine multiple functions for complex calculations.</li>
<li>Use absolute references ($A$1) when copying formulas that reference fixed values like tax rates or exchange rates.</li>
<li>Text functions (TRIM, LEFT, RIGHT, MID, CONCATENATE) clean and parse imported data — essential for real-world data quality.</li>
<li>Dates are stored as numbers internally — you can perform arithmetic on them for time-based analysis.</li>
<li>IF, AND, OR, NOT enable conditional logic in formulas — the building blocks of automated analysis.</li>
<li>VLOOKUP/XLOOKUP retrieve related data from lookup tables, replacing manual data entry.</li>
<li>COUNTIF/SUMIF perform conditional aggregation — counting or summing based on criteria.</li>
<li>Excel 365's dynamic array functions (FILTER, SORT, UNIQUE) simplify complex operations that previously required complex formulas.</li>
<li>Always use IFERROR to handle potential errors gracefully — never let a formula show #REF! or #N/A to end users.</li>
<li>Practice combining functions in real scenarios — the power of Excel formulas comes from nesting multiple functions together to solve complex problems in a single cell.</li>
</ul>

<h3>Practical Exercise: Build a Commission Calculator</h3>
<p>Create a spreadsheet for a Nairobi sales team that calculates individual commissions. Use VLOOKUP to pull each salesperson's base rate from a lookup table, IF to determine the bonus tier based on monthly revenue, and SUMIF to aggregate team performance. Add conditional formatting to highlight top performers in green and those below target in red. This exercise combines every major formula concept from this lesson into a single, practical deliverable that mirrors real business needs.</p>
`;

// ─── LESSON 3: Data Visualization & Charting ─────
const lesson3Content = `
<h2>The Art and Science of Data Visualization</h2>
<p>Data visualization is the bridge between raw numbers and human understanding. Our brains process visual information 60,000 times faster than text. A well-designed chart can reveal patterns, trends, and outliers that would take pages of tables to describe. Conversely, a poorly designed chart can mislead, confuse, or hide important insights.</p>

<p>Data visualization is both an art and a science. The science involves choosing the right chart type and ensuring accuracy. The art involves design choices — colors, labels, layout — that make the visualization clear and compelling. Mastering both is essential for effective data analytics.</p>

<p>In the African business context, effective visualization is critical because data often needs to be communicated across language barriers, literacy levels, and technical backgrounds. A well-designed chart can convey the story of your data to a village council, a startup board, or a government ministry — without requiring anyone to understand the underlying numbers.</p>

<h3>Choosing the Right Chart Type</h3>
<p>The most common mistake in data visualization is choosing the wrong chart type. Here is a decision framework that will guide you:</p>
<ul>
<li><strong>Comparison:</strong> How do values relate to each other? Use a <strong>Bar Chart</strong> (horizontal bars for category names, vertical for time-based comparison). Use a <strong>Column Chart</strong> for vertical comparison. Example: Comparing revenue across Nairobi, Mombasa, and Kisumu branches.</li>
<li><strong>Trend over time:</strong> How do values change over time? Use a <strong>Line Chart</strong> — the gold standard for time-series data. Each data point connects to the next, showing direction and rate of change. Example: M-Pesa transaction volume over 12 months.</li>
<li><strong>Part of whole:</strong> How does a category contribute to the total? Use a <strong>Pie Chart</strong> (for 2-5 categories) or a <strong>Treemap</strong> (for many categories). Avoid pie charts with more than 5-6 slices — they become unreadable. Example: Market share by product category.</li>
<li><strong>Distribution:</strong> How are values spread? Use a <strong>Histogram</strong> (grouped bars showing frequency) or a <strong>Box Plot</strong> (showing median, quartiles, and outliers). Example: Distribution of customer transaction amounts.</li>
<li><strong>Relationship:</strong> How do two variables relate? Use a <strong>Scatter Plot</strong> (points showing correlation) or a <strong>Bubble Chart</strong> (adding a third variable as bubble size). Example: Relationship between advertising spend and sales.</li>
<li><strong>Geographic:</strong> How do values vary by location? Use a <strong>Map Chart</strong> or <strong>Heat Map</strong> overlaid on a geographic region. Example: Sales density across Kenyan counties.</li>
</ul>

<h3>Creating Charts in Excel</h3>
<p>Excel makes chart creation straightforward:</p>
<ol>
<li>Select the data range (including headers). Always include headers — Excel uses them for axis labels and legends.</li>
<li>Go to Insert tab > Charts group.</li>
<li>Choose the chart type. Excel often suggests a recommended chart based on your data selection.</li>
<li>Excel creates the chart — you can move, resize, and customize it.</li>
</ol>
<p><strong>Pro tip:</strong> Before creating a chart, convert your data to a Table (Ctrl+T). This makes your chart dynamic — when you add new data, the chart updates automatically. Without a Table, you must manually update the data range every time new data is added.</p>

<h3>Chart Customization Essentials</h3>
<p>Default Excel charts are functional but rarely presentation-ready. Customize these elements to make your charts professional and clear:</p>
<ul>
<li><strong>Chart Title:</strong> Should describe what the chart shows, not just repeat the data source. "Monthly Revenue Growth Q1 2025" is better than "Revenue Data." A good title answers the question the viewer is asking.</li>
<li><strong>Axis Labels:</strong> Always label both axes. Include units (e.g., "Revenue (KES)" not just "Revenue"). Without units, viewers cannot interpret the magnitude of values.</li>
<li><strong>Legend:</strong> Position it where it does not overlap data. If there is only one data series, you may not need a legend — the title should be sufficient.</li>
<li><strong>Gridlines:</strong> Light horizontal gridlines help readers estimate values. Remove vertical gridlines for line charts. Too many gridlines create visual clutter.</li>
<li><strong>Data Labels:</strong> Show values directly on bars or points when precision matters. But do not over-label — it creates clutter. Use data labels sparingly, for key data points.</li>
<li><strong>Colors:</strong> Use a consistent color palette. Use color to highlight key data, not to decorate. In African contexts, consider color-blind friendly palettes — about 8% of men have some form of color vision deficiency.</li>
</ul>

<h3>Combo Charts for Dual Axes</h3>
<p>When comparing data with different scales (e.g., revenue in millions and growth rate as a percentage), use a combo chart:</p>
<ol>
<li>Create a chart with both data series.</li>
<li>Right-click one series > Change Series Chart Type.</li>
<li>Change one series to a secondary axis.</li>
</ol>
<p>This creates a chart with two Y-axes — one for each scale. Use sparingly, as dual axes can be confusing if not clearly labeled. Always label both axes clearly and use different chart types (e.g., column for revenue, line for growth rate) to distinguish the series visually.</p>

<h3>Sparklines: Charts in a Cell</h3>
<p>Sparklines are tiny charts that fit inside a single cell, providing at-a-glance trends alongside your data:</p>
<ol>
<li>Select a cell where you want the sparkline.</li>
<li>Go to Insert > Sparklines group > choose Line, Column, or Win/Loss.</li>
<li>Select the data range for the sparkline.</li>
</ol>
<p>Sparklines work beautifully in dashboards — you can see trends for hundreds of items without creating hundreds of charts. For example, a table of monthly sales by product could include a sparkline in each row showing the 12-month trend. At a glance, you can spot which products are growing, declining, or stable.</p>

<h3>Conditional Formatting as Visualization</h3>
<p>Conditional formatting creates visual patterns directly in your data grid, turning a wall of numbers into a visual dashboard:</p>
<ul>
<li><strong>Data Bars:</strong> Horizontal bars inside cells, proportional to the value. Great for comparing magnitudes within a column. A cell with value 1000 gets a longer bar than a cell with value 500.</li>
<li><strong>Color Scales:</strong> Gradient colors (e.g., red-yellow-green) showing low-to-high values. Creates a heat map effect. Useful for identifying patterns across a matrix of data.</li>
<li><strong>Icon Sets:</strong> Traffic lights, arrows, or stars indicating performance levels. Green check for above target, yellow warning for near target, red cross for below target.</li>
<li><strong>Highlight Cells Rules:</strong> Color entire cells based on conditions (greater than, between, text contains). Useful for flagging specific values that need attention.</li>
</ul>
<p>Conditional formatting is one of Excel's most underused features. It requires no formulas, no charts, and no special skills — just select your data, apply a rule, and watch patterns emerge.</p>

<h3>Dashboard Design Principles</h3>
<p>A dashboard is a single-screen view of key metrics. Effective dashboards follow these principles:</p>
<ul>
<li><strong>One screen:</strong> Everything should be visible without scrolling. If you need to scroll, you need multiple dashboards. The viewer should see the complete picture in one glance.</li>
<li><strong>Most important first:</strong> Place key metrics at the top-left (where eyes naturally go first in left-to-right reading cultures). In right-to-left reading cultures, reverse this layout.</li>
<li><strong>Consistent scale:</strong> Use the same axis scales for comparable charts. Different scales mislead comparisons — a chart with scale 0-100 next to one with scale 0-10000 gives a false impression of similarity.</li>
<li><strong>Minimal decoration:</strong> Remove chartjunk — 3D effects, unnecessary borders, decorative elements. Every pixel should convey information. Edward Tufte's principle: maximize the data-ink ratio.</li>
<li><strong>Interactive filters:</strong> Use slicers (Insert > Slicer) to let users filter the entire dashboard by category, date, or region. Slicers make dashboards feel like apps.</li>
<li><strong>Consistent colors:</strong> Use the same color for the same metric across all charts. If revenue is blue in one chart, it should be blue in all charts.</li>
</ul>

<h3>Common Visualization Mistakes</h3>
<ul>
<li><strong>Truncated axes:</strong> Starting a Y-axis at a value other than zero exaggerates differences. A bar chart showing 98 vs 100 looks dramatic with a truncated axis but shows only a 2% difference. Always start bar chart axes at zero.</li>
<li><strong>3D effects:</strong> 3D charts distort proportions and make values hard to compare. The perspective effect makes bars in the back appear smaller than they are. Always use 2D charts.</li>
<li><strong>Rainbow colors:</strong> Using many colors creates visual noise. Use 2-3 colors with meaning (e.g., red for problems, green for good). A palette of 5+ colors without purpose is just decoration.</li>
<li><strong>Missing context:</strong> A chart without a title, axis labels, or source attribution is meaningless. Always answer: what am I looking at, what are the units, and where did this data come from?</li>
<li><strong>Too much data:</strong> A chart with 50 lines is just as useless as a table with 50 columns. Focus on the most important data. Show the top 5-10 categories, not all 50.</li>
<li><strong>Pie chart abuse:</strong> Pie charts with more than 5-6 slices are hard to read. Use a bar chart instead when you have many categories. Pie charts should show parts of a whole — they don't work for comparing values across groups.</li>
</ul>

<h3>Storytelling with Data</h3>
<p>The best visualizations tell a story. Follow this structure to transform numbers into compelling narratives:</p>
<ol>
<li><strong>Hook:</strong> Start with the surprising insight or key finding. "Revenue grew 45% in Q1 — but only in the Western region."</li>
<li><strong>Context:</strong> Provide the background needed to understand the data. "Overall company growth was 12%, meaning the West significantly outperformed other regions."</li>
<li><strong>Evidence:</strong> Show the chart or visualization that supports your point. A bar chart comparing regional growth rates makes the disparity immediately visible.</li>
<li><strong>Implication:</strong> Explain what this means for the audience. "The Western region's success suggests our new distribution strategy is working."</li>
<li><strong>Action:</strong> Recommend what should be done based on the insight. "We should replicate the Western strategy in Eastern and Central regions in Q2."</li>
</ol>
<p>This narrative structure transforms data from numbers on a screen into a compelling case for action. Always lead with the insight, not the data. Your audience wants to know "so what?" before they want to know "what is?"</p>

<h3>Tools Beyond Excel</h3>
<p>While Excel handles most visualization needs, specialized tools offer additional capabilities. Google Data Studio (now Looker Studio) creates interactive web-based dashboards for free. Tableau Public lets you build sophisticated visualizations and share them online. For African data projects, tools like Datawrapper and Flourish are excellent for creating publication-ready charts that can be embedded in reports and websites. These tools complement Excel — they don't replace it. Master Excel visualization first, then explore these as your skills grow.</p>

<h3>Color Theory for Data Visualization</h3>
<p>Color is one of the most powerful tools in visualization, but it must be used intentionally. Use sequential color palettes (light to dark) for data that progresses from low to high — like revenue or temperature. Use diverging palettes (two colors meeting at a neutral middle) for data with a meaningful center point — like profit/loss or above/below average. Use categorical palettes (distinct colors) for different groups — like product categories or regions. In African contexts, be mindful of cultural color associations — red may signal danger in some cultures but prosperity in others. Always test your color choices with your intended audience. Remember that about 8% of men have color vision deficiency, so never rely on color alone to convey information — pair it with labels, patterns, or shapes. Test your charts in grayscale before publishing to ensure the information is still clear without color.</p>

<h3>Practical Exercise: Build a Mini Dashboard</h3>
<p>Create a dashboard for a small business with these components:</p>
<ol>
<li>A bar chart showing revenue by product category.</li>
<li>A line chart showing monthly revenue trend.</li>
<li>A pie chart showing expense breakdown.</li>
<li>A KPI card (use a text box with a formula) showing total profit.</li>
<li>A slicer to filter by quarter.</li>
</ol>
<p>Apply consistent formatting, remove chartjunk, and ensure all elements fit on one screen. Use a consistent color scheme — pick 2-3 colors from your brand palette and stick with them across all visualizations.</p>

<h3>Key Takeaways</h3>
<ul>
<li>Choose chart types based on the analytical question: comparison (bar), trend (line), part-of-whole (pie/treemap), distribution (histogram), relationship (scatter).</li>
<li>Always include titles, axis labels, and units in your charts — a chart without context is meaningless.</li>
<li>Conditional formatting (data bars, color scales, icon sets) creates visual analysis without separate charts.</li>
<li>Sparklines provide at-a-glance trends inside individual cells — perfect for dense dashboards.</li>
<li>Dashboards should fit on one screen with the most important metrics at the top-left.</li>
<li>Avoid truncated axes, 3D effects, rainbow colors, and excessive decoration — they mislead rather than inform.</li>
<li>Effective data visualization tells a story: hook, context, evidence, implication, action.</li>
<li>Before sharing any visualization, ask yourself: "Would someone unfamiliar with this data understand the story?" If not, simplify.</li>
</ul>
`;

// ─── LESSON 4: Introduction to SQL & Database Fundamentals ─────
const lesson4Content = `
<h2>What is SQL and Why Does It Matter?</h2>
<p>SQL (Structured Query Language) is the standard language for managing and querying data stored in relational databases. While Excel handles thousands of rows well, SQL handles millions or billions. When data outgrows spreadsheets — and it inevitably does — SQL is the tool that takes over.</p>

<p>Every major company uses SQL databases: banks store transactions, hospitals store patient records, e-commerce platforms store orders, social media platforms store user interactions. In Africa, mobile money platforms like M-Pesa, Airtel Money, and MTN Mobile Money process billions of transactions stored in SQL databases. Learning SQL opens doors to data analysis, business intelligence, backend development, and data engineering roles.</p>

<p>SQL is also the most portable data skill you can learn. The same SQL you learn on SQLite works on PostgreSQL, MySQL, SQL Server, and Oracle. Unlike Excel, which locks you into Microsoft's ecosystem, SQL works across every platform and every industry worldwide.</p>

<h3>Relational Database Concepts</h3>
<p>A relational database organizes data into tables (also called relations). Think of it as a collection of related spreadsheets:</p>
<ul>
<li><strong>Tables:</strong> Each table stores one type of entity (customers, orders, products). Tables have columns (attributes) and rows (records). A well-designed database has minimal redundancy — each piece of information lives in exactly one place.</li>
<li><strong>Columns:</strong> Define what data is stored (e.g., customer_name, email, phone). Each column has a data type (TEXT, INTEGER, DATE, DECIMAL). Data types enforce consistency — a price column cannot contain text, and a date column cannot contain numbers.</li>
<li><strong>Rows:</strong> Individual records (e.g., one customer, one order). Each row is uniquely identified by its primary key.</li>
<li><strong>Primary Key:</strong> A unique identifier for each row (e.g., customer_id). No two rows can have the same primary key. This is enforced by the database — you cannot accidentally create duplicates.</li>
<li><strong>Foreign Key:</strong> A column in one table that references the primary key of another table. This creates relationships between tables. For example, an orders table has a customer_id foreign key that links each order to a specific customer.</li>
<li><strong>Schemas:</strong> The structure of the database — which tables exist, what columns they have, and how they relate. The schema is designed before data is loaded, ensuring data integrity from the start.</li>
</ul>

<h3>Why Not Just Use Excel?</h3>
<p>Excel is excellent for many tasks, but SQL databases offer advantages when data grows:</p>
<ul>
<li><strong>Scale:</strong> Databases handle millions of rows efficiently. Excel slows dramatically beyond 100,000 rows and can crash beyond 1 million. SQL databases are designed for scale from the ground up.</li>
<li><strong>Concurrent access:</strong> Multiple users can read and write simultaneously. Excel files lock when one person edits — a major limitation for team environments.</li>
<li><strong>Data integrity:</strong> Enforce rules (e.g., email must be unique, age must be positive) at the database level. Bad data is rejected before it enters the system.</li>
<li><strong>Security:</strong> Control who can see, modify, or delete data at granular levels. A sales representative might see only their own customers, while a manager sees all.</li>
<li><strong>Relationships:</strong> Link related data without duplicating it. A customer's information lives in one place, referenced by all their orders. In Excel, you'd have to repeat the customer info in every order row.</li>
<li><strong>Performance:</strong> Indexed databases retrieve specific records in milliseconds, even from billions of rows. Excel has no indexing — it scans every row for every query.</li>
</ul>

<h3>Setting Up Your SQL Environment</h3>
<p>To practice SQL, you need a database server. Options include:</p>
<ul>
<li><strong>SQLite:</strong> A file-based database perfect for learning. No server setup required. Download DB Browser for SQLite (free) and you can start immediately. Your entire database is a single file on your computer.</li>
<li><strong>MySQL:</strong> The world's most popular open-source database. Free to install and widely used in web applications. Many African tech companies use MySQL for their backends.</li>
<li><strong>PostgreSQL:</strong> Advanced open-source database with powerful features. Increasingly popular in data analytics due to its support for window functions, CTEs, and JSON queries.</li>
<li><strong>Online sandboxes:</strong> Websites like SQLFiddle, DB Fiddle, or Mode Analytics let you write SQL in your browser without installing anything. Great for quick experiments and learning.</li>
</ul>
<p>For this course, we will use SQLite syntax, which is compatible with most other databases with minor differences. The core SQL commands (SELECT, WHERE, JOIN, GROUP BY) are standard across all databases.</p>

<h3>Your First SQL Query: SELECT</h3>
<p>The SELECT statement retrieves data from a table. It is the most fundamental SQL command:</p>
<pre><code>SELECT * FROM customers;</code></pre>
<p>This retrieves all columns (*) from the customers table. The semicolon at the end marks the end of the statement. You can specify columns instead of using *:</p>
<pre><code>SELECT customer_name, email FROM customers;</code></pre>
<p>You can also create calculated columns — the AS keyword creates an alias (a temporary name):</p>
<pre><code>SELECT product_name, price, quantity, price * quantity AS total_value
FROM products;</code></pre>
<p>Using specific column names instead of * is a best practice — it makes your queries clearer and more maintainable. If the table structure changes, your query won't break.</p>

<h3>Filtering Data with WHERE</h3>
<p>The WHERE clause filters rows based on conditions. Without WHERE, you get all rows — with WHERE, you get only the rows that match:</p>
<pre><code>SELECT * FROM orders WHERE amount > 1000;</code></pre>
<p>Comparison operators include: = (equals), != or <> (not equals), > (greater than), < (less than), >= (greater or equal), <= (less or equal).</p>

<p>Combine conditions with AND/OR for complex filtering:</p>
<pre><code>SELECT * FROM orders
WHERE amount > 1000 AND status = 'completed';</code></pre>

<pre><code>SELECT * FROM customers
WHERE country = 'Kenya' OR country = 'Nigeria';</code></pre>

<p>Use BETWEEN for ranges (inclusive of both endpoints):</p>
<pre><code>SELECT * FROM orders
WHERE order_date BETWEEN '2025-01-01' AND '2025-03-31';</code></pre>

<p>Use IN for multiple values — cleaner than multiple OR conditions:</p>
<pre><code>SELECT * FROM products
WHERE category IN ('Electronics', 'Clothing', 'Books');</code></pre>

<p>Use LIKE for pattern matching with wildcards (% matches any characters):</p>
<pre><code>SELECT * FROM customers WHERE name LIKE 'A%';  -- starts with A
SELECT * FROM customers WHERE email LIKE '%@gmail.com';  -- Gmail addresses
SELECT * FROM customers WHERE name LIKE '%smith%';  -- contains "smith"</code></pre>

<p>Use IS NULL to check for missing values:</p>
<pre><code>SELECT * FROM customers WHERE phone IS NULL;
SELECT * FROM customers WHERE phone IS NOT NULL;</code></pre>

<h3>Sorting with ORDER BY</h3>
<p>ORDER BY sorts results by one or more columns. This is essential for finding top performers, worst performers, and rankings:</p>
<pre><code>SELECT * FROM orders ORDER BY amount DESC;  -- highest first
SELECT * FROM customers ORDER BY country, city;  -- country then city
SELECT * FROM products ORDER BY price ASC;  -- lowest price first (ASC is default)</code></pre>
<p>ASC (ascending) is the default, so ORDER BY amount is the same as ORDER BY amount ASC. DESC sorts in descending order.</p>

<h3>Limiting Results with LIMIT</h3>
<p>When exploring large datasets, you often want just a sample — or you need the top/bottom N records:</p>
<pre><code>SELECT * FROM orders ORDER BY amount DESC LIMIT 10;  -- top 10 largest orders
SELECT * FROM customers LIMIT 5;  -- first 5 customers (useful for quick inspection)
SELECT * FROM orders ORDER BY amount DESC LIMIT 1 OFFSET 10;  -- 11th largest (skips first 10)</code></pre>
<p>LIMIT is especially useful during development — you don't want to wait for a query to return a million rows when you're just checking if the logic is correct.</p>

<h3>Aggregate Functions</h3>
<p>Aggregate functions combine multiple rows into a single result — the SQL equivalent of Excel's SUM, AVERAGE, etc. They are the foundation of data analysis in SQL:</p>
<ul>
<li><strong>COUNT(*):</strong> Number of rows. =COUNT(*) returns the total count including NULLs. COUNT(column) excludes NULLs.</li>
<li><strong>SUM(column):</strong> Total of numeric values. Ignores NULL values automatically.</li>
<li><strong>AVG(column):</strong> Average of numeric values. Be aware that AVG ignores NULLs — a column with values 10, 20, and NULL averages to 15, not 10.</li>
<li><strong>MAX(column) / MIN(column):</strong> Highest and lowest values. Works on numbers, text (alphabetical order), and dates.</li>
</ul>
<pre><code>SELECT COUNT(*) AS total_orders, SUM(amount) AS total_revenue,
       AVG(amount) AS avg_order_value, MAX(amount) AS largest_order
FROM orders;</code></pre>

<h3>GROUP BY: Grouping and Aggregating</h3>
<p>GROUP BY splits data into groups and applies aggregate functions to each group. This is one of the most important concepts in SQL analytics:</p>
<pre><code>SELECT category, COUNT(*) AS product_count, AVG(price) AS avg_price
FROM products
GROUP BY category;</code></pre>
<p>This returns one row per category with the count and average price for each. Without GROUP BY, COUNT(*) would give you a single number for the entire table.</p>

<p><strong>HAVING:</strong> Filters groups (like WHERE but for aggregates). WHERE filters individual rows; HAVING filters grouped results:</p>
<pre><code>SELECT category, AVG(price) AS avg_price
FROM products
GROUP BY category
HAVING AVG(price) > 500;</code></pre>
<p>This returns only categories where the average price exceeds 500. You cannot use WHERE with aggregate functions — HAVING is specifically designed for this purpose.</p>

<h3>JOINs: Connecting Related Tables</h3>
<p>The real power of relational databases is connecting data across tables. JOINs combine rows from two or more tables based on related columns:</p>
<pre><code>SELECT customers.customer_name, orders.order_date, orders.amount
FROM customers
JOIN orders ON customers.customer_id = orders.customer_id;</code></pre>
<p>This combines each customer with their orders. The ON clause specifies how the tables are related — the customer_id must match in both tables.</p>

<p><strong>Types of JOINs:</strong></p>
<ul>
<li><strong>JOIN (INNER JOIN):</strong> Only returns rows that have matches in both tables. Customers without orders are excluded. This is the most common join type.</li>
<li><strong>LEFT JOIN:</strong> Returns all rows from the left table and matching rows from the right. Customers without orders show NULL for order fields. Useful for finding "customers who have never ordered."</li>
<li><strong>RIGHT JOIN:</strong> Returns all rows from the right table and matching rows from the left. Less commonly used — you can usually rewrite a RIGHT JOIN as a LEFT JOIN by swapping the table order.</li>
<li><strong>FULL JOIN:</strong> Returns all rows from both tables. Non-matching rows show NULL. Useful for finding mismatches between two datasets.</li>
</ul>

<h3>INSERT, UPDATE, DELETE: Modifying Data</h3>
<p>While SELECT reads data, these statements modify it. Use them carefully — changes are permanent (unless wrapped in a transaction):</p>
<pre><code>-- Insert a new row
INSERT INTO customers (customer_name, email, country)
VALUES ('Amina Hassan', 'amina@example.com', 'Kenya');

-- Update existing rows — always use WHERE to limit scope
UPDATE customers SET country = 'Tanzania' WHERE customer_id = 42;

-- Delete rows — always use WHERE to limit scope
DELETE FROM orders WHERE order_date < '2020-01-01';</code></pre>
<p><strong>Caution:</strong> Always test DELETE and UPDATE with a SELECT first to verify which rows will be affected. Running DELETE without WHERE deletes ALL rows. This is the most common and most devastating SQL mistake.</p>

<h3>SQL vs Excel: When to Use Which</h3>
<ul>
<li><strong>Use Excel:</strong> Quick one-time analysis, visual dashboards, small datasets (less than 100K rows), sharing with non-technical users, exploratory analysis where you need to see the data visually.</li>
<li><strong>Use SQL:</strong> Large datasets, repeated queries, multi-user access, data integrity requirements, automation, integration with applications, data that changes frequently.</li>
<li><strong>Use both:</strong> Query data with SQL, then import into Excel for visualization. This is the most common professional workflow — SQL handles the heavy lifting, Excel handles the presentation.</li>
</ul>

<h3>Practical Exercise: Query a Sample Database</h3>
<p>Using a sample database with tables for customers, orders, products, and order_items:</p>
<ol>
<li>Find all customers from Kenya. <code>SELECT * FROM customers WHERE country = 'Kenya';</code></li>
<li>Calculate total revenue per customer. <code>SELECT customer_id, SUM(amount) AS total FROM orders GROUP BY customer_id;</code></li>
<li>Find the top 5 best-selling products by quantity. <code>SELECT product_name, SUM(quantity) FROM order_items JOIN products ON order_items.product_id = products.product_id GROUP BY product_name ORDER BY SUM(quantity) DESC LIMIT 5;</code></li>
<li>List all orders with customer names (using JOIN).</li>
<li>Find customers who have never placed an order (using LEFT JOIN with NULL check).</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>SQL is the standard language for querying relational databases — essential for working with large datasets across any industry.</li>
<li>Relational databases organize data into tables with primary and foreign keys creating relationships — data lives in one place and is referenced by others.</li>
<li>SELECT retrieves data, WHERE filters it, ORDER BY sorts it, LIMIT restricts output — these four clauses form the backbone of every query.</li>
<li>Aggregate functions (COUNT, SUM, AVG, MAX, MIN) summarize data across rows.</li>
<li>GROUP BY splits data into groups for aggregate analysis; HAVING filters groups based on aggregate conditions.</li>
<li>JOINs connect related tables — INNER JOIN for matching rows, LEFT JOIN for all rows from one table with matches from another.</li>
<li>SQL handles millions of rows efficiently; Excel handles thousands well. Use the right tool for the right scale.</li>
<li>Always test DELETE and UPDATE with a SELECT first — the most devastating SQL mistake is deleting or modifying more data than intended.</li>
</ul>
`;

// ─── LESSON 5: Advanced SQL for Data Analysis ─────
const lesson5Content = `
<h2>Moving Beyond Basic Queries</h2>
<p>In the previous lesson, you learned the fundamentals of SQL — SELECT, WHERE, JOIN, and aggregate functions. Now we dive deeper into the techniques that professional data analysts use daily. These advanced patterns let you answer complex business questions that simple queries cannot handle.</p>

<p>Think of basic SQL as learning the alphabet — it lets you form words. Advanced SQL is learning grammar and rhetoric — it lets you tell stories with data. These techniques are what separate a data analyst from someone who just runs simple queries.</p>

<h3>Subqueries: Queries Within Queries</h3>
<p>A subquery is a SELECT statement nested inside another query. They are used for comparisons, filtering, and creating derived tables:</p>
<p><strong>Subquery in WHERE clause:</strong></p>
<pre><code>SELECT * FROM products
WHERE price > (SELECT AVG(price) FROM products);</code></pre>
<p>This finds products priced above the average — the subquery calculates the average, and the outer query compares against it. The subquery runs first, producing a single value that the outer query uses.</p>

<p><strong>Subquery in FROM clause (derived table):</strong></p>
<pre><code>SELECT category, avg_price
FROM (SELECT category, AVG(price) AS avg_price FROM products GROUP BY category) AS category_avg
WHERE avg_price > 500;</code></pre>
<p>This creates a temporary result set (category_avg) that the outer query filters. Derived tables are useful when you need to aggregate first, then filter on the aggregated results.</p>

<p><strong>Correlated subqueries:</strong> Reference the outer query inside the subquery:</p>
<pre><code>SELECT customer_name,
  (SELECT SUM(amount) FROM orders WHERE orders.customer_id = customers.customer_id) AS total_spent
FROM customers;</code></pre>
<p>This runs the subquery once per customer — less efficient than a JOIN but sometimes necessary for complex logic. Use correlated subqueries sparingly; they can be slow on large datasets.</p>

<h3>Window Functions: Analysis Without Grouping</h3>
<p>Window functions are the most powerful analytical tool in SQL. They perform calculations across a set of rows related to the current row, without collapsing them into a single output row. This means you can see both the individual row and the aggregate simultaneously:</p>
<pre><code>SELECT
  customer_name,
  order_date,
  amount,
  SUM(amount) OVER (PARTITION BY customer_id ORDER BY order_date) AS running_total
FROM orders;</code></pre>
<p>This calculates a running total for each customer — the SUM function looks at all rows for that customer up to the current row. Notice that every original row is preserved — the running total is added as an extra column.</p>

<p><strong>Key window functions:</strong></p>
<ul>
<li><strong>ROW_NUMBER():</strong> Assigns sequential numbers. ROW_NUMBER() OVER (ORDER BY amount DESC) gives each row a rank. Useful for numbering rows uniquely.</li>
<li><strong>RANK():</strong> Like ROW_NUMBER but handles ties. Two rows with the same value get the same rank. The next row after a tie gets a rank with a gap (e.g., 1, 1, 3).</li>
<li><strong>DENSE_RANK():</strong> Like RANK but without gaps. If two rows tie for rank 1, the next row is rank 2 (not 3). Use DENSE_RANK when you want consecutive ranks.</li>
<li><strong>LAG(column, n):</strong> Accesses a value from n rows before the current row. LAG(amount, 1) OVER (ORDER BY order_date) gives the previous order's amount. Essential for calculating month-over-month changes.</li>
<li><strong>LEAD(column, n):</strong> Accesses a value from n rows after the current row. Useful for calculating time until next event.</li>
<li><strong>NTILE(n):</strong> Divides results into n groups. NTILE(4) OVER (ORDER BY amount) assigns quartiles (1-4). Useful for segmenting data into tiers.</li>
<li><strong>FIRST_VALUE(column) / LAST_VALUE(column):</strong> Returns the first or last value in the window frame.</li>
</ul>

<h3>CTEs: Common Table Expressions</h3>
<p>CTEs make complex queries readable by breaking them into named steps. Think of them as variables for your query logic:</p>
<pre><code>WITH monthly_revenue AS (
  SELECT
    DATE_TRUNC('month', order_date) AS month,
    SUM(amount) AS revenue
  FROM orders
  GROUP BY 1
),
monthly_growth AS (
  SELECT
    month,
    revenue,
    LAG(revenue) OVER (ORDER BY month) AS prev_month,
    (revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month) * 100 AS growth_pct
  FROM monthly_revenue
)
SELECT * FROM monthly_growth WHERE growth_pct < 0;</code></pre>
<p>This finds months with negative revenue growth. The first CTE calculates monthly revenue; the second calculates growth rates; the final query filters for declining months. Each step is named and self-contained, making the logic transparent.</p>
<p>CTEs are preferred over subqueries for readability. They also allow recursive queries — useful for hierarchical data like organizational charts or product category trees.</p>

<h3>Case Statements: Conditional Logic</h3>
<p>CASE creates conditional columns — the SQL equivalent of nested IF statements. They work anywhere a value is expected:</p>
<pre><code>SELECT
  product_name,
  price,
  CASE
    WHEN price < 500 THEN 'Budget'
    WHEN price < 2000 THEN 'Mid-range'
    WHEN price < 10000 THEN 'Premium'
    ELSE 'Luxury'
  END AS price_tier
FROM products;</code></pre>
<p>CASE works in SELECT, WHERE, ORDER BY, GROUP BY, and even inside aggregate functions. Example: Calculate total revenue but only count completed orders:</p>
<pre><code>SELECT SUM(CASE WHEN status = 'completed' THEN amount ELSE 0 END) AS completed_revenue,
       SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END) AS pending_revenue
FROM orders;</code></pre>

<h3>DATE Functions for Time Analysis</h3>
<p>Date manipulation is essential for time-based analysis — almost every business question involves time:</p>
<ul>
<li><strong>DATE_TRUNC('unit', date):</strong> Truncates to the specified unit. DATE_TRUNC('month', order_date) gives the first day of the month. Essential for grouping by time periods.</li>
<li><strong>EXTRACT(unit FROM date):</strong> Extracts a component. EXTRACT(DOW FROM order_date) gives the day of week (0=Sunday). Useful for analyzing patterns by day, month, or quarter.</li>
<li><strong>DATEADD(unit, n, date):</strong> Adds time. DATEADD('month', -3, CURRENT_DATE) gives 3 months ago. Useful for calculating lookback windows.</li>
<li><strong>DATEDIFF(unit, start, end):</strong> Difference between dates. DATEDIFF('day', order_date, CURRENT_DATE) gives days since order. Essential for calculating customer age, response times, and SLA compliance.</li>
</ul>

<h3>Data Cleaning with SQL</h3>
<p>Real data needs cleaning before analysis. SQL provides powerful tools for data preparation:</p>
<p><strong>Handling NULLs:</strong></p>
<pre><code>-- Replace NULLs with defaults
SELECT COALESCE(phone, 'N/A') AS phone FROM customers;

-- Filter out NULLs
SELECT * FROM orders WHERE amount IS NOT NULL;

-- NULL-safe equality check
SELECT * FROM customers WHERE phone = 'N/A' OR phone IS NULL;</code></pre>

<p><strong>Removing duplicates:</strong></p>
<pre><code>-- Keep only the most recent record per customer
WITH ranked AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY updated_at DESC) AS rn
  FROM customers
)
DELETE FROM ranked WHERE rn > 1;</code></pre>
<p>This approach uses ROW_NUMBER to assign a rank to each duplicate, keeping only the first (most recent) and deleting the rest. It is more reliable than DISTINCT, which only removes exact duplicates.</p>

<p><strong>Standardizing text:</strong></p>
<pre><code>SELECT
  TRIM(LOWER(email)) AS clean_email,
  INITCAP(customer_name) AS proper_name
FROM customers;</code></pre>

<h3>Pivoting Data with SQL</h3>
<p>Turning rows into columns (pivoting) is useful for cross-tabulation — the same operation as Excel PivotTables:</p>
<pre><code>SELECT
  product_name,
  SUM(CASE WHEN EXTRACT(MONTH FROM order_date) = 1 THEN amount ELSE 0 END) AS jan,
  SUM(CASE WHEN EXTRACT(MONTH FROM order_date) = 2 THEN amount ELSE 0 END) AS feb,
  SUM(CASE WHEN EXTRACT(MONTH FROM order_date) = 3 THEN amount ELSE 0 END) AS mar
FROM orders
JOIN products ON orders.product_id = products.product_id
GROUP BY product_name;</code></pre>
<p>This creates a monthly revenue pivot table in SQL — the same result as an Excel PivotTable but written as a query. Pivoting in SQL is essential when you need to reshape data for reporting or when the data will be imported into a system that expects columnar format.</p>

<h3>Performance Optimization</h3>
<p>As datasets grow, query performance matters. A query that takes 1 second on 1,000 rows might take 10 minutes on 1,000,000 rows without optimization:</p>
<ul>
<li><strong>Indexes:</strong> Create indexes on columns used in WHERE, JOIN, and ORDER BY. An index on customer_id speeds up all queries filtering by customer. Think of an index like a book's index — it lets the database find data without scanning every row.</li>
<li><strong>SELECT specific columns:</strong> Avoid SELECT * in production — it wastes bandwidth and prevents index usage. Select only the columns you need.</li>
<li><strong>Avoid functions on indexed columns:</strong> WHERE YEAR(order_date) = 2025 cannot use an index on order_date. Use WHERE order_date >= '2025-01-01' AND order_date < '2026-01-01' instead. This is called SARGable (Search ARGument-able) optimization.</li>
<li><strong>Use EXPLAIN:</strong> Most databases have EXPLAIN or EXPLAIN ANALYZE to show query execution plans. This reveals whether your query is scanning entire tables or using indexes. Learn to read execution plans — they are your performance debugging tool.</li>
</ul>

<h3>Common SQL Anti-Patterns</h3>
<p>As you write more complex queries, watch out for these common mistakes that hurt performance and readability. Avoid using SELECT * in production queries — always specify the columns you need. Do not nest subqueries more than two levels deep — rewrite them as CTEs for clarity. Never use DISTINCT as a fix for duplicate results from improper JOINs — fix the JOIN instead. Avoid using OR in WHERE clauses when IN would work — databases optimize IN more efficiently. Do not calculate aggregates in application code when the database can do it faster. These anti-patterns are easy to adopt and hard to unlearn, so build good habits from the start.</p>

<h3>Writing Readable SQL</h3>
<p>SQL queries are read far more often than they are written. Write SQL that others (and your future self) can understand. Use consistent indentation — indent subqueries and CTEs. Break long queries into CTEs with descriptive names like monthly_revenue or active_customers. Add brief comments explaining complex logic. Use table aliases consistently — abbreviate customers as c and orders as o throughout the query. Name your columns clearly — revenue is better than amt, customer_count is better than cnt. These small habits make the difference between a query that takes minutes to understand and one that takes hours. Document your assumptions in comments — if you are filtering out NULL values or assuming a specific date range, say so explicitly.</p>

<h3>Real-World Analytical Patterns</h3>
<p>These patterns answer common business questions that every data analyst encounters. Mastering these patterns means you can handle the vast majority of analytical requests without searching for solutions online. Each pattern builds on the techniques you have learned — subqueries, window functions, CTEs, and date functions — and combines them into practical, reusable solutions.</p>
<p><strong>Cohort analysis (retention):</strong> Track how many customers from each signup month are still active over time:</p>
<pre><code>SELECT
  DATE_TRUNC('month', first_order) AS cohort,
  DATEDIFF('month', first_order, order_date) AS months_since,
  COUNT(DISTINCT customer_id) AS active_customers
FROM (
  SELECT customer_id, order_date,
    MIN(order_date) OVER (PARTITION BY customer_id) AS first_order
  FROM orders
) sub
GROUP BY 1, 2;</code></pre>

<p><strong>Top-N per group:</strong> Find the top 3 products in each category by sales:</p>
<pre><code>WITH ranked AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY category ORDER BY sales DESC) AS rn
  FROM products
)
SELECT * FROM ranked WHERE rn <= 3;</code></pre>

<p><strong>Year-over-year comparison:</strong> Compare this year's revenue to last year's:</p>
<pre><code>SELECT
  EXTRACT(YEAR FROM order_date) AS year,
  SUM(amount) AS revenue,
  LAG(SUM(amount)) OVER (ORDER BY EXTRACT(YEAR FROM order_date)) AS prev_year,
  (SUM(amount) - LAG(SUM(amount)) OVER (ORDER BY EXTRACT(YEAR FROM order_date))) /
    LAG(SUM(amount)) OVER (ORDER BY EXTRACT(YEAR FROM order_date)) * 100 AS yoy_growth
FROM orders
GROUP BY 1;</code></pre>

<h3>Practical Exercise: Complex Analysis</h3>
<p>Using a database with customers, orders, products, and order_items tables:</p>
<ol>
<li>Calculate each customer's lifetime value and rank them using RANK().</li>
<li>Find the month-over-month revenue growth rate using LAG().</li>
<li>Identify customers who haven't ordered in 90+ days (churn risk) using DATEDIFF.</li>
<li>Find the top product in each category by revenue using ROW_NUMBER().</li>
<li>Create a cohort analysis showing customer retention by signup month.</li>
</ol>

<h3>Practical Exercise: Advanced Analysis</h3>
<p>Using the same database, attempt these more complex queries. Calculate each customer's monthly spend and identify the top 10% of customers by lifetime value using NTILE. Find products that have never been ordered using a LEFT JOIN with NULL check. Create a running total of daily revenue partitioned by payment method. Calculate the average time between consecutive orders for each customer — this is a key metric for subscription businesses. These exercises combine multiple advanced techniques in a single query, which is how real analytical work actually looks.</p>

<h3>Key Takeaways</h3>
<ul>
<li>Subqueries enable comparisons and filtering against calculated values — use them when you need a reference point like average or maximum.</li>
<li>Window functions (ROW_NUMBER, RANK, LAG, LEAD, SUM OVER) perform analysis across related rows without grouping — the most powerful analytical tool in SQL.</li>
<li>CTEs make complex queries readable by breaking them into named steps — always prefer CTEs over deeply nested subqueries.</li>
<li>CASE statements create conditional columns for categorization and tiering — they work anywhere a value is expected.</li>
<li>Date functions (DATE_TRUNC, EXTRACT, DATEADD, DATEDIFF) enable time-based analysis — essential for trends, cohorts, and comparisons.</li>
<li>Data cleaning in SQL handles NULLs, duplicates, and text standardization — prepare data before analyzing.</li>
<li>Performance matters: use indexes, avoid SELECT *, and use EXPLAIN to optimize queries — a slow query is a broken query at scale.</li>
<li>Master these patterns and you can answer virtually any business question with SQL.</li>
</ul>
`;

// ─── LESSON 6: Data Cleaning & Preparation ─────
const lesson6Content = `
<h2>The 80/20 Rule of Data Analysis</h2>
<p>Here is a truth that every data professional learns the hard way: 80% of data analysis is cleaning and preparation. The actual analysis — the modeling, visualization, and insight generation — takes only 20% of the time. This is not a waste of time; it is the foundation upon which all reliable insights are built.</p>

<p>Dirty data leads to wrong conclusions. If your sales data contains duplicate entries, your revenue figures are inflated. If customer names are inconsistently formatted, you cannot accurately count unique customers. If dates are in different formats, time-based analysis breaks entirely. Data cleaning is not optional — it is the most critical step in the analytics process.</p>

<p>In the African context, data cleaning is especially important because data often comes from multiple sources with different standards. A Kenyan business might receive data from M-Pesa (formatted one way), manual spreadsheets (formatted another way), and web forms (formatted yet another way). Combining these sources without cleaning produces garbage results. The phrase "garbage in, garbage out" has never been more true.</p>

<h3>Common Data Quality Issues</h3>
<p>Understanding what can go wrong helps you find and fix problems systematically:</p>
<ul>
<li><strong>Missing values:</strong> Empty cells, NULL values, or placeholder text like "N/A," "unknown," or "0" (when 0 is not meaningful). Missing data can bias analysis if the missingness is not random. For example, if high-value customers are less likely to fill out surveys, your average satisfaction score will be artificially low.</li>
<li><strong>Duplicate records:</strong> The same entity recorded multiple times. Common after data merges, system migrations, or manual entry errors. A customer who appears twice inflates your customer count and distorts per-customer metrics.</li>
<li><strong>Inconsistent formatting:</strong> Dates in different formats (MM/DD/YYYY vs DD/MM/YYYY), mixed capitalization (Nairobi vs NAIROBI vs nairobi), inconsistent abbreviations (St vs Street vs Str). This prevents accurate grouping and counting.</li>
<li><strong>Invalid values:</strong> Negative ages, future birth dates, impossible coordinates, text in numeric fields. These are usually data entry errors but can also indicate system bugs.</li>
<li><strong>Structural errors:</strong> Headers in wrong rows, merged cells, multiple data types in one column. These break tools like PivotTables and SQL imports.</li>
<li><strong>Encoding issues:</strong> Special characters displaying as garbage (Ã© instead of é) due to character encoding mismatches. Common when data crosses systems with different encoding standards.</li>
</ul>

<h3>The Data Cleaning Workflow</h3>
<p>A systematic approach ensures you don't miss anything:</p>
<ol>
<li><strong>Profile the data:</strong> Understand what you have. How many rows? What columns? What data types? What are the value ranges? How many missing values per column? This initial exploration reveals the scope of cleaning needed.</li>
<li><strong>Document issues:</strong> List every problem you find. Create a cleaning checklist. This documentation becomes your cleaning plan and audit trail.</li>
<li><strong>Clean systematically:</strong> Fix one issue at a time, documenting each change. Do not try to fix everything at once — you will lose track of what you changed and why.</li>
<li><strong>Validate:</strong> After cleaning, verify the data makes sense. Check row counts, value distributions, and logical consistency. Compare before and after metrics.</li>
<li><strong>Document the process:</strong> Record what you cleaned and why. This is essential for reproducibility and audit trails. If someone asks "how did you get this number?" you need to be able to trace back.</li>
</ol>

<h3>Handling Missing Data</h3>
<p>Not all missing data should be treated the same way. The right approach depends on why the data is missing and what analysis you plan to do:</p>
<ul>
<li><strong>Delete rows:</strong> Only if the missing data is minimal (less than 5% of rows) and the missingness is random. Deleting too many rows introduces bias. Never delete rows if the missingness is systematic (e.g., all customers from a certain region are missing).</li>
<li><strong>Delete columns:</strong> If a column has more than 50% missing values and is not critical, it may not be worth keeping. A column with 90% missing values tells you almost nothing.</li>
<li><strong>Fill with mean/median:</strong> For numeric data, filling with the average preserves the overall distribution but reduces variability. Use median for skewed data (income, housing prices) where the mean is influenced by outliers.</li>
<li><strong>Fill with mode:</strong> For categorical data, filling with the most common value is often appropriate. If most customers are from "Nairobi," filling missing cities with "Nairobi" is reasonable.</li>
<li><strong>Forward/backward fill:</strong> For time series data, use the previous (forward fill) or next (backward fill) value. This preserves temporal patterns — yesterday's temperature is a good proxy for today's.</li>
<li><strong>Interpolation:</strong> Estimate missing values based on surrounding values. Linear interpolation connects known points with straight lines. Useful for gradually changing data like temperature or stock prices.</li>
<li><strong>Flag as missing:</strong> Sometimes the fact that data is missing is itself informative. Create a "is_missing" column to preserve this information. Missing income data might indicate a new customer who hasn't disclosed their income yet.</li>
</ul>

<h3>Removing Duplicates</h3>
<p>Duplicates come in two flavors:</p>
<ul>
<li><strong>Exact duplicates:</strong> Every column matches. Easy to detect and remove. In Excel, use Data > Remove Duplicates. In SQL, use SELECT DISTINCT or ROW_NUMBER to identify and remove them.</li>
<li><strong>Fuzzy duplicates:</strong> Same entity but with slight variations (e.g., "John Smith" vs "Jon Smith" or "john.smith@email.com" vs "johnsmith@email.com"). These require fuzzy matching algorithms. Excel's Power Query has a built-in fuzzy matching feature.</li>
</ul>
<p>Before removing duplicates, always count them first. Compare the count before and after to ensure you removed the right number. Investigate a sample of duplicates to understand why they occurred — if the same record appears twice, there might be a system bug that needs fixing.</p>

<h3>Text Cleaning Techniques</h3>
<p>Text data is notoriously messy. Common cleaning operations:</p>
<ul>
<li><strong>TRIM:</strong> Remove leading, trailing, and extra spaces. "  Hello   World  " becomes "Hello World". Spaces are invisible but break VLOOKUP and other matching functions.</li>
<li><strong>LOWER/UPPER:</strong> Standardize case. Use lowercase for comparison and matching. "NAIROBI" and "nairobi" should match in your analysis.</li>
<li><strong>Remove special characters:</strong> Strip non-alphanumeric characters using SUBSTITUTE or REGEX functions. Phone numbers with dashes, parentheses, and spaces should be standardized.</li>
<li><strong>Split/merge columns:</strong> Separate "Full Name" into "First Name" and "Last Name" using LEFT, RIGHT, FIND, and MID. Or merge "Street," "City," "Country" into a single "Address" column.</li>
<li><strong>Standardize formats:</strong> Convert phone numbers to a consistent format (e.g., +254XXXXXXXXX for Kenyan numbers), normalize addresses, standardize abbreviations (St -> Street).</li>
</ul>

<h3>Data Type Conversion</h3>
<p>Mismatched data types cause calculation errors and analysis failures:</p>
<ul>
<li><strong>Numbers stored as text:</strong> Common after importing from CSV. A number stored as text aligns left and has a small green triangle. Use VALUE() in Excel or CAST() in SQL to convert. Until converted, SUM will ignore these values.</li>
<li><strong>Text stored as dates:</strong> Use DATEVALUE() or DATE() functions to convert text to proper dates. "2025-01-15" as text cannot be used in date arithmetic.</li>
<li><strong>Booleans as text:</strong> Convert "TRUE"/"FALSE" strings to actual TRUE/FALSE values. Text "TRUE" is not the same as logical TRUE in formulas.</li>
</ul>
<p>Always verify conversions. Converting "12AB" to a number will produce an error — you need to handle these cases first. Check a sample of converted values to ensure the conversion worked correctly.</p>

<h3>Outlier Detection and Treatment</h3>
<p>Outliers are extreme values that differ significantly from other observations. They can be errors or genuine extremes:</p>
<ul>
<li><strong>Visual detection:</strong> Box plots and scatter plots reveal outliers visually. A point far from the cluster is an outlier.</li>
<li><strong>Statistical methods:</strong> Values beyond 1.5 × IQR (interquartile range) are commonly flagged as outliers. Z-scores beyond ±3 also indicate outliers. IQR method: Q1 - 1.5*IQR to Q3 + 1.5*IQR is the "normal" range.</li>
<li><strong>Context matters:</strong> A transaction of KES 1,000,000 might be an error for a small shop but normal for a car dealership. Always consider domain knowledge before removing outliers.</li>
</ul>
<p><strong>Treatment options:</strong> Remove (if error), cap/winsorize (set to a maximum threshold), transform (use log or square root to reduce the impact of extremes), or keep (if genuine). The right choice depends on whether the outlier is an error or a real observation.</p>

<h3>Data Validation Rules</h3>
<p>Prevent bad data from entering your system — prevention is better than cure:</p>
<ul>
<li><strong>Range checks:</strong> Ensure values fall within expected ranges (age 0-120, percentage 0-100, price > 0). Reject entries outside the range.</li>
<li><strong>Format checks:</strong> Validate patterns (email format, phone number format, postal code format). Use regular expressions or input masks.</li>
<li><strong>Referential integrity:</strong> Ensure foreign keys reference valid primary keys (an order cannot reference a non-existent customer). Databases enforce this automatically with foreign key constraints.</li>
<li><strong>Uniqueness constraints:</strong> Prevent duplicate entries for fields that should be unique (email addresses, ID numbers). The database rejects duplicate inserts.</li>
</ul>

<h3>Automating Data Cleaning</h3>
<p>Manual cleaning is slow and error-prone. For repeated datasets, automate your cleaning steps. In Excel, record a macro that performs your standard cleaning routine — remove duplicates, trim text, convert data types, and apply formatting. In SQL, create views that join and clean data automatically. For CSV imports, write a Python script or use Power Query to apply transformations on every refresh. The goal is to spend your time on analysis, not on repeating the same cleaning steps every time new data arrives. Automation also reduces human error — once the cleaning logic is correct, it stays correct.</p>

<h3>Power Query: Excel's Data Transformation Engine</h3>
<p>Power Query is Excel's built-in ETL (Extract, Transform, Load) tool. It automates data cleaning and makes it repeatable:</p>
<ol>
<li>Go to Data > Get Data > From File/Database/Website.</li>
<li>The Power Query Editor opens with your data preview.</li>
<li>Apply transformations: remove columns, filter rows, change data types, split columns, merge tables. Each step appears in the Applied Steps panel on the right.</li>
<li>Each step is recorded and can be edited, reordered, or deleted. This is the key advantage — you see exactly what transformations were applied.</li>
<li>Click Close & Load to import the cleaned data into Excel.</li>
</ol>
<p>Power Query is transformative because it is repeatable — when new data arrives, you click Refresh and all cleaning steps apply automatically. No manual cleaning, no forgotten steps, no errors. It also handles large datasets (millions of rows) much faster than manual Excel operations.</p>

<h3>Documenting Your Cleaning Process</h3>
<p>Documentation is not optional. A cleaning log should include:</p>
<ul>
<li>What data source was used (file name, download date, version).</li>
<li>What issues were found (list each one with counts).</li>
<li>What actions were taken to fix each issue.</li>
<li>What rows/columns were affected (counts before and after).</li>
<li>What assumptions were made (e.g., "assumed missing values are random").</li>
<li>What decisions were made and why (e.g., "chose to impute missing ages with median rather than mean because income data is right-skewed").</li>
</ul>
<p>This documentation enables others to understand your analysis, reproduce your results, and identify potential issues. In professional settings, this is often required for compliance and audit purposes.</p>

<h3>Real-World Example: Cleaning a Customer Database</h3>
<p>Walk through cleaning a customer dataset with these issues:</p>
<ol>
<li>15% of email addresses are missing — decide whether to delete, flag, or impute. If emails are needed for marketing, flag them and follow up separately.</li>
<li>Phone numbers are in 5 different formats (+254..., 07..., 07XX XXX XXX) — standardize to international format using SUBSTITUTE and VALUE.</li>
<li>Customer names have inconsistent capitalization and spelling variants — use PROPER() for capitalization and a fuzzy matching approach for variants.</li>
<li>Dates are in three different formats (DD/MM/YYYY, YYYY-MM-DD, Month DD, YYYY) — convert all to ISO 8601 (YYYY-MM-DD) for consistency.</li>
<li>12 exact duplicate records and 8 fuzzy duplicates — remove exact duplicates automatically, review fuzzy duplicates manually.</li>
<li>Country names have abbreviations, full names, and misspellings — create a mapping table and use VLOOKUP to standardize.</li>
</ol>
<p>For each issue, document the approach, apply the fix, and verify the result. Track row counts at each step to ensure no data was accidentally lost.</p>

<h3>Key Takeaways</h3>
<ul>
<li>80% of data analysis time is spent on cleaning and preparation — this is normal and essential. Do not rush this step.</li>
<li>Common data quality issues include missing values, duplicates, inconsistent formatting, and invalid data. Profile your data first to understand what needs fixing.</li>
<li>Follow a systematic workflow: profile, document, clean, validate, document again. Skipping steps leads to errors and reproducibility problems.</li>
<li>Handle missing data thoughtfully — deletion, imputation, or flagging depending on the context and why the data is missing.</li>
<li>Text cleaning (TRIM, LOWER, standardization) is essential for accurate analysis — invisible spaces and case differences break matching and grouping.</li>
<li>Outliers may be errors or genuine extremes — always consider domain knowledge before removing. A large transaction might be legitimate.</li>
<li>Power Query automates cleaning processes, making them repeatable and auditable. Invest time in learning it — it pays dividends.</li>
<li>Always document your cleaning process for reproducibility and transparency. Your future self will thank you.</li>
<li>In African contexts, be especially attentive to currency conversion issues, date format variations across countries, and name spelling inconsistencies across languages.</li>
</ul>
`;

// ─── LESSON 7: Statistical Thinking for Data Analysis ─────
const lesson7Content = `
<h2>Statistics is Not Math — It is Thinking</h2>
<p>Many people associate statistics with complex mathematical formulas. In reality, statistical thinking is a way of reasoning about data and uncertainty. It helps you avoid common traps, make better decisions, and distinguish signal from noise. You don't need to calculate standard deviations by hand — you need to understand what they mean and when to use them.</p>

<p>This lesson covers the statistical concepts every data analyst needs, explained practically without heavy mathematics. These concepts will change how you look at data forever. They are the difference between someone who can read numbers and someone who can interpret what the numbers mean.</p>

<p>In the African business and policy context, statistical thinking is critical. When evaluating the impact of a microfinance program in Kenya, you need to understand sampling bias. When analyzing mobile money adoption rates across Nigeria, you need to understand confidence intervals. When comparing educational outcomes between urban and rural schools, you need to understand confounding variables. Statistics gives you the tools to ask the right questions about data — and to demand honest answers.</p>

<h3>Population vs Sample</h3>
<p>A <strong>population</strong> includes every member of the group you're studying — all customers, all students, all transactions. A <strong>sample</strong> is a subset of the population.</p>
<p>It is rarely possible to collect data from an entire population (imagine surveying every customer in a country of 50 million people). Instead, we take samples and use statistical methods to draw conclusions about the population. The key is that your sample must be representative — it should reflect the diversity of the population.</p>
<p><strong>Sampling bias</strong> occurs when your sample does not represent the population. Surveying only customers who visit your website gives you a biased view of all customers — you miss those who left and never came back. Random sampling helps avoid this bias. In the real world, truly random samples are hard to achieve — convenience samples (surveying whoever is available) are common but dangerous.</p>
<p>Example: A telecom company in Tanzania wants to understand customer satisfaction. If they only survey customers who called customer service, they'll get a negative bias — happy customers don't call. They need to randomly select from all customers, including those who never contacted support.</p>

<h3>Measures of Central Tendency</h3>
<p>These describe where the "center" of your data lies — they summarize a dataset with a single typical value:</p>
<ul>
<li><strong>Mean (Average):</strong> Sum of all values divided by count. Sensitive to outliers — one extremely high value pulls the mean up. If 9 people earn KES 50,000 and one earns KES 500,000, the mean is KES 95,000 — misleadingly high.</li>
<li><strong>Median:</strong> The middle value when data is sorted. Robust against outliers. Half the values are above, half below. For the same 10 people, the median is KES 50,000 — much more representative.</li>
<li><strong>Mode:</strong> The most frequent value. Useful for categorical data (most common category) and identifying peaks in distributions. The mode of [1, 2, 2, 3, 4] is 2.</li>
</ul>
<p><strong>When to use which:</strong> Use the median for income data (where a few millionaires skew the mean). Use the mean for normally distributed data (heights, test scores). Use the mode for categorical data (most popular product, most common payment method). If you're not sure, report both the mean and median — the difference between them reveals skewness.</p>

<h3>Measures of Spread</h3>
<p>Central tendency tells you where data is; spread tells you how dispersed it is. Two datasets can have the same mean but very different spreads:</p>
<ul>
<li><strong>Range:</strong> Difference between maximum and minimum. Simple but sensitive to outliers. A single extreme value inflates the range.</li>
<li><strong>Interquartile Range (IQR):</strong> Range of the middle 50% of data (25th to 75th percentile). Robust against outliers. More informative than range for skewed data.</li>
<li><strong>Variance:</strong> Average squared deviation from the mean. Measures how spread out values are. High variance = data is widely spread; low variance = data clusters near the mean.</li>
<li><strong>Standard Deviation:</strong> Square root of variance. In the same units as the original data, making it more interpretable. A standard deviation of KES 10,000 for income means typical incomes deviate from the mean by about KES 10,000.</li>
</ul>
<p><strong>The 68-95-99.7 Rule:</strong> For normally distributed data, approximately 68% of values fall within 1 standard deviation of the mean, 95% within 2, and 99.7% within 3. This rule helps you quickly assess whether a value is unusual. A test score 2 standard deviations above the mean is in the top 2.5% — exceptionally high.</p>

<h3>Distributions: The Shape of Data</h3>
<p>The distribution of data reveals its underlying pattern. Understanding distribution shape helps you choose appropriate statistical methods:</p>
<ul>
<li><strong>Normal (Bell Curve):</strong> Symmetric, most values near the center. Heights, test scores, and many natural phenomena follow this pattern. Many statistical methods assume normality.</li>
<li><strong>Skewed Right:</strong> Tail extends to the right. Income data is typically right-skewed — most people earn moderate amounts, a few earn very high amounts. The mean is greater than the median in right-skewed data.</li>
<li><strong>Skewed Left:</strong> Tail extends to the left. Age at retirement might be left-skewed — most people retire around 60-65, a few retire early. The mean is less than the median.</li>
<li><strong>Uniform:</strong> All values are equally likely. Rolling a fair die produces a uniform distribution. No value is more common than any other.</li>
<li><strong>Bimodal:</strong> Two peaks. Heights of adults might show two peaks (male and female distributions). Bimodal distributions suggest two underlying groups.</li>
</ul>
<p>Visualizing distribution with a histogram is the quickest way to understand your data's shape. In Excel, use a histogram chart; in SQL, use frequency counts with GROUP BY.</p>

<h3>Correlation vs Causation</h3>
<p>This is the most important concept in statistics and the most commonly misunderstood:</p>
<ul>
<li><strong>Correlation:</strong> Two variables move together. When ice cream sales increase, drowning incidents also increase. When mobile phone ownership increases, GDP per capita tends to increase. These are observed relationships.</li>
<li><strong>Causation:</strong> One variable directly affects the other. Ice cream does not cause drowning — both increase because of a third factor (hot weather). Mobile phones don't cause GDP growth directly — both are driven by economic development.</li>
</ul>
<p><strong>Correlation does not imply causation.</strong> To establish causation, you need controlled experiments, not just observed correlations. In observational data, confounding variables (hidden factors) often explain apparent relationships. This is why pharmaceutical companies run randomized controlled trials — correlation between a drug and recovery could be due to healthier people choosing to take the drug.</p>

<p>The correlation coefficient (r) ranges from -1 to +1. Values near 0 indicate no linear relationship. Values near +1 or -1 indicate strong relationships. But even a high correlation coefficient does not prove causation. Ice cream sales and drowning incidents might show a correlation of 0.9, but that doesn't mean ice cream causes drowning.</p>

<h3>Statistical Significance</h3>
<p>When you observe a difference or pattern in data, it might be real or it might be due to random chance. Statistical significance helps you determine which:</p>
<ul>
<li><strong>Null Hypothesis (H0):</strong> The default assumption — there is no difference or effect. "The new marketing campaign has no effect on sales."</li>
<li><strong>Alternative Hypothesis (H1):</strong> There is a difference or effect. "The new marketing campaign increases sales."</li>
<li><strong>p-value:</strong> The probability of observing your data (or more extreme) if the null hypothesis is true. A small p-value (typically less than 0.05) suggests the observed pattern is unlikely to be due to chance alone.</li>
</ul>
<p><strong>Caution:</strong> Statistical significance does not mean practical significance. A drug that reduces blood pressure by 0.1 mmHg might be statistically significant with a large enough sample, but it is not practically meaningful. Always report effect size alongside p-values.</p>

<h3>Confidence Intervals</h3>
<p>A confidence interval gives a range of plausible values for a population parameter. A 95% confidence interval means that if you repeated the study 100 times, approximately 95 intervals would contain the true population value.</p>
<p>Confidence intervals are more informative than point estimates. Instead of saying "the average transaction is KES 1,200," say "the average transaction is between KES 1,100 and KES 1,300 with 95% confidence." This communicates both the estimate and its uncertainty. A narrow interval means high precision; a wide interval means more uncertainty.</p>

<h3>Sample Size and Margin of Error</h3>
<p>The precision of your estimates depends on sample size. Larger samples produce narrower confidence intervals and more precise estimates.</p>
<p>The margin of error decreases with the square root of sample size. To halve the margin of error, you need four times the sample size. This diminishing return means there is an optimal sample size for each analysis — large enough for precision, small enough for efficiency. For a national survey in Kenya with a population of 55 million, you need about 2,400 respondents for a 2% margin of error at 95% confidence — not millions.</p>

<h3>Common Statistical Traps</h3>
<ul>
<li><strong>Survivorship bias:</strong> Studying only successful cases. Examining only companies that succeeded gives a biased view of what works — you need to also study failures. During World War II, the military studied returning aircraft to see where they were hit and added armor to those areas. Abraham Wald pointed out they should armor the areas with NO hits — because planes hit in those areas never returned.</li>
<li><strong>Simpson's Paradox:</strong> A trend that appears in combined data reverses when data is grouped. A treatment might appear effective overall but be less effective for every subgroup. This happens when group sizes are unequal and the groups have different base rates.</li>
<li><strong>Base Rate Neglect:</strong> Ignoring how common something is. A test that is 99% accurate still produces many false positives if the condition is rare (1 in 10,000). With 100,000 tests, you'd get 990 true positives but 990 false positives — a 50% false positive rate.</li>
<li><strong>Regression to the Mean:</strong> Extreme values tend to be followed by less extreme values. If a student scores exceptionally high on one test, their next score will likely be lower — not because they studied less, but because extreme scores are partly due to luck. This is why "lightning doesn't strike twice" is statistically false — it strikes the same places repeatedly.</li>
<li><strong>Overfitting:</strong> Building a model that fits your specific data too closely, capturing noise rather than signal. The model performs well on existing data but poorly on new data. Always validate models on data they haven't seen.</li>
</ul>

<h3>Using Statistics in Excel and SQL</h3>
<p>You don't need specialized software for basic statistics — both Excel and SQL have built-in capabilities:</p>
<p><strong>Excel functions:</strong></p>
<ul>
<li>=AVERAGE(), =MEDIAN(), =MODE.SNGL() for central tendency.</li>
<li>=STDEV.S(), =VAR.S() for spread (sample versions). Use STDEV.P() for population.</li>
<li>=PERCENTILE.EXC(), =QUARTILE.EXC() for percentiles.</li>
<li>=CORREL() for correlation coefficient.</li>
<li>=NORM.DIST(), =T.DIST() for probability distributions.</li>
<li>=CONFIDENCE.T() for confidence intervals.</li>
</ul>
<p><strong>SQL window functions:</strong></p>
<ul>
<li>AVG() OVER(), STDDEV() OVER() for moving averages and standard deviations.</li>
<li>PERCENT_RANK() OVER() for percentile ranks.</li>
<li>NTILE() for dividing data into groups.</li>
</ul>

<h3>Practical Exercise: Analyze Survey Data</h3>
<p>Given a dataset of customer satisfaction surveys:</p>
<ol>
<li>Calculate mean, median, and mode satisfaction scores. Why might they differ? If mean > median, the distribution is right-skewed — a few very satisfied customers pull the mean up.</li>
<li>Segment satisfaction by customer age group. Are younger or older customers more satisfied? Use GROUP BY in SQL or PivotTable in Excel.</li>
<li>Calculate the correlation between response time and satisfaction. Is it significant? A negative correlation would mean faster responses correlate with higher satisfaction.</li>
<li>Construct a 95% confidence interval for overall satisfaction. How confident are you in the true average?</li>
<li>Identify any potential confounding variables that might explain the observed relationships. Perhaps older customers have been with the company longer and receive better service.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Statistical thinking is about reasoning with data and uncertainty — not just formulas. It is the foundation of credible analysis.</li>
<li>Use mean for symmetric data, median for skewed data, mode for categorical data. When in doubt, report both mean and median.</li>
<li>Standard deviation tells you how spread out data is — the 68-95-99.7 rule applies to normal distributions and helps identify outliers.</li>
<li>Correlation does not imply causation — confounding variables often explain observed relationships. Never claim causation from observational data without controlled experiments.</li>
<li>Statistical significance (p-value less than 0.05) means a pattern is unlikely due to chance, but does not mean it is practically important. Always consider effect size.</li>
<li>Confidence intervals communicate both estimate and uncertainty — they are more informative than point estimates alone.</li>
<li>Watch for survivorship bias, Simpson's Paradox, base rate neglect, and regression to the mean — these traps lead to wrong conclusions.</li>
<li>Basic statistics can be calculated in Excel and SQL — specialized software is not required for foundational analysis.</li>
</ul>
`;

// ─── LESSON 8: Building Your Data Analytics Portfolio ─────
const lesson8Content = `
<h2>From Learning to Doing</h2>
<p>You have learned Excel fundamentals, formulas and functions, data visualization, SQL basics and advanced techniques, data cleaning, and statistical thinking. These are powerful skills. But skills alone do not get you hired or promoted — demonstrated ability does. This final lesson bridges the gap between learning and professional practice by helping you build a portfolio that proves what you can do.</p>

<p>In Africa's rapidly growing tech ecosystem, the demand for data professionals is outpacing supply. Companies like Flutterwave, Paystack, Andela, and Safaricom are constantly hiring analysts who can turn data into decisions. But they don't hire based on certificates alone — they hire based on demonstrated ability. Your portfolio is how you demonstrate that ability.</p>

<h3>Why a Portfolio Matters</h3>
<p>In data analytics, your portfolio is your resume. Employers want to see that you can:</p>
<ul>
<li>Work with real, messy data (not just textbook examples). Real data has missing values, duplicates, and inconsistencies — show that you can handle them.</li>
<li>Ask meaningful questions and answer them with data. The best analysts don't just crunch numbers — they ask the right questions.</li>
<li>Create clear visualizations that communicate insights. A beautiful chart that tells the wrong story is worse than a simple chart that tells the right story.</li>
<li>Document your process so others can follow your logic. Documentation is what separates professional work from amateur work.</li>
<li>Deliver actionable recommendations, not just numbers. Data without recommendations is just numbers on a screen.</li>
</ul>
<p>A strong portfolio differentiates you from candidates who claim skills but cannot demonstrate them. Three well-documented projects are more impressive than a list of certifications. In interviews, you can walk through your projects and explain your thought process — this is far more convincing than reciting textbook definitions.</p>

<h3>Choosing Project Topics</h3>
<p>The best projects combine personal interest with professional relevance:</p>
<ul>
<li><strong>Local data:</strong> Analyze data from your community, school, or local business. This shows initiative and produces unique insights. A project analyzing matatu fare patterns in Nairobi or market price trends in Lagos is far more interesting than a generic Titanic dataset.</li>
<li><strong>Public datasets:</strong> Kaggle, Google Dataset Search, data.gov, and World Bank Open Data offer thousands of free datasets on topics from climate to economics. The African Development Bank and UN Economic Commission for Africa also publish excellent Africa-specific datasets.</li>
<li><strong>Business problems:</strong> If you work somewhere, analyze a real business problem. This directly demonstrates value to employers. Even analyzing your own spending habits shows analytical thinking.</li>
<li><strong>Personal data:</strong> Track and analyze your own data — spending habits, study time, fitness activities. This shows passion and self-awareness. It also gives you full control over data quality.</li>
</ul>

<h3>Portfolio Project Structure</h3>
<p>Each project should follow this structure — it is the standard format that hiring managers expect:</p>
<ol>
<li><strong>Problem Statement:</strong> What question are you answering? Why does it matter? A clear problem statement shows you can identify business needs, not just analyze data for its own sake.</li>
<li><strong>Data Source:</strong> Where did the data come from? How was it collected? What are its limitations? Acknowledging limitations shows intellectual honesty.</li>
<li><strong>Data Cleaning:</strong> What issues did you find and how did you address them? This demonstrates your data preparation skills — the 80% of analysis that matters most.</li>
<li><strong>Analysis:</strong> What methods did you use? Why did you choose them? Explain your analytical choices — this shows you understand the tools, not just how to click buttons.</li>
<li><strong>Results:</strong> What did you find? Show visualizations. Present findings clearly, with both numbers and narrative.</li>
<li><strong>Recommendations:</strong> What actions should be taken based on your findings? This is where you demonstrate business acumen — turning analysis into action.</li>
<li><strong>Documentation:</strong> Code, formulas, and steps are clearly documented so others can reproduce your work. Use comments, README files, and methodology notes.</li>
</ol>

<h3>Project 1: Business Performance Dashboard</h3>
<p>Analyze a business dataset (real or simulated) and create an executive dashboard:</p>
<ul>
<li><strong>Skills demonstrated:</strong> Data cleaning, PivotTables, charts, conditional formatting, KPI calculations.</li>
<li><strong>Dataset ideas:</strong> Sales data from Kaggle, your own business records, or simulated data using Excel's RAND() and RANDBETWEEN() functions.</li>
<li><strong>Deliverable:</strong> A one-page Excel dashboard with 4-6 visualizations and key metrics. Include total revenue, growth rate, top products, and regional breakdown.</li>
<li><strong>Documentation:</strong> A one-page methodology note explaining your data sources, cleaning steps, and metric definitions.</li>
</ul>
<p>This project shows employers that you can take raw data and produce a professional business deliverable. The dashboard format is familiar to every business professional — it is the language of business communication.</p>

<h3>Project 2: SQL Analysis of a Public Dataset</h3>
<p>Import a public dataset into a SQL database and perform analytical queries:</p>
<ul>
<li><strong>Skills demonstrated:</strong> SQL queries, JOINs, GROUP BY, window functions, data cleaning.</li>
<li><strong>Dataset ideas:</strong> World Bank development indicators, IMDb movie data, Spotify music data, or African economic data from the African Development Bank.</li>
<li><strong>Deliverable:</strong> A SQL script with 10-15 analytical queries, each with a brief explanation of what it answers. Include queries that demonstrate JOINs, aggregations, window functions, and CTEs.</li>
<li><strong>Documentation:</strong> An entity-relationship diagram showing your database schema and a README explaining your analysis approach.</li>
</ul>
<p>This project demonstrates your ability to work with databases — a critical skill for any data analyst. The queries should tell a story, not just return data. Each query should answer a specific business question.</p>

<h3>Project 3: End-to-End Analysis with Recommendations</h3>
<p>The capstone project: take a messy dataset, clean it, analyze it, and present actionable recommendations:</p>
<ul>
<li><strong>Skills demonstrated:</strong> Full analytics workflow — from raw data to business recommendations.</li>
<li><strong>Dataset ideas:</strong> A dataset with known quality issues (missing values, duplicates, inconsistencies). Find one on Kaggle tagged "dirty data" or create your own by introducing errors into a clean dataset.</li>
<li><strong>Deliverable:</strong> A comprehensive report (or slide deck) with executive summary, methodology, findings, and recommendations. This is the project that shows you can deliver business value.</li>
<li><strong>Documentation:</strong> Complete reproducibility package — data, cleaning scripts, analysis code, and final report. Someone should be able to reproduce your entire analysis from your documentation.</li>
</ul>

<h3>Presenting Your Portfolio</h3>
<p>How you present your work matters as much as the work itself. The best analysis in the world is useless if no one sees it:</p>
<ul>
<li><strong>GitHub:</strong> Host all projects on GitHub. Use clear README files, organized folder structures, and meaningful commit messages. GitHub shows your technical competence and version control skills.</li>
<li><strong>Personal website:</strong> A simple website (even a GitHub Pages site) showcasing your best projects with screenshots of dashboards and charts. Make it visually appealing — first impressions matter.</li>
<li><strong>LinkedIn:</strong> Share insights from your projects as LinkedIn posts. Describe what you learned and what you found. LinkedIn is where recruiters look — regular posts increase your visibility.</li>
<li><strong>Interview preparation:</strong> Be ready to walk through each project in detail — what you did, why, what challenges you faced, and what you would do differently. Interviewers care about your thought process, not just your results.</li>
</ul>

<h3>Continuous Learning Path</h3>
<p>Data analytics is a field that evolves constantly. After mastering Excel and SQL, consider these next steps:</p>
<ul>
<li><strong>Python/R:</strong> For more advanced analysis, machine learning, and automation. Python's pandas library is the natural next step after Excel.</li>
<li><strong>Tableau/Power BI:</strong> For interactive dashboards and business intelligence. These tools create visualizations that can be shared and explored by non-technical users.</li>
<li><strong>Google Analytics:</strong> For digital marketing analytics. Essential for anyone working in e-commerce or digital marketing.</li>
<li><strong>Database administration:</strong> For managing and optimizing databases. Understanding how databases work under the hood makes you a more effective analyst.</li>
<li><strong>Machine learning basics:</strong> For predictive analytics and pattern recognition. Start with simple regression and classification before moving to deep learning.</li>
</ul>
<p>Join online communities like Kaggle, Towards Data Science, and African data science Slack groups. Attend meetups and conferences — events like PyData Nairobi, Data Science Nigeria, and AI Expo Africa are excellent for networking and learning. The African data ecosystem is growing rapidly, and being connected to the community accelerates your career.</p>

<h3>Professional Practices</h3>
<p>Adopt these habits to work like a professional analyst:</p>
<ul>
<li><strong>Always backup data:</strong> Before cleaning or modifying data, keep an original copy. Name it with a date stamp (sales_data_2025-06-01_original.csv). If something goes wrong, you can always start over.</li>
<li><strong>Name everything clearly:</strong> Use descriptive file names, column names, and sheet names. "Q1_2025_Sales_Analysis_v2.xlsx" is better than "final_FINAL.xlsx."</li>
<li><strong>Version control:</strong> Save incremental versions of your work (v1, v2, final) so you can go back if needed. For code-based work, use Git.</li>
<li><strong>Peer review:</strong> Have someone else review your work. Fresh eyes catch errors you've become blind to. This is why code reviews are standard practice in software development.</li>
<li><strong>Ethics first:</strong> Never misrepresent data, cherry-pick results to support a predetermined conclusion, or present misleading visualizations. Your credibility is your most valuable asset.</li>
<li><strong>Communicate uncertainty:</strong> Always indicate your confidence level. "Revenue grew 15% (±3% margin of error)" is more honest than "Revenue grew 15%."</li>
</ul>

<h3>Case Study: From Portfolio to Job</h3>
<p>Consider the journey of a hypothetical candidate from Nairobi:</p>
<ol>
<li>Completed this course and built three portfolio projects: an M-Pesa transaction dashboard, a SQL analysis of World Bank Africa data, and an end-to-end analysis of Kenyan agricultural exports.</li>
<li>Posted project summaries on LinkedIn with screenshots of dashboards and key findings. The agricultural analysis post went viral in the Kenya data community.</li>
<li>A data lead at a fintech startup saw the posts and reached out about a Data Analyst role.</li>
<li>In the interview, the candidate walked through the M-Pesa dashboard project, explaining each chart, the data cleaning challenges, and the business recommendations.</li>
<li>The interviewer was impressed by the documentation, the clear thought process, and the practical recommendations.</li>
<li>The candidate was hired at KES 120,000/month — a strong starting salary with rapid advancement potential. Within a year, they were promoted to Senior Data Analyst.</li>
</ol>
<p>This is not fantasy — it is a realistic outcome for someone who applies their skills and demonstrates them publicly. The portfolio did the talking; the candidate just had to be ready to back it up.</p>

<h3>Your 30-Day Action Plan</h3>
<ol>
<li><strong>Days 1-7:</strong> Complete Project 1 (Business Dashboard). Focus on cleaning, visualization, and documentation. Use a dataset you care about — personal investment makes better work.</li>
<li><strong>Days 8-14:</strong> Complete Project 2 (SQL Analysis). Focus on writing clear, efficient queries. Include at least one window function and one CTE to demonstrate advanced skills.</li>
<li><strong>Days 15-21:</strong> Complete Project 3 (End-to-End Analysis). Focus on telling a story with data. Your report should be understandable to a non-technical manager.</li>
<li><strong>Days 22-25:</strong> Create a GitHub repository and personal website to showcase your work. Use a clean, professional design. Include screenshots, code, and documentation.</li>
<li><strong>Days 26-28:</strong> Update your LinkedIn profile with skills, projects, and project summaries. Add "Data Analytics" to your headline and skills section.</li>
<li><strong>Days 29-30:</strong> Share your projects on LinkedIn and start applying for opportunities. Don't wait until your portfolio is "perfect" — done is better than perfect.</li>
</ol>
<p>This plan is aggressive but achievable. The key is momentum — start with Project 1 today, not next week. Every day you delay is a day someone else is building their portfolio.</p>

<h3>Key Takeaways</h3>
<ul>
<li>A portfolio demonstrates your ability to work with data — it is more valuable than certifications alone. Employers hire based on demonstrated ability, not claimed skills.</li>
<li>Choose projects that combine personal interest with professional relevance. Passion projects produce better work than forced assignments.</li>
<li>Each project should follow a clear structure: problem, data, cleaning, analysis, results, recommendations. This structure shows professional discipline.</li>
<li>Three well-documented projects are more impressive than a long list of claimed skills. Depth beats breadth in a portfolio.</li>
<li>Present your work on GitHub, a personal website, and LinkedIn. If no one sees your work, it doesn't exist.</li>
<li>Data analytics is a continuously evolving field — commit to ongoing learning. The tools change, but the fundamental thinking skills you've learned remain relevant.</li>
<li>Professional practices (backup, naming, version control, ethics) distinguish amateur from professional work. Adopt these habits now.</li>
<li>Your 30-day action plan turns learning into a career launchpad. Start today — the best time to plant a tree was 20 years ago; the second best time is now.</li>
<li>Network with other data professionals in your city. Join data meetups in Nairobi, Lagos, or wherever you are. The community will support your growth and open doors you didn't know existed.</li>
</ul>
`;

// ─── MAIN UPDATE SCRIPT ─────────────────────────────────────────
const lessons = [
  { title: 'Introduction to Data Analytics & Excel Basics', order: 1, content: lesson1Content },
  { title: 'Formulas, Functions & Logical Operations', order: 2, content: lesson2Content },
  { title: 'Data Visualization & Charting', order: 3, content: lesson3Content },
  { title: 'Introduction to SQL & Database Fundamentals', order: 4, content: lesson4Content },
  { title: 'Advanced SQL for Data Analysis', order: 5, content: lesson5Content },
  { title: 'Data Cleaning & Preparation', order: 6, content: lesson6Content },
  { title: 'Statistical Thinking for Data Analysis', order: 7, content: lesson7Content },
  { title: 'Building Your Data Analytics Portfolio', order: 8, content: lesson8Content },
];

function countWords(html: string): number {
  return html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().split(/\s+/).length;
}

async function main() {
  console.log('Expanding Course 5 lessons to 2000-3000 words each...\n');

  const course = await prisma.course.findUnique({ where: { slug: 'data-analytics' } });
  if (!course) {
    console.error('Course with slug "data-analytics" not found!');
    await prisma.$disconnect();
    return;
  }

  console.log(`Found course: ${course.title} (${course.id})\n`);

  for (const lesson of lessons) {
    const existingLesson = await prisma.lesson.findFirst({
      where: { courseId: course.id, order: lesson.order },
    });

    if (!existingLesson) {
      console.error(`Lesson ${lesson.order} ("${lesson.title}") not found — skipping.`);
      continue;
    }

    const wordCount = countWords(lesson.content);
    console.log(`Lesson ${lesson.order}: "${lesson.title}"`);
    console.log(`  New word count: ${wordCount} words`);

    if (wordCount < 2000) {
      console.log(`  WARNING: Below 2000 words!`);
    } else if (wordCount > 3000) {
      console.log(`  WARNING: Above 3000 words!`);
    } else {
      console.log(`  OK — within target range.`);
    }

    await prisma.lesson.update({
      where: { id: existingLesson.id },
      data: { content: lesson.content },
    });

    console.log(`  Updated successfully.\n`);
  }

  // Final verification
  console.log('\n=== FINAL VERIFICATION ===\n');
  const courseAfter = await prisma.course.findUnique({
    where: { slug: 'data-analytics' },
    include: { lessons: { orderBy: { order: 'asc' } } },
  });

  if (courseAfter) {
    let totalWords = 0;
    for (const lesson of courseAfter.lessons) {
      const wc = countWords(lesson.content);
      totalWords += wc;
      const status = wc >= 2000 && wc <= 3000 ? 'OK' : (wc < 2000 ? 'LOW' : 'HIGH');
      console.log(`Lesson ${lesson.order}: ${wc} words [${status}] — ${lesson.title}`);
    }
    console.log(`\nTotal words across all lessons: ${totalWords}`);
    console.log(`Average words per lesson: ${Math.round(totalWords / courseAfter.lessons.length)}`);
  }

  await prisma.$disconnect();
  console.log('\nDone!');
}

main().catch(console.error);
