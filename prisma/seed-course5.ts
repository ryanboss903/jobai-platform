import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const COURSE5_LESSONS = [
  // ─── LESSON 1 ────────────────────────────────────────────────
  {
    title: 'Introduction to Data Analytics & Excel Basics',
    order: 1,
    durationMinutes: 90,
    content: `
<h2>Why Data Analytics Matters</h2>
<p>We live in a world overflowing with information. Every transaction, every click, every sensor reading generates data. Organizations that can extract meaningful insights from this data gain a massive competitive advantage — they make better decisions, serve customers more effectively, and operate more efficiently. This is the essence of data analytics: turning raw data into actionable knowledge.</p>

<p>Data analytics is not just for scientists or engineers. Marketers use it to understand customer behavior. Farmers use it to optimize crop yields. Shop owners use it to manage inventory. Healthcare workers use it to track disease patterns. Regardless of your field, the ability to work with data is becoming as fundamental as reading and writing.</p>

<h3>The Four Types of Data Analytics</h3>
<p>Understanding the landscape of data analytics helps you know what questions you can answer:</p>
<ul>
<li><strong>Descriptive Analytics:</strong> What happened? This is the most common type — sales reports, website traffic summaries, inventory counts. It transforms raw data into summaries that describe the current or past state.</li>
<li><strong>Diagnostic Analytics:</strong> Why did it happen? This goes deeper to identify causes and correlations. Why did sales drop in March? Which marketing channel brought the most conversions?</li>
<li><strong>Predictive Analytics:</strong> What is likely to happen? Using historical patterns to forecast future outcomes. Predicting customer churn, forecasting demand, or estimating project timelines.</li>
<li><strong>Prescriptive Analytics:</strong> What should we do? The most advanced type — recommending specific actions based on predictions. Optimizing pricing, suggesting next-best-actions, or automating decisions.</li>
</ul>

<h3>Why Excel is Still the World's Most Popular Analytics Tool</h3>
<p>Despite the rise of Python, R, and specialized analytics platforms, Microsoft Excel remains the most widely used data analysis tool on the planet. There are good reasons for this:</p>
<ul>
<li><strong>Ubiquity:</strong> Excel is installed on over a billion computers worldwide. Almost every organization uses it.</li>
<li><strong>Accessibility:</strong> No programming knowledge required. If you can type, you can analyze data in Excel.</li>
<li><strong>Visual Interface:</strong> You can see your data, manipulate it directly, and create charts without writing code.</li>
<li><strong>Integration:</strong> Excel connects to almost everything — databases, web services, other applications.</li>
<li><strong>Power:</strong> Modern Excel includes Power Query, Power Pivot, and over 450 built-in functions that rival dedicated analytics tools.</li>
</ul>
<p>Learning Excel for analytics is not a stepping stone to "real" programming — it is a professional skill that millions of employers value right now.</p>

<h3>Navigating the Excel Interface</h3>
<p>Before diving into data work, let's orient yourself in Excel's interface:</p>
<p><strong>The Ribbon:</strong> The horizontal toolbar at the top contains all Excel commands, organized into tabs (Home, Insert, Data, Formulas, Review, View). The Data tab is where most analytics work happens.</p>
<p><strong>The Formula Bar:</strong> Located above the grid, this shows the contents of the selected cell. When you click on a cell containing a formula, the formula appears here while the cell shows the result.</p>
<p><strong>Cells, Rows, and Columns:</strong> Data lives in cells, identified by column letter and row number (A1, B2, C3). Columns run vertically (A, B, C...), rows run horizontally (1, 2, 3...).</p>
<p><strong>Sheets:</strong> Each workbook can contain multiple worksheets, like pages in a notebook. You can organize different datasets or analyses on separate sheets.</p>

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
</ul>

<h3>Entering and Formatting Data</h3>
<p>Data quality starts at entry. Here are principles for clean data input:</p>
<p><strong>One datum per cell:</strong> Each cell should contain one piece of information. Do not put "John Smith, Marketing, Nairobi" in one cell — split it across three columns (Name, Department, City).</p>

<p><strong>No formatting in data cells:</strong> Do not type "KES 50,000" — type 50000 and format the cell as currency. Do not type "Jan 15, 2025" — type 2025-01-15 or use Excel's date format. Raw data should be unformatted numbers, text, or dates.</p>

<p><strong>Consistent naming:</strong> If your department is "Marketing," do not also use "Mktg," "MKT," or "marketing" elsewhere. Consistency enables accurate analysis.</p>

<p><strong>No blank rows or columns:</strong> Gaps in your data create problems for sorting, filtering, and formulas. Keep your data as a continuous block.</p>

<h3>Your First Analysis: Summarizing Data</h3>
<p>Let's walk through a basic analysis scenario. Imagine you have a spreadsheet tracking sales for a small business:</p>
<ul>
<li>Column A: Date</li>
<li>Column B: Product</li>
<li>Column C: Quantity</li>
<li>Column D: Unit Price</li>
<li>Column E: Total (=C*D)</li>
</ul>

<p>To summarize this data, you need aggregation functions — formulas that combine many values into a single result:</p>
<ul>
<li><strong>=SUM(E:E):</strong> Total revenue from all sales.</li>
<li><strong>=AVERAGE(E:E):</strong> Average sale amount.</li>
<li><strong>=COUNT(C:C):</strong> Number of transactions.</li>
<li><strong>=MAX(E:E):</strong> Largest single sale.</li>
<li><strong>=MIN(E:E):</strong> Smallest single sale.</li>
<li><strong>=SUMIF(B:B,"Widget",E:E):</strong> Total revenue from Widget sales only.</li>
</ul>

<p>These functions are the building blocks of data analysis. Master them, and you can answer most basic business questions.</p>

<h3>Data Types and Why They Matter</h3>
<p>Excel treats different types of data differently, and this affects what you can do with it:</p>
<ul>
<li><strong>Numbers:</strong> Can be summed, averaged, and used in calculations. Stored as numerical values even if formatted as text.</li>
<li><strong>Text (Strings):</strong> Names, descriptions, categories. Can be concatenated, searched, and filtered, but not mathematically aggregated.</li>
<li><strong>Dates:</strong> Stored as serial numbers internally (January 1, 1900 = 1). This allows date arithmetic — you can subtract dates to find the number of days between them.</li>
<li><strong>Booleans:</strong> TRUE or FALSE values, often the result of logical comparisons.</li>
</ul>
<p>A common mistake is entering numbers as text. If you type "50000" but Excel treats it as text (often indicated by left alignment and a small green triangle), calculations like SUM will ignore it. Always verify your data types.</p>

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
<p>In seconds, you can answer questions like "Which product generated the most revenue in March?" without writing a single formula.</p>

<h3>Data Cleaning Fundamentals</h3>
<p>Real-world data is messy. Before analysis, you must clean it. Common issues include:</p>
<ul>
<li><strong>Duplicate rows:</strong> The same transaction recorded twice. Use Data > Remove Duplicates.</li>
<li><strong>Missing values:</strong> Empty cells that should contain data. Decide whether to fill with averages, zeros, or leave blank.</li>
<li><strong>Inconsistent formatting:</strong> Dates in different formats, mixed capitalization, extra spaces. Use Find & Replace and TRIM() function.</li>
<li><strong>Invalid entries:</strong> Negative quantities, future dates, impossible values. Filter and review outliers.</li>
</ul>
<p>A useful rule of thumb: spend 60-80% of your analysis time on data cleaning. The quality of your insights depends entirely on the quality of your data.</p>

<h3>Practical Exercise: Sales Dashboard</h3>
<p>Using the sales data example from earlier, create a one-page dashboard that shows:</p>
<ol>
<li>Total revenue by product (use a PivotTable with Product in Rows, Sum of Total in Values).</li>
<li>Monthly revenue trend (use a PivotTable with Date in Rows grouped by Month, Sum of Total in Values).</li>
<li>A chart visualizing the monthly trend (insert a line chart from the PivotTable).</li>
<li>A summary card showing total revenue, total transactions, and average sale value using SUM, COUNT, and AVERAGE functions.</li>
</ol>
<p>This exercise combines data entry, formula usage, PivotTables, and visualization — the core skills of Excel-based analytics.</p>

<h3>Common Pitfalls to Avoid</h3>
<ul>
<li><strong>Hardcoding values in formulas:</strong> Instead of =5000*12, reference a cell containing 5000. This makes your analysis flexible and auditable.</li>
<li><strong>Merging cells:</strong> Merged cells break sorting, filtering, and PivotTables. Use "Center Across Selection" instead if you need centered headings.</li>
<li><strong>Using color as the only indicator:</strong> Not everyone sees color the same way, and printing in black-and-white loses color information. Use labels and patterns alongside color.</li>
<li><strong>Not saving frequently:</strong> Excel can crash with large datasets. Save often, and enable auto-save.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Data analytics transforms raw data into actionable insights — it is a skill valuable across every industry.</li>
<li>Excel remains the world's most popular analytics tool due to its accessibility, power, and ubiquity.</li>
<li>Clean data entry is the foundation of reliable analysis — one datum per cell, no formatting in data cells, consistent naming.</li>
<li>Aggregation functions (SUM, AVERAGE, COUNT, MAX, MIN, SUMIF) are the building blocks of analysis.</li>
<li>Pivot tables are Excel's most powerful feature for summarizing and cross-tabulating data without formulas.</li>
<li>Data cleaning takes 60-80% of analysis time — invest in it to ensure reliable results.</li>
<li>Master keyboard shortcuts to work faster and more efficiently.</li>
</ul>
`,
  },
  // ─── LESSON 2 ────────────────────────────────────────────────
  {
    title: 'Formulas, Functions & Logical Operations',
    order: 2,
    durationMinutes: 90,
    content: `
<h2>Mastering Excel Formulas</h2>
<p>Formulas are the engine of Excel analysis. A formula is any expression that begins with an equals sign (=). When you type =A1+B1, Excel calculates the result and displays it in the cell. But formulas can become extraordinarily powerful — combining multiple functions, referencing other sheets, and making logical decisions.</p>

<p>Understanding formula syntax is essential. Excel formulas follow a consistent pattern: =FUNCTION_NAME(argument1, argument2, ...). Arguments can be values, cell references, other functions, or text strings (in quotes). Mastering this pattern unlocks hundreds of built-in functions.</p>

<h3>Cell References: Relative, Absolute, and Mixed</h3>
<p>The type of cell reference you use determines how formulas behave when copied:</p>
<ul>
<li><strong>Relative (A1):</strong> Changes when copied. If =A1+B1 is copied one cell down, it becomes =A2+B2. This is the default and most common type.</li>
<li><strong>Absolute ($A$1):</strong> Stays fixed when copied. The $ signs lock the row and column. Essential when referencing a fixed value like tax rate or exchange rate.</li>
<li><strong>Mixed ($A1 or A$1):</strong> Locks either the row or column. Useful in two-dimensional lookups.</li>
</ul>
<p>Example: If you have a tax rate of 16% in cell H1 and want to calculate tax for each sale in column E, you would write =E2*$H$1. When copied down, E2 changes to E3, E4, etc., but $H$1 always points to the tax rate.</p>

<h3>Essential Text Functions</h3>
<p>Data often arrives as text that needs parsing, cleaning, or restructuring:</p>
<ul>
<li><strong>=TRIM(text):</strong> Removes extra spaces. Essential for cleaning data imported from other systems. "  Hello   World  " becomes "Hello World".</li>
<li><strong>=LEFT(text, num) / RIGHT(text, num):</strong> Extract characters from the start or end. =LEFT("Nairobi", 3) returns "Nai".</li>
<li><strong>=MID(text, start, num):</strong> Extract from the middle. =MID("ABC-123-XYZ", 5, 3) returns "123".</li>
<li><strong>=LEN(text):</strong> Counts characters. Useful for validating data length.</li>
<li><strong>=UPPER(text) / LOWER(text) / PROPER(text):</strong> Change case. PROPER capitalizes first letter of each word.</li>
<li><strong>=CONCATENATE(text1, text2) or & operator:</strong> Join text. ="Hello" & " " & "World" returns "Hello World".</li>
<li><strong>=FIND(find_text, within_text) / SEARCH(...):</strong> Locate text within a string. FIND is case-sensitive; SEARCH is not.</li>
<li><strong>=SUBSTITUTE(text, old, new):</strong> Replace text. =SUBSTITUTE("2024-01-15", "-", "/") returns "2024/01/15".</li>
</ul>

<h3>Working with Dates</h3>
<p>Dates in Excel are actually numbers — January 1, 1900 is serial number 1, January 2, 1900 is 2, and so on. This means you can perform arithmetic on dates:</p>
<ul>
<li><strong>=TODAY():</strong> Returns today's date. Updates automatically.</li>
<li><strong>=NOW():</strong> Returns current date and time.</li>
<li><strong>=DATE(year, month, day):</strong> Creates a date from components. =DATE(2025, 6, 15) returns June 15, 2025.</li>
<li><strong>=YEAR(date) / MONTH(date) / DAY(date):</strong> Extract date components.</li>
<li><strong>=DATEDIF(start, end, "unit"):</strong> Calculate difference. Unit can be "Y" (years), "M" (months), or "D" (days).</li>
<li><strong>=EOMONTH(start_date, months):</strong> Returns the last day of a month. Useful for month-end reporting.</li>
</ul>
<p>Example: To calculate age in years from a birth date in cell A1: =DATEDIF(A1, TODAY(), "Y").</p>

<h3>Logical Functions for Decision-Making</h3>
<p>Logical functions let your formulas make decisions — they return different values based on conditions:</p>
<ul>
<li><strong>=IF(condition, value_if_true, value_if_false):</strong> The fundamental decision-maker. =IF(A1>=50, "Pass", "Fail") returns "Pass" if A1 is 50 or above.</li>
<li><strong>=AND(condition1, condition2, ...):</strong> Returns TRUE only if ALL conditions are TRUE. =AND(A1>0, A1<100) checks if A1 is between 0 and 100.</li>
<li><strong>=OR(condition1, condition2, ...):</strong> Returns TRUE if ANY condition is TRUE. =OR(A1="Sales", A1="Marketing") checks if A1 is either.</li>
<li><strong>=NOT(condition):</strong> Reverses the result. =NOT(A1="") checks if A1 is NOT empty.</li>
<li><strong>=IFERROR(value, value_if_error):</strong> Catches errors gracefully. =IFERROR(A1/B1, 0) returns 0 instead of #DIV/0! when B1 is zero.</li>
</ul>

<h3>Nesting IF Statements</h3>
<p>When you need multiple conditions, you can nest IF functions — putting one IF inside another:</p>
<p>=IF(A1>=80, "Distinction", IF(A1>=60, "Merit", IF(A1>=50, "Pass", "Fail")))</p>
<p>This formula checks grades in order: 80+ gets "Distinction," 60-79 gets "Merit," 50-59 gets "Fail" gets "Fail." Each IF handles one tier.</p>

<p><strong>Caution:</strong> Nested IFs become hard to read beyond 3 levels. For complex logic, consider using SWITCH (Excel 2019+) or IFS function:</p>
<p>=IFS(A1>=80, "Distinction", A1>=60, "Merit", A1>=50, "Pass", TRUE, "Fail")</p>

<h3>VLOOKUP and HLOOKUP</h3>
<p>Lookup functions search for a value in one table and return a corresponding value from another column:</p>
<ul>
<li><strong>=VLOOKUP(lookup_value, table, col_index, [range_lookup]):</strong> Searches the first column of a table and returns a value from the specified column. Example: =VLOOKUP("Widget", A1:D100, 3, FALSE) finds "Widget" in column A and returns the value from column C.</li>
<li><strong>=HLOOKUP(...):</strong> Same concept but searches horizontally across rows instead of down columns.</li>
</ul>
<p>The fourth argument is critical: FALSE means exact match (what you almost always want), TRUE means approximate match (only for sorted data).</p>

<h3>XLOOKUP: The Modern Replacement</h3>
<p>Excel 365/2021 introduced XLOOKUP, which addresses VLOOKUP's limitations:</p>
<ul>
<li>Can search in any direction (left, right, up, down).</li>
<li>Returns the first match by default (no need for exact match argument).</li>
<li>Returns a default value if not found.</li>
</ul>
<p>=XLOOKUP("Widget", A:A, C:C, "Not found") searches column A for "Widget" and returns the corresponding value from column C.</p>

<h3>COUNTIF and SUMIF: Conditional Aggregation</h3>
<p>These functions combine counting or summing with conditions:</p>
<ul>
<li><strong>=COUNTIF(range, criteria):</strong> Counts cells meeting a condition. =COUNTIF(B:B, "Sales") counts how many cells in column B contain "Sales".</li>
<li><strong>=SUMIF(criteria_range, criteria, sum_range):</strong> Sums values where criteria are met. =SUMIF(B:B, "Sales", D:D) sums column D where column B is "Sales".</li>
<li><strong>=COUNTIFS(...) / =SUMIFS(...):</strong> Multiple conditions. =SUMIFS(D:D, B:B, "Sales", C:C, ">1000") sums column D where B is "Sales" AND C is greater than 1000.</li>
</ul>

<h3>AVERAGEIF and Conditional Formatting</h3>
<p>Conditional logic extends beyond formulas into visual analysis:</p>
<ul>
<li><strong>=AVERAGEIF(range, criteria, avg_range):</strong> Averages values meeting a condition. =AVERAGEIF(B:B, "Marketing", E:E) averages column E for Marketing rows.</li>
<li><strong>Conditional Formatting:</strong> Highlight cells based on rules. Select your data, go to Home > Conditional Formatting, and set rules like "greater than 1000 = green" or "less than 0 = red." This creates visual dashboards without formulas.</li>
</ul>

<h3>Array Formulas for Complex Analysis</h3>
<p>Array formulas perform calculations on multiple values simultaneously. In Excel 365, the dynamic array engine makes this easier:</p>
<ul>
<li><strong>=FILTER(array, condition):</strong> Returns rows meeting criteria. =FILTER(A1:D100, B1:B100="Sales") returns all Sales rows.</li>
<li><strong>=SORT(array, column, order):</strong> Sorts data. =SORT(A1:D100, 4, -1) sorts by column 4 descending.</li>
<li><strong>=UNIQUE(array):</strong> Returns distinct values. =UNIQUE(B1:B100) lists all unique department names.</li>
<li><strong>=SEQUENCE(rows, columns):</strong> Generates number sequences. =SEQUENCE(10) creates 1-10 vertically.</li>
</ul>
<p>These functions are powerful but only available in Excel 365/2021. For older versions, you need Ctrl+Shift+Enter to enter array formulas.</p>

<h3>Debugging Formulas</h3>
<p>When formulas don't work as expected, use these debugging techniques:</p>
<ul>
<li><strong>F2:</strong> Edit the cell and see which cells are referenced (highlighted in color).</li>
<li><strong>Evaluate Formula:</strong> Formulas tab > Evaluate Formula to step through calculation.</li>
<li><strong>Trace Precedents/Dependents:</strong> Formulas tab > Trace Precedents shows which cells feed into a formula.</li>
<li><strong>Error checking:</strong> Green triangles indicate potential errors. Click the warning icon for options.</li>
<li><strong>Formulas tab > Show Formulas:</strong> Displays all formulas instead of results for auditing.</li>
</ul>

<h3>Real-World Example: Employee Bonus Calculator</h3>
<p>Combine multiple functions to calculate employee bonuses:</p>
<ol>
<li>Use VLOOKUP to pull employee salary from a lookup table.</li>
<li>Use IF to determine bonus percentage based on performance rating.</li>
<li>Use AND to check multiple conditions (tenure >= 2 years AND rating >= "B").</li>
<li>Use TEXT to format the result as currency.</li>
</ol>
<p>Formula: =VLOOKUP(A2, EmployeeTable, 3, FALSE) * IF(AND(VLOOKUP(A2, EmployeeTable, 4, FALSE)>=2, VLOOKUP(A2, EmployeeTable, 5, FALSE)>="B"), 0.15, 0.08)</p>
<p>This demonstrates how real-world analytics often requires combining 3-4 functions in a single formula.</p>

<h3>Key Takeaways</h3>
<ul>
<li>Formulas begin with = and can combine multiple functions for complex calculations.</li>
<li>Use absolute references ($A$1) when copying formulas that reference fixed values.</li>
<li>Text functions (TRIM, LEFT, RIGHT, MID, CONCATENATE) clean and parse imported data.</li>
<li>Dates are stored as numbers — you can perform arithmetic on them.</li>
<li>IF, AND, OR, NOT enable conditional logic in formulas.</li>
<li>VLOOKUP/XLOOKUP retrieve related data from lookup tables.</li>
<li>COUNTIF/SUMIF perform conditional aggregation — counting or summing based on criteria.</li>
<li>Excel 365's dynamic array functions (FILTER, SORT, UNIQUE) simplify complex operations.</li>
<li>Always use IFERROR to handle potential errors gracefully.</li>
</ul>
`,
  },
  // ─── LESSON 3 ────────────────────────────────────────────────
  {
    title: 'Data Visualization & Charting',
    order: 3,
    durationMinutes: 90,
    content: `
<h2>The Art and Science of Data Visualization</h2>
<p>Data visualization is the bridge between raw numbers and human understanding. Our brains process visual information 60,000 times faster than text. A well-designed chart can reveal patterns, trends, and outliers that would take pages of tables to describe. Conversely, a poorly designed chart can mislead, confuse, or hide important insights.</p>

<p>Data visualization is both an art and a science. The science involves choosing the right chart type and ensuring accuracy. The art involves design choices — colors, labels, layout — that make the visualization clear and compelling. Mastering both is essential for effective data analytics.</p>

<h3>Choosing the Right Chart Type</h3>
<p>The most common mistake in data visualization is choosing the wrong chart type. Here is a decision framework:</p>
<ul>
<li><strong>Comparison:</strong> How do values relate to each other? Use a <strong>Bar Chart</strong> (horizontal bars for category names, vertical for time-based comparison). Use a <strong>Column Chart</strong> for vertical comparison.</li>
<li><strong>Trend over time:</strong> How do values change over time? Use a <strong>Line Chart</strong> — the gold standard for time-series data. Each data point connects to the next, showing direction and rate of change.</li>
<li><strong>Part of whole:</strong> How does a category contribute to the total? Use a <strong>Pie Chart</strong> (for 2-5 categories) or a <strong>Treemap</strong> (for many categories). Avoid pie charts with more than 5-6 slices — they become unreadable.</li>
<li><strong>Distribution:</strong> How are values spread? Use a <strong>Histogram</strong> (grouped bars showing frequency) or a <strong>Box Plot</strong> (showing median, quartiles, and outliers).</li>
<li><strong>Relationship:</strong> How do two variables relate? Use a <strong>Scatter Plot</strong> (points showing correlation) or a <strong>Bubble Chart</strong> (adding a third variable as bubble size).</li>
<li><strong>Geographic:</strong> How do values vary by location? Use a <strong>Map Chart</strong> or <strong>Heat Map</strong> overlaid on a geographic region.</li>
</ul>

<h3>Creating Charts in Excel</h3>
<p>Excel makes chart creation straightforward:</p>
<ol>
<li>Select the data range (including headers).</li>
<li>Go to Insert tab > Charts group.</li>
<li>Choose the chart type.</li>
<li>Excel creates the chart — you can move, resize, and customize it.</li>
</ol>
<p><strong>Pro tip:</strong> Always include headers in your selection. Excel uses them for axis labels and legends automatically.</p>

<h3>Chart Customization Essentials</h3>
<p>Default Excel charts are functional but rarely presentation-ready. Customize these elements:</p>
<ul>
<li><strong>Chart Title:</strong> Should describe what the chart shows, not just repeat the data source. "Monthly Revenue Growth Q1 2025" is better than "Revenue Data."</li>
<li><strong>Axis Labels:</strong> Always label both axes. Include units (e.g., "Revenue (KES)" not just "Revenue").</li>
<li><strong>Legend:</strong> Position it where it does not overlap data. If there is only one data series, you may not need a legend.</li>
<li><strong>Gridlines:</strong> Light horizontal gridlines help readers estimate values. Remove vertical gridlines for line charts.</li>
<li><strong>Data Labels:</strong> Show values directly on bars or points when precision matters. But do not over-label — it creates clutter.</li>
<li><strong>Colors:</strong> Use a consistent color palette. Use color to highlight key data, not to decorate.</li>
</ul>

<h3>Combo Charts for Dual Axes</h3>
<p>When comparing data with different scales (e.g., revenue in millions and growth rate as a percentage), use a combo chart:</p>
<ol>
<li>Create a chart with both data series.</li>
<li>Right-click one series > Change Series Chart Type.</li>
<li>Change one series to a secondary axis.</li>
</ol>
<p>This creates a chart with two Y-axes — one for each scale. Use sparingly, as dual axes can be confusing if not clearly labeled.</p>

<h3>Sparklines: Charts in a Cell</h3>
<p>Sparklines are tiny charts that fit inside a single cell, providing at-a-glance trends alongside your data:</p>
<ol>
<li>Select a cell where you want the sparkline.</li>
<li>Go to Insert > Sparklines group > choose Line, Column, or Win/Loss.</li>
<li>Select the data range for the sparkline.</li>
</ol>
<p>Sparklines work beautifully in dashboards — you can see trends for hundreds of items without creating hundreds of charts.</p>

<h3>Conditional Formatting as Visualization</h3>
<p>Conditional formatting creates visual patterns directly in your data grid:</p>
<ul>
<li><strong>Data Bars:</strong> Horizontal bars inside cells, proportional to the value. Great for comparing magnitudes within a column.</li>
<li><strong>Color Scales:</strong> Gradient colors (e.g., red-yellow-green) showing low-to-high values. Creates a heat map effect.</li>
<li><strong>Icon Sets:</strong> Traffic lights, arrows, or stars indicating performance levels.</li>
<li><strong>Highlight Cells Rules:</strong> Color entire cells based on conditions (greater than, between, text contains).</li>
</ul>
<p>Conditional formatting turns a wall of numbers into a visual dashboard without creating separate charts.</p>

<h3>Dashboard Design Principles</h3>
<p>A dashboard is a single-screen view of key metrics. Effective dashboards follow these principles:</p>
<ul>
<li><strong>One screen:</strong> Everything should be visible without scrolling. If you need to scroll, you need multiple dashboards.</li>
<li><strong>Most important first:</strong> Place key metrics at the top-left (where eyes naturally go first in left-to-right reading cultures).</li>
<li><strong>Consistent scale:</strong> Use the same axis scales for comparable charts. Different scales mislead comparisons.</li>
<li><strong>Minimal decoration:</strong> Remove chartjunk — 3D effects, unnecessary borders, decorative elements. Every pixel should convey information.</li>
<li><strong>Interactive filters:</strong> Use slicers (Insert > Slicer) to let users filter the entire dashboard by category, date, or region.</li>
</ul>

<h3>Common Visualization Mistakes</h3>
<ul>
<li><strong>Truncated axes:</strong> Starting a Y-axis at a value other than zero exaggerates differences. A bar chart showing 98 vs 100 looks dramatic with a truncated axis but shows a 2% difference.</li>
<li><strong>3D effects:</strong> 3D charts distort proportions and make values hard to compare. Always use 2D charts.</li>
<li><strong>Rainbow colors:</strong> Using many colors creates visual noise. Use 2-3 colors with meaning (e.g., red for problems, green for good).</li>
<li><strong>Missing context:</strong> A chart without a title, axis labels, or source attribution is meaningless.</li>
<li><strong>Too much data:</strong> A chart with 50 lines is just as useless as a table with 50 columns. Focus on the most important data.</li>
</ul>

<h3>Storytelling with Data</h3>
<p>The best visualizations tell a story. Follow this structure:</p>
<ol>
<li><strong>Hook:</strong> Start with the surprising insight or key finding.</li>
<li><strong>Context:</strong> Provide the background needed to understand the data.</li>
<li><strong>Evidence:</strong> Show the chart or visualization that supports your point.</li>
<li><strong>Implication:</strong> Explain what this means for the audience.</li>
<li><strong>Action:</strong> Recommend what should be done based on the insight.</li>
</ol>
<p>This narrative structure transforms data from numbers on a screen into a compelling case for action.</p>

<h3>Practical Exercise: Build a Mini Dashboard</h3>
<p>Create a dashboard for a small business with these components:</p>
<ol>
<li>A bar chart showing revenue by product category.</li>
<li>A line chart showing monthly revenue trend.</li>
<li>A pie chart showing expense breakdown.</li>
<li>A KPI card (use a text box with a formula) showing total profit.</li>
<li>A slicer to filter by quarter.</li>
</ol>
<p>Apply consistent formatting, remove chartjunk, and ensure all elements fit on one screen.</p>

<h3>Key Takeaways</h3>
<ul>
<li>Choose chart types based on the analytical question: comparison (bar), trend (line), part-of-whole (pie/treemap), distribution (histogram), relationship (scatter).</li>
<li>Always include titles, axis labels, and units in your charts.</li>
<li>Conditional formatting (data bars, color scales) creates visual analysis without separate charts.</li>
<li>Sparklines provide at-a-glance trends inside individual cells.</li>
<li>Dashboards should fit on one screen with the most important metrics at the top-left.</li>
<li>Avoid truncated axes, 3D effects, rainbow colors, and excessive decoration.</li>
<li>Effective data visualization tells a story: hook, context, evidence, implication, action.</li>
</ul>
`,
  },
  // ─── LESSON 4 ────────────────────────────────────────────────
  {
    title: 'Introduction to SQL & Database Fundamentals',
    order: 4,
    durationMinutes: 90,
    content: `
<h2>What is SQL and Why Does It Matter?</h2>
<p>SQL (Structured Query Language) is the standard language for managing and querying data stored in relational databases. While Excel handles thousands of rows well, SQL handles millions or billions. When data outgrows spreadsheets — and it inevitably does — SQL is the tool that takes over.</p>

<p>Every major company uses SQL databases: banks store transactions, hospitals store patient records, e-commerce platforms store orders, social media platforms store user interactions. Learning SQL opens doors to data analysis, business intelligence, backend development, and data engineering roles.</p>

<h3>Relational Database Concepts</h3>
<p>A relational database organizes data into tables (also called relations). Think of it as a collection of related spreadsheets:</p>
<ul>
<li><strong>Tables:</strong> Each table stores one type of entity (customers, orders, products). Tables have columns (attributes) and rows (records).</li>
<li><strong>Columns:</strong> Define what data is stored (e.g., customer_name, email, phone). Each column has a data type (TEXT, INTEGER, DATE, DECIMAL).</li>
<li><strong>Rows:</strong> Individual records (e.g., one customer, one order).</li>
<li><strong>Primary Key:</strong> A unique identifier for each row (e.g., customer_id). No two rows can have the same primary key.</li>
<li><strong>Foreign Key:</strong> A column in one table that references the primary key of another table. This creates relationships between tables.</li>
<li><strong>Schemas:</strong> The structure of the database — which tables exist, what columns they have, and how they relate.</li>
</ul>

<h3>Why Not Just Use Excel?</h3>
<p>Excel is excellent for many tasks, but SQL databases offer advantages when data grows:</p>
<ul>
<li><strong>Scale:</strong> Databases handle millions of rows efficiently. Excel slows dramatically beyond 100,000 rows.</li>
<li><strong>Concurrent access:</strong> Multiple users can read and write simultaneously. Excel files lock when one person edits.</li>
<li><strong>Data integrity:</strong> Enforce rules (e.g., email must be unique, age must be positive) at the database level.</li>
<li><strong>Security:</strong> Control who can see, modify, or delete data at granular levels.</li>
<li><strong>Relationships:</strong> Link related data without duplicating it. A customer's information lives in one place, referenced by all their orders.</li>
<li><strong>Performance:</strong> Indexed databases retrieve specific records in milliseconds, even from billions of rows.</li>
</ul>

<h3>Setting Up Your SQL Environment</h3>
<p>To practice SQL, you need a database server. Options include:</p>
<ul>
<li><strong>SQLite:</strong> A file-based database perfect for learning. No server setup required. Download DB Browser for SQLite (free) and you can start immediately.</li>
<li><strong>MySQL:</strong> The world's most popular open-source database. Free to install and widely used in web applications.</li>
<li><strong>PostgreSQL:</strong> Advanced open-source database with powerful features. Increasingly popular in data analytics.</li>
<li><strong>Online sandboxes:</strong> Websites like SQLFiddle, DB Fiddle, or Mode Analytics let you write SQL in your browser without installing anything.</li>
</ul>
<p>For this course, we will use SQLite syntax, which is compatible with most other databases with minor differences.</p>

<h3>Your First SQL Query: SELECT</h3>
<p>The SELECT statement retrieves data from a table. It is the most fundamental SQL command:</p>
<pre><code>SELECT * FROM customers;</code></pre>
<p>This retrieves all columns (*) from the customers table. You can specify columns instead:</p>
<pre><code>SELECT customer_name, email FROM customers;</code></pre>
<p>You can also create calculated columns:</p>
<pre><code>SELECT product_name, price, quantity, price * quantity AS total_value
FROM products;</code></pre>
<p>The AS keyword creates an alias — a temporary name for the calculated column.</p>

<h3>Filtering Data with WHERE</h3>
<p>The WHERE clause filters rows based on conditions:</p>
<pre><code>SELECT * FROM orders WHERE amount > 1000;</code></pre>
<p>Comparison operators include: = (equals), != or <> (not equals), > (greater than), < (less than), >= (greater or equal), <= (less or equal).</p>

<p>Combine conditions with AND/OR:</p>
<pre><code>SELECT * FROM orders
WHERE amount > 1000 AND status = 'completed';</code></pre>

<pre><code>SELECT * FROM customers
WHERE country = 'Kenya' OR country = 'Nigeria';</code></pre>

<p>Use BETWEEN for ranges:</p>
<pre><code>SELECT * FROM orders
WHERE order_date BETWEEN '2025-01-01' AND '2025-03-31';</code></pre>

<p>Use IN for multiple values:</p>
<pre><code>SELECT * FROM products
WHERE category IN ('Electronics', 'Clothing', 'Books');</code></pre>

<p>Use LIKE for pattern matching:</p>
<pre><code>SELECT * FROM customers WHERE name LIKE 'A%';  -- starts with A
SELECT * FROM customers WHERE email LIKE '%@gmail.com';  -- Gmail addresses</code></pre>

<h3>Sorting with ORDER BY</h3>
<p>ORDER BY sorts results by one or more columns:</p>
<pre><code>SELECT * FROM orders ORDER BY amount DESC;  -- highest first
SELECT * FROM customers ORDER BY country, city;  -- country then city</code></pre>
<p>ASC (ascending) is the default. DESC sorts in descending order.</p>

<h3>Limiting Results with LIMIT</h3>
<p>When exploring large datasets, you often want just a sample:</p>
<pre><code>SELECT * FROM orders ORDER BY amount DESC LIMIT 10;  -- top 10 largest orders
SELECT * FROM customers LIMIT 5;  -- first 5 customers</code></pre>

<h3>Aggregate Functions</h3>
<p>Aggregate functions combine multiple rows into a single result — the SQL equivalent of Excel's SUM, AVERAGE, etc.:</p>
<ul>
<li><strong>COUNT(*):</strong> Number of rows. =COUNT(*) returns the total count.</li>
<li><strong>SUM(column):</strong> Total of numeric values.</li>
<li><strong>AVG(column):</strong> Average of numeric values.</li>
<li><strong>MAX(column) / MIN(column):</strong> Highest and lowest values.</li>
</ul>
<pre><code>SELECT COUNT(*) AS total_orders, SUM(amount) AS total_revenue
FROM orders;</code></pre>

<h3>GROUP BY: Grouping and Aggregating</h3>
<p>GROUP BY splits data into groups and applies aggregate functions to each group:</p>
<pre><code>SELECT category, COUNT(*) AS product_count, AVG(price) AS avg_price
FROM products
GROUP BY category;</code></pre>
<p>This returns one row per category with the count and average price for each.</p>

<p><strong>HAVING:</strong> Filters groups (like WHERE but for aggregates):</p>
<pre><code>SELECT category, AVG(price) AS avg_price
FROM products
GROUP BY category
HAVING AVG(price) > 500;</code></pre>
<p>This returns only categories where the average price exceeds 500.</p>

<h3>JOINs: Connecting Related Tables</h3>
<p>The real power of relational databases is connecting data across tables. JOINs combine rows from two or more tables based on related columns:</p>
<pre><code>SELECT customers.customer_name, orders.order_date, orders.amount
FROM customers
JOIN orders ON customers.customer_id = orders.customer_id;</code></pre>
<p>This combines each customer with their orders. The ON clause specifies how the tables are related.</p>

<p><strong>Types of JOINs:</strong></p>
<ul>
<li><strong>JOIN (INNER JOIN):</strong> Only returns rows that have matches in both tables. Customers without orders are excluded.</li>
<li><strong>LEFT JOIN:</strong> Returns all rows from the left table and matching rows from the right. Customers without orders show NULL for order fields.</li>
<li><strong>RIGHT JOIN:</strong> Returns all rows from the right table and matching rows from the left.</li>
<li><strong>FULL JOIN:</strong> Returns all rows from both tables. Non-matching rows show NULL.</li>
</ul>

<h3>INSERT, UPDATE, DELETE: Modifying Data</h3>
<p>While SELECT reads data, these statements modify it:</p>
<pre><code>-- Insert a new row
INSERT INTO customers (customer_name, email, country)
VALUES ('Amina Hassan', 'amina@example.com', 'Kenya');

-- Update existing rows
UPDATE customers SET country = 'Tanzania' WHERE customer_id = 42;

-- Delete rows
DELETE FROM orders WHERE order_date < '2020-01-01';</code></pre>
<p><strong>Caution:</strong> Always test DELETE and UPDATE with a SELECT first to verify which rows will be affected.</p>

<h3>SQL vs Excel: When to Use Which</h3>
<ul>
<li><strong>Use Excel:</strong> Quick one-time analysis, visual dashboards, small datasets (<100K rows), sharing with non-technical users.</li>
<li><strong>Use SQL:</strong> Large datasets, repeated queries, multi-user access, data integrity requirements, automation, integration with applications.</li>
<li><strong>Use both:</strong> Query data with SQL, then import into Excel for visualization. This is the most common professional workflow.</li>
</ul>

<h3>Practical Exercise: Query a Sample Database</h3>
<p>Using a sample database with tables for customers, orders, products, and order_items:</p>
<ol>
<li>Find all customers from Kenya.</li>
<li>Calculate total revenue per customer.</li>
<li>Find the top 5 best-selling products by quantity.</li>
<li>List all orders with customer names (using JOIN).</li>
<li>Find customers who have never placed an order (using LEFT JOIN with NULL check).</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>SQL is the standard language for querying relational databases — essential for working with large datasets.</li>
<li>Relational databases organize data into tables with primary and foreign keys creating relationships.</li>
<li>SELECT retrieves data, WHERE filters it, ORDER BY sorts it, LIMIT restricts output.</li>
<li>Aggregate functions (COUNT, SUM, AVG, MAX, MIN) summarize data.</li>
<li>GROUP BY splits data into groups for aggregate analysis; HAVING filters groups.</li>
<li>JOINs connect related tables — INNER JOIN for matching rows, LEFT JOIN for all rows from one table.</li>
<li>SQL handles millions of rows efficiently; Excel handles thousands well. Use the right tool for the right scale.</li>
</ul>
`,
  },
  // ─── LESSON 5 ────────────────────────────────────────────────
  {
    title: 'Advanced SQL for Data Analysis',
    order: 5,
    durationMinutes: 90,
    content: `
<h2>Moving Beyond Basic Queries</h2>
<p>In the previous lesson, you learned the fundamentals of SQL — SELECT, WHERE, JOIN, and aggregate functions. Now we dive deeper into the techniques that professional data analysts use daily. These advanced patterns let you answer complex business questions that simple queries cannot handle.</p>

<h3>Subqueries: Queries Within Queries</h3>
<p>A subquery is a SELECT statement nested inside another query. They are used for comparisons, filtering, and creating derived tables:</p>
<p><strong>Subquery in WHERE clause:</strong></p>
<pre><code>SELECT * FROM products
WHERE price > (SELECT AVG(price) FROM products);</code></pre>
<p>This finds products priced above the average — the subquery calculates the average, and the outer query compares against it.</p>

<p><strong>Subquery in FROM clause (derived table):</strong></p>
<pre><code>SELECT category, avg_price
FROM (SELECT category, AVG(price) AS avg_price FROM products GROUP BY category) AS category_avg
WHERE avg_price > 500;</code></pre>
<p>This creates a temporary result set (category_avg) that the outer query filters.</p>

<p><strong>Correlated subqueries:</strong> Reference the outer query inside the subquery:</p>
<pre><code>SELECT customer_name,
  (SELECT SUM(amount) FROM orders WHERE orders.customer_id = customers.customer_id) AS total_spent
FROM customers;</code></pre>
<p>This runs the subquery once per customer — less efficient than a JOIN but sometimes necessary.</p>

<h3>Window Functions: Analysis Without Grouping</h3>
<p>Window functions perform calculations across a set of rows related to the current row, without collapsing them into a single output row. They are the most powerful analytical tool in SQL:</p>
<pre><code>SELECT
  customer_name,
  order_date,
  amount,
  SUM(amount) OVER (PARTITION BY customer_id ORDER BY order_date) AS running_total
FROM orders;</code></pre>
<p>This calculates a running total for each customer — the SUM function looks at all rows for that customer up to the current row.</p>

<p><strong>Key window functions:</strong></p>
<ul>
<li><strong>ROW_NUMBER():</strong> Assigns sequential numbers. =ROW_NUMBER() OVER (ORDER BY amount DESC) gives each row a rank.</li>
<li><strong>RANK():</strong> Like ROW_NUMBER but handles ties. Two rows with the same value get the same rank.</li>
<li><strong>DENSE_RANK():</strong> Like RANK but without gaps. If two rows tie for rank 1, the next row is rank 2 (not 3).</li>
<li><strong>LAG(column, n):</strong> Accesses a value from n rows before the current row. =LAG(amount, 1) OVER (ORDER BY order_date) gives the previous order's amount.</li>
<li><strong>LEAD(column, n):</strong> Accesses a value from n rows after the current row.</li>
<li><strong>NTILE(n):</strong> Divides results into n groups. =NTILE(4) OVER (ORDER BY amount) assigns quartiles.</li>
</ul>

<h3>CTEs: Common Table Expressions</h3>
<p>CTEs make complex queries readable by breaking them into named steps:</p>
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
<p>This finds months with negative revenue growth — each CTE builds on the previous one, making the logic clear.</p>

<h3>Case Statements: Conditional Logic</h3>
<p>CASE creates conditional columns — the SQL equivalent of nested IF statements:</p>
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
<p>CASE works anywhere a value is expected — SELECT, WHERE, ORDER BY, GROUP BY.</p>

<h3>DATE Functions for Time Analysis</h3>
<p>Date manipulation is essential for time-based analysis:</p>
<ul>
<li><strong>DATE_TRUNC('unit', date):</strong> Truncates to the specified unit. DATE_TRUNC('month', order_date) gives the first day of the month.</li>
<li><strong>EXTRACT(unit FROM date):</strong> Extracts a component. EXTRACT(DOW FROM order_date) gives the day of week (0=Sunday).</li>
<li><strong>DATEADD(unit, n, date):</strong> Adds time. DATEADD('month', -3, CURRENT_DATE) gives 3 months ago.</li>
<li><strong>DATEDIFF(unit, start, end):</strong> Difference between dates. DATEDIFF('day', order_date, CURRENT_DATE) gives days since order.</li>
</ul>

<h3>Data Cleaning with SQL</h3>
<p>Real data needs cleaning before analysis. Common SQL cleaning patterns:</p>
<p><strong>Handling NULLs:</strong></p>
<pre><code>-- Replace NULLs with defaults
SELECT COALESCE(phone, 'N/A') AS phone FROM customers;

-- Filter out NULLs
SELECT * FROM orders WHERE amount IS NOT NULL;</code></pre>

<p><strong>Removing duplicates:</strong></p>
<pre><code>-- Keep only the most recent record per customer
WITH ranked AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY updated_at DESC) AS rn
  FROM customers
)
DELETE FROM ranked WHERE rn > 1;</code></pre>

<p><strong>Standardizing text:</strong></p>
<pre><code>SELECT
  TRIM(LOWER(email)) AS clean_email,
  INITCAP(customer_name) AS proper_name
FROM customers;</code></pre>

<h3>Pivoting Data with SQL</h3>
<p>Turning rows into columns (pivoting) is useful for cross-tabulation:</p>
<pre><code>SELECT
  product_name,
  SUM(CASE WHEN EXTRACT(MONTH FROM order_date) = 1 THEN amount ELSE 0 END) AS jan,
  SUM(CASE WHEN EXTRACT(MONTH FROM order_date) = 2 THEN amount ELSE 0 END) AS feb,
  SUM(CASE WHEN EXTRACT(MONTH FROM order_date) = 3 THEN amount ELSE 0 END) AS mar
FROM orders
JOIN products ON orders.product_id = products.product_id
GROUP BY product_name;</code></pre>
<p>This creates a monthly revenue pivot table in SQL — the same result as an Excel PivotTable.</p>

<h3>Performance Optimization</h3>
<p>As datasets grow, query performance matters:</p>
<ul>
<li><strong>Indexes:</strong> Create indexes on columns used in WHERE, JOIN, and ORDER BY. An index on customer_id speeds up all queries filtering by customer.</li>
<li><strong>SELECT specific columns:</strong> Avoid SELECT * in production — it wastes bandwidth and prevents index usage.</li>
<li><strong>Avoid functions on indexed columns:</strong> WHERE YEAR(order_date) = 2025 cannot use an index on order_date. Use WHERE order_date >= '2025-01-01' AND order_date < '2026-01-01' instead.</li>
<li><strong>Use EXPLAIN:</strong> Most databases have EXPLAIN or EXPLAIN ANALYZE to show query execution plans. This reveals whether your query is scanning entire tables or using indexes.</li>
</ul>

<h3>Real-World Analytical Patterns</h3>
<p>These patterns answer common business questions:</p>
<p><strong>Cohort analysis (retention):</strong></p>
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

<p><strong>Top-N per group:</strong></p>
<pre><code>WITH ranked AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY category ORDER BY sales DESC) AS rn
  FROM products
)
SELECT * FROM ranked WHERE rn <= 3;  -- Top 3 products per category</code></pre>

<p><strong>Year-over-year comparison:</strong></p>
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
<li>Calculate each customer's lifetime value and rank them.</li>
<li>Find the month-over-month revenue growth rate.</li>
<li>Identify customers who haven't ordered in 90+ days (churn risk).</li>
<li>Find the top product in each category by revenue.</li>
<li>Create a cohort analysis showing customer retention by signup month.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Subqueries enable comparisons and filtering against calculated values.</li>
<li>Window functions (ROW_NUMBER, RANK, LAG, LEAD, SUM OVER) perform analysis across related rows without grouping.</li>
<li>CTEs make complex queries readable by breaking them into named steps.</li>
<li>CASE statements create conditional columns for categorization and tiering.</li>
<li>Date functions (DATE_TRUNC, EXTRACT, DATEADD, DATEDIFF) enable time-based analysis.</li>
<li>Data cleaning in SQL handles NULLs, duplicates, and text standardization.</li>
<li>Performance matters: use indexes, avoid SELECT *, and use EXPLAIN to optimize queries.</li>
</ul>
`,
  },
  // ─── LESSON 6 ────────────────────────────────────────────────
  {
    title: 'Data Cleaning & Preparation',
    order: 6,
    durationMinutes: 90,
    content: `
<h2>The 80/20 Rule of Data Analysis</h2>
<p>Here is a truth that every data professional learns the hard way: 80% of data analysis is cleaning and preparation. The actual analysis — the modeling, visualization, and insight generation — takes only 20% of the time. This is not a waste of time; it is the foundation upon which all reliable insights are built.</p>

<p>Dirty data leads to wrong conclusions. If your sales data contains duplicate entries, your revenue figures are inflated. If customer names are inconsistently formatted, you cannot accurately count unique customers. If dates are in different formats, time-based analysis breaks entirely. Data cleaning is not optional — it is the most critical step in the analytics process.</p>

<h3>Common Data Quality Issues</h3>
<p>Understanding what can go wrong helps you find and fix problems systematically:</p>
<ul>
<li><strong>Missing values:</strong> Empty cells, NULL values, or placeholder text like "N/A," "unknown," or "0" (when 0 is not meaningful). Missing data can bias analysis if the missingness is not random.</li>
<li><strong>Duplicate records:</strong> The same entity recorded multiple times. Common after data merges, system migrations, or manual entry errors.</li>
<li><strong>Inconsistent formatting:</strong> Dates in different formats (MM/DD/YYYY vs DD/MM/YYYY), mixed capitalization (Nairobi vs NAIROBI vs nairobi), inconsistent abbreviations (St vs Street vs Str).</li>
<li><strong>Invalid values:</strong> Negative ages, future birth dates, impossible coordinates, text in numeric fields.</li>
<li><strong>Structural errors:</strong> Headers in wrong rows, merged cells, multiple data types in one column.</li>
<li><strong>Encoding issues:</strong> Special characters displaying as garbage (Ã© instead of é) due to character encoding mismatches.</li>
</ul>

<h3>The Data Cleaning Workflow</h3>
<p>A systematic approach ensures you don't miss anything:</p>
<ol>
<li><strong>Profile the data:</strong> Understand what you have. How many rows? What columns? What data types? What are the value ranges? How many missing values per column?</li>
<li><strong>Document issues:</strong> List every problem you find. Create a cleaning checklist.</li>
<li><strong>Clean systematically:</strong> Fix one issue at a time, documenting each change.</li>
<li><strong>Validate:</strong> After cleaning, verify the data makes sense. Check row counts, value distributions, and logical consistency.</li>
<li><strong>Document the process:</strong> Record what you cleaned and why. This is essential for reproducibility and audit trails.</li>
</ol>

<h3>Handling Missing Data</h3>
<p>Not all missing data should be treated the same way:</p>
<ul>
<li><strong>Delete rows:</strong> Only if the missing data is minimal (<5% of rows) and the missingness is random. Deleting too many rows introduces bias.</li>
<li><strong>Delete columns:</strong> If a column has more than 50% missing values and is not critical, it may not be worth keeping.</li>
<li><strong>Fill with mean/median:</strong> For numeric data, filling with the average preserves the overall distribution but reduces variability.</li>
<li><strong>Fill with mode:</strong> For categorical data, filling with the most common value is often appropriate.</li>
<li><strong>Forward/backward fill:</strong> For time series data, use the previous (forward fill) or next (backward fill) value. This preserves temporal patterns.</li>
<li><strong>Interpolation:</strong> Estimate missing values based on surrounding values. Linear interpolation connects known points with straight lines.</li>
<li><strong>Flag as missing:</strong> Sometimes the fact that data is missing is itself informative. Create a "is_missing" column to preserve this information.</li>
</ul>

<h3>Removing Duplicates</h3>
<p>Duplicates come in two flavors:</p>
<ul>
<li><strong>Exact duplicates:</strong> Every column matches. Easy to detect and remove.</li>
<li><strong>Fuzzy duplicates:</strong> Same entity but with slight variations (e.g., "John Smith" vs "Jon Smith" or "john.smith@email.com" vs "johnsmith@email.com"). These require fuzzy matching algorithms.</li>
</ul>
<p>In Excel, use Data > Remove Duplicates for exact matches. For fuzzy duplicates, you need formulas or Power Query's fuzzy matching feature.</p>

<h3>Text Cleaning Techniques</h3>
<p>Text data is notoriously messy. Common cleaning operations:</p>
<ul>
<li><strong>TRIM:</strong> Remove leading, trailing, and extra spaces. "  Hello   World  " becomes "Hello World".</li>
<li><strong>LOWER/UPPER:</strong> Standardize case. Use lowercase for comparison and matching.</li>
<li><strong>Remove special characters:</strong> Strip non-alphanumeric characters using SUBSTITUTE or REGEX functions.</li>
<li><strong>Split/merge columns:</strong> Separate "Full Name" into "First Name" and "Last Name" using LEFT, RIGHT, FIND, and MID.</li>
<li><strong>Standardize formats:</strong> Convert phone numbers to a consistent format, normalize addresses, standardize abbreviations.</li>
</ul>

<h3>Data Type Conversion</h3>
<p>Mismatched data types cause calculation errors and analysis failures:</p>
<ul>
<li><strong>Numbers stored as text:</strong> Common after importing from CSV. Use VALUE() in Excel or CAST() in SQL to convert.</li>
<li><strong>Text stored as dates:</strong> Use DATEVALUE() or DATE() functions to convert text to proper dates.</li>
<li><strong>Booleans as text:</strong> Convert "TRUE"/"FALSE" strings to actual TRUE/FALSE values.</li>
</ul>
<p>Always verify conversions. Converting "12AB" to a number will produce an error — you need to handle these cases first.</p>

<h3>Outlier Detection and Treatment</h3>
<p>Outliers are extreme values that differ significantly from other observations. They can be errors or genuine extremes:</p>
<ul>
<li><strong>Visual detection:</strong> Box plots and scatter plots reveal outliers visually.</li>
<li><strong>Statistical methods:</strong> Values beyond 1.5 × IQR (interquartile range) are commonly flagged as outliers. Z-scores beyond ±3 also indicate outliers.</li>
<li><strong>Context matters:</strong> A transaction of KES 1,000,000 might be an error for a small shop but normal for a car dealership. Always consider domain knowledge.</li>
</ul>
<p><strong>Treatment options:</strong> Remove (if error), cap/winsorize (set to a maximum threshold), transform (use log or square root), or keep (if genuine).</p>

<h3>Data Validation Rules</h3>
<p>Prevent bad data from entering your system:</p>
<ul>
<li><strong>Range checks:</strong> Ensure values fall within expected ranges (age 0-120, percentage 0-100).</li>
<li><strong>Format checks:</strong> Validate patterns (email format, phone number format, postal code format).</li>
<li><strong>Referential integrity:</strong> Ensure foreign keys reference valid primary keys (an order cannot reference a non-existent customer).</li>
<li><strong>Uniqueness constraints:</strong> Prevent duplicate entries for fields that should be unique (email addresses, ID numbers).</li>
</ul>

<h3>Power Query: Excel's Data Transformation Engine</h3>
<p>Power Query is Excel's built-in ETL (Extract, Transform, Load) tool. It automates data cleaning:</p>
<ol>
<li>Go to Data > Get Data > From File/Database/Website.</li>
<li>The Power Query Editor opens with your data.</li>
<li>Apply transformations: remove columns, filter rows, change data types, split columns, merge tables.</li>
<li>Each step is recorded and can be edited, reordered, or deleted.</li>
<li>Click Close & Load to import the cleaned data into Excel.</li>
</ol>
<p>Power Query is transformative because it is repeatable — when new data arrives, you click Refresh and all cleaning steps apply automatically.</p>

<h3>Documenting Your Cleaning Process</h3>
<p>Documentation is not optional. A cleaning log should include:</p>
<ul>
<li>What data source was used (file name, download date, version).</li>
<li>What issues were found (list each one).</li>
<li>What actions were taken to fix each issue.</li>
<li>What rows/columns were affected (counts before and after).</li>
<li>What assumptions were made (e.g., "assumed missing values are random").</li>
</ul>
<p>This documentation enables others to understand your analysis, reproduce your results, and identify potential issues.</p>

<h3>Real-World Example: Cleaning a Customer Database</h3>
<p>Walk through cleaning a customer dataset with these issues:</p>
<ol>
<li>15% of email addresses are missing — decide whether to delete, flag, or impute.</li>
<li>Phone numbers are in 5 different formats — standardize to international format.</li>
<li>Customer names have inconsistent capitalization and spelling variants.</li>
<li>Dates are in three different formats — convert all to ISO 8601 (YYYY-MM-DD).</li>
<li>12 exact duplicate records and 8 fuzzy duplicates — remove and merge.</li>
<li>Country names have abbreviations, full names, and misspellings — standardize.</li>
</ol>
<p>For each issue, document the approach, apply the fix, and verify the result.</p>

<h3>Key Takeaways</h3>
<ul>
<li>80% of data analysis time is spent on cleaning and preparation — this is normal and essential.</li>
<li>Common data quality issues include missing values, duplicates, inconsistent formatting, and invalid data.</li>
<li>Follow a systematic workflow: profile, document, clean, validate, document again.</li>
<li>Handle missing data thoughtfully — deletion, imputation, or flagging depending on the context.</li>
<li>Text cleaning (TRIM, LOWER, standardization) is essential for accurate analysis.</li>
<li>Outliers may be errors or genuine extremes — always consider domain knowledge before removing.</li>
<li>Power Query automates cleaning processes, making them repeatable and auditable.</li>
<li>Always document your cleaning process for reproducibility and transparency.</li>
</ul>
`,
  },
  // ─── LESSON 7 ────────────────────────────────────────────────
  {
    title: 'Statistical Thinking for Data Analysis',
    order: 7,
    durationMinutes: 90,
    content: `
<h2>Statistics is Not Math — It is Thinking</h2>
<p>Many people associate statistics with complex mathematical formulas. In reality, statistical thinking is a way of reasoning about data and uncertainty. It helps you avoid common traps, make better decisions, and distinguish signal from noise. You don't need to calculate standard deviations by hand — you need to understand what they mean and when to use them.</p>

<p>This lesson covers the statistical concepts every data analyst needs, explained practically without heavy mathematics. These concepts will change how you look at data forever.</p>

<h3>Population vs Sample</h3>
<p>A <strong>population</strong> includes every member of the group you're studying — all customers, all students, all transactions. A <strong>sample</strong> is a subset of the population.</p>
<p>It is rarely possible to collect data from an entire population (imagine surveying every customer in a country). Instead, we take samples and use statistical methods to draw conclusions about the population. The key is that your sample must be representative — it should reflect the diversity of the population.</p>
<p><strong>Sampling bias</strong> occurs when your sample does not represent the population. Surveying only customers who visit your website gives you a biased view of all customers. Random sampling helps avoid this bias.</p>

<h3>Measures of Central Tendency</h3>
<p>These describe where the "center" of your data lies:</p>
<ul>
<li><strong>Mean (Average):</strong> Sum of all values divided by count. Sensitive to outliers — one extremely high value pulls the mean up.</li>
<li><strong>Median:</strong> The middle value when data is sorted. Robust against outliers. Half the values are above, half below.</li>
<li><strong>Mode:</strong> The most frequent value. Useful for categorical data (most common category) and identifying peaks in distributions.</li>
</ul>
<p><strong>When to use which:</strong> Use the median for income data (where a few millionaires skew the mean). Use the mean for normally distributed data (heights, test scores). Use the mode for categorical data (most popular product).</p>

<h3>Measures of Spread</h3>
<p>Central tendency tells you where data is; spread tells you how dispersed it is:</p>
<ul>
<li><strong>Range:</strong> Difference between maximum and minimum. Simple but sensitive to outliers.</li>
<li><strong>Interquartile Range (IQR):</strong> Range of the middle 50% of data (25th to 75th percentile). Robust against outliers.</li>
<li><strong>Variance:</strong> Average squared deviation from the mean. Measures how spread out values are.</li>
<li><strong>Standard Deviation:</strong> Square root of variance. In the same units as the original data, making it more interpretable.</li>
</ul>
<p><strong>The 68-95-99.7 Rule:</strong> For normally distributed data, approximately 68% of values fall within 1 standard deviation of the mean, 95% within 2, and 99.7% within 3.</p>

<h3>Distributions: The Shape of Data</h3>
<p>The distribution of data reveals its underlying pattern:</p>
<ul>
<li><strong>Normal (Bell Curve):</strong> Symmetric, most values near the center. Heights, test scores, and many natural phenomena follow this pattern.</li>
<li><strong>Skewed Right:</strong> Tail extends to the right. Income data is typically right-skewed — most people earn moderate amounts, a few earn very high amounts.</li>
<li><strong>Skewed Left:</strong> Tail extends to the left. Age at retirement might be left-skewed — most people retire around 60-65, a few retire early.</li>
<li><strong>Uniform:</strong> All values are equally likely. Rolling a fair die produces a uniform distribution.</li>
<li><strong>Bimodal:</strong> Two peaks. Heights of adults might show two peaks (male and female distributions).</li>
</ul>
<p>Understanding distribution shape helps you choose appropriate statistical methods and avoid misleading summaries.</p>

<h3>Correlation vs Causation</h3>
<p>This is the most important concept in statistics and the most commonly misunderstood:</p>
<ul>
<li><strong>Correlation:</strong> Two variables move together. When ice cream sales increase, drowning incidents also increase.</li>
<li><strong>Causation:</strong> One variable directly affects the other. Ice cream does not cause drowning — both increase because of a third factor (hot weather).</li>
</ul>
<p><strong>Correlation does not imply causation.</strong> To establish causation, you need controlled experiments, not just observed correlations. In observational data, confounding variables (hidden factors) often explain apparent relationships.</p>

<p>The correlation coefficient (r) ranges from -1 to +1. Values near 0 indicate no linear relationship. Values near +1 or -1 indicate strong relationships. But even a high correlation coefficient does not prove causation.</p>

<h3>Statistical Significance</h3>
<p>When you observe a difference or pattern in data, it might be real or it might be due to random chance. Statistical significance helps you determine which:</p>
<ul>
<li><strong>Null Hypothesis (H0):</strong> The default assumption — there is no difference or effect.</li>
<li><strong>Alternative Hypothesis (H1):</strong> There is a difference or effect.</li>
<li><strong>p-value:</strong> The probability of observing your data (or more extreme) if the null hypothesis is true. A small p-value (typically < 0.05) suggests the observed pattern is unlikely to be due to chance alone.</li>
</ul>
<p><strong>Caution:</strong> Statistical significance does not mean practical significance. A drug that reduces blood pressure by 0.1 mmHg might be statistically significant with a large enough sample, but it is not practically meaningful.</p>

<h3>Confidence Intervals</h3>
<p>A confidence interval gives a range of plausible values for a population parameter. A 95% confidence interval means that if you repeated the study 100 times, approximately 95 intervals would contain the true population value.</p>
<p>Confidence intervals are more informative than point estimates. Instead of saying "the average is 50," say "the average is between 45 and 55 with 95% confidence." This communicates both the estimate and its uncertainty.</p>

<h3>Sample Size and Margin of Error</h3>
<p>The precision of your estimates depends on sample size. Larger samples produce narrower confidence intervals and more precise estimates.</p>
<p>The margin of error decreases with the square root of sample size. To halve the margin of error, you need four times the sample size. This diminishing return means there is an optimal sample size for each analysis — large enough for precision, small enough for efficiency.</p>

<h3>Common Statistical Traps</h3>
<ul>
<li><strong>Survivorship bias:</strong> Studying only successful cases. Examining only companies that succeeded gives a biased view of what works — you need to also study failures.</li>
<li><strong>Simpson's Paradox:</strong> A trend that appears in combined data reverses when data is grouped. A treatment might appear effective overall but be less effective for every subgroup.</li>
<li><strong>Base Rate Neglect:</strong> Ignoring how common something is. A test that is 99% accurate still produces many false positives if the condition is rare (1 in 10,000).</li>
<li><strong>Regression to the Mean:</strong> Extreme values tend to be followed by less extreme values. If a student scores exceptionally high on one test, their next score will likely be lower — not because they studied less, but because extreme scores are partly due to luck.</li>
<li><strong>Overfitting:</strong> Building a model that fits your specific data too closely, capturing noise rather than signal. The model performs well on existing data but poorly on new data.</li>
</ul>

<h3>Using Statistics in Excel and SQL</h3>
<p>You don't need specialized software for basic statistics:</p>
<p><strong>Excel functions:</strong></p>
<ul>
<li>=AVERAGE(), =MEDIAN(), =MODE.SNGL() for central tendency.</li>
<li>=STDEV.S(), =VAR.S() for spread (sample versions).</li>
<li>=PERCENTILE.EXC(), =QUARTILE.EXC() for percentiles.</li>
<li>=CORREL() for correlation coefficient.</li>
<li>=NORM.DIST(), =T.DIST() for probability distributions.</li>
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
<li>Calculate mean, median, and mode satisfaction scores. Why might they differ?</li>
<li>Segment satisfaction by customer age group. Are younger or older customers more satisfied?</li>
<li>Calculate the correlation between response time and satisfaction. Is it significant?</li>
<li>Construct a 95% confidence interval for overall satisfaction.</li>
<li>Identify any potential confounding variables that might explain the observed relationships.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Statistical thinking is about reasoning with data and uncertainty — not just formulas.</li>
<li>Use mean for symmetric data, median for skewed data, mode for categorical data.</li>
<li>Standard deviation tells you how spread out data is — the 68-95-99.7 rule applies to normal distributions.</li>
<li>Correlation does not imply causation — confounding variables often explain observed relationships.</li>
<li>Statistical significance (p-value < 0.05) means a pattern is unlikely due to chance, but does not mean it is practically important.</li>
<li>Confidence intervals communicate both estimate and uncertainty — they are more informative than point estimates.</li>
<li>Watch for survivorship bias, Simpson's Paradox, base rate neglect, and regression to the mean.</li>
<li>Basic statistics can be calculated in Excel and SQL — specialized software is not required for foundational analysis.</li>
</ul>
`,
  },
  // ─── LESSON 8 ────────────────────────────────────────────────
  {
    title: 'Building Your Data Analytics Portfolio',
    order: 8,
    durationMinutes: 90,
    content: `
<h2>From Learning to Doing</h2>
<p>You have learned Excel fundamentals, formulas and functions, data visualization, SQL basics and advanced techniques, data cleaning, and statistical thinking. These are powerful skills. But skills alone do not get you hired or promoted — demonstrated ability does. This final lesson bridges the gap between learning and professional practice by helping you build a portfolio that proves what you can do.</p>

<h3>Why a Portfolio Matters</h3>
<p>In data analytics, your portfolio is your resume. Employers want to see that you can:</p>
<ul>
<li>Work with real, messy data (not just textbook examples).</li>
<li>Ask meaningful questions and answer them with data.</li>
<li>Create clear visualizations that communicate insights.</li>
<li>Document your process so others can follow your logic.</li>
<li>Deliver actionable recommendations, not just numbers.</li>
</ul>
<p>A strong portfolio differentiates you from candidates who claim skills but cannot demonstrate them. Three well-documented projects are more impressive than a list of certifications.</p>

<h3>Choosing Project Topics</h3>
<p>The best projects combine personal interest with professional relevance:</p>
<ul>
<li><strong>Local data:</strong> Analyze data from your community, school, or local business. This shows initiative and produces unique insights.</li>
<li><strong>Public datasets:</strong> Kaggle, Google Dataset Search, data.gov, and World Bank Open Data offer thousands of free datasets on topics from climate to economics.</li>
<li><strong>Business problems:</strong> If you work somewhere, analyze a real business problem. This directly demonstrates value to employers.</li>
<li><strong>Personal data:</strong> Track and analyze your own data — spending habits, study time, fitness activities. This shows passion and self-awareness.</li>
</ul>

<h3>Portfolio Project Structure</h3>
<p>Each project should follow this structure:</p>
<ol>
<li><strong>Problem Statement:</strong> What question are you answering? Why does it matter?</li>
<li><strong>Data Source:</strong> Where did the data come from? How was it collected? What are its limitations?</li>
<li><strong>Data Cleaning:</strong> What issues did you find and how did you address them?</li>
<li><strong>Analysis:</strong> What methods did you use? Why did you choose them?</li>
<li><strong>Results:</strong> What did you find? Show visualizations.</li>
<li><strong>Recommendations:</strong> What actions should be taken based on your findings?</li>
<li><strong>Documentation:</strong> Code, formulas, and steps are clearly documented so others can reproduce your work.</li>
</ol>

<h3>Project 1: Business Performance Dashboard</h3>
<p>Analyze a business dataset (real or simulated) and create an executive dashboard:</p>
<ul>
<li><strong>Skills demonstrated:</strong> Data cleaning, PivotTables, charts, conditional formatting, KPI calculations.</li>
<li><strong>Dataset ideas:</strong> Sales data from Kaggle, your own business records, or simulated data.</li>
<li><strong>Deliverable:</strong> A one-page Excel dashboard with 4-6 visualizations and key metrics.</li>
<li><strong>Documentation:</strong> A one-page methodology note explaining your data sources, cleaning steps, and metric definitions.</li>
</ul>

<h3>Project 2: SQL Analysis of a Public Dataset</h3>
<p>Import a public dataset into a SQL database and perform analytical queries:</p>
<ul>
<li><strong>Skills demonstrated:</strong> SQL queries, JOINs, GROUP BY, window functions, data cleaning.</li>
<li><strong>Dataset ideas:</strong> World Bank development indicators, IMDb movie data, Spotify music data.</li>
<li><strong>Deliverable:</strong> A SQL script with 10-15 analytical queries, each with a brief explanation of what it answers.</li>
<li><strong>Documentation:</strong> An entity-relationship diagram showing your database schema and a README explaining your analysis.</li>
</ul>

<h3>Project 3: End-to-End Analysis with Recommendations</h3>
<p>The capstone project: take a messy dataset, clean it, analyze it, and present actionable recommendations:</p>
<ul>
<li><strong>Skills demonstrated:</strong> Full analytics workflow — from raw data to business recommendations.</li>
<li><strong>Dataset ideas:</strong> A dataset with known quality issues (missing values, duplicates, inconsistencies).</li>
<li><strong>Deliverable:</strong> A comprehensive report (or slide deck) with executive summary, methodology, findings, and recommendations.</li>
<li><strong>Documentation:</strong> Complete reproducibility package — data, cleaning scripts, analysis code, and final report.</li>
</ul>

<h3>Presenting Your Portfolio</h3>
<p>How you present your work matters as much as the work itself:</p>
<ul>
<li><strong>GitHub:</strong> Host all projects on GitHub. Use clear README files, organized folder structures, and meaningful commit messages.</li>
<li><strong>Personal website:</strong> A simple website (even a GitHub Pages site) showcasing your best projects with screenshots of dashboards and charts.</li>
<li><strong>LinkedIn:</strong> Share insights from your projects as LinkedIn posts. Describe what you learned and what you found.</li>
<li><strong>Interview preparation:</strong> Be ready to walk through each project in detail — what you did, why, what challenges you faced, and what you would do differently.</li>
</ul>

<h3>Continuous Learning Path</h3>
<p>Data analytics is a field that evolves constantly. After mastering Excel and SQL, consider these next steps:</p>
<ul>
<li><strong>Python/R:</strong> For more advanced analysis, machine learning, and automation.</li>
<li><strong>Tableau/Power BI:</strong> For interactive dashboards and business intelligence.</li>
<li><strong>Google Analytics:</strong> For digital marketing analytics.</li>
<li><strong>Database administration:</strong> For managing and optimizing databases.</li>
<li><strong>Machine learning basics:</strong> For predictive analytics and pattern recognition.</li>
</ul>
<p>Each of these builds on the foundations you have developed in this course.</p>

<h3>Professional Practices</h3>
<p>Adopt these habits to work like a professional analyst:</p>
<ul>
<li><strong>Always backup data:</strong> Before cleaning or modifying data, keep an original copy.</li>
<li><strong>Name everything clearly:</strong> Use descriptive file names, column names, and sheet names.</li>
<li><strong>Version control:</strong> Save incremental versions of your work (v1, v2, final) so you can go back if needed.</li>
<li><strong>Peer review:</strong> Have someone else review your work. Fresh eyes catch errors you've become blind to.</li>
<li><strong>Ethics first:</strong> Never misrepresent data, cherry-pick results to support a predetermined conclusion, or present misleading visualizations.</li>
</ul>

<h3>Case Study: From Portfolio to Job</h3>
<p>Consider the journey of a hypothetical candidate:</p>
<ol>
<li>Completed this course and built three portfolio projects.</li>
<li>Posted project summaries on LinkedIn with screenshots of dashboards.</li>
<li>A recruiter saw the posts and reached out about a Data Analyst role.</li>
<li>In the interview, the candidate walked through the business dashboard project, explaining each chart and recommendation.</li>
<li>The interviewer was impressed by the documentation and clear communication.</li>
<li>The candidate was hired, starting at an entry-level salary with rapid advancement potential.</li>
</ol>
<p>This is not fantasy — it is a realistic outcome for someone who applies their skills and demonstrates them publicly.</p>

<h3>Your 30-Day Action Plan</h3>
<ol>
<li><strong>Days 1-7:</strong> Complete Project 1 (Business Dashboard). Focus on cleaning, visualization, and documentation.</li>
<li><strong>Days 8-14:</strong> Complete Project 2 (SQL Analysis). Focus on writing clear, efficient queries.</li>
<li><strong>Days 15-21:</strong> Complete Project 3 (End-to-End Analysis). Focus on telling a story with data.</li>
<li><strong>Days 22-25:</strong> Create a GitHub repository and personal website to showcase your work.</li>
<li><strong>Days 26-28:</strong> Update your LinkedIn profile with skills, projects, and project summaries.</li>
<li><strong>Days 29-30:</strong> Share your projects on LinkedIn and start applying for opportunities.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>A portfolio demonstrates your ability to work with data — it is more valuable than certifications alone.</li>
<li>Choose projects that combine personal interest with professional relevance.</li>
<li>Each project should follow a clear structure: problem, data, cleaning, analysis, results, recommendations.</li>
<li>Three well-documented projects are more impressive than a long list of claimed skills.</li>
<li>Present your work on GitHub, a personal website, and LinkedIn.</li>
<li>Data analytics is a continuously evolving field — commit to ongoing learning.</li>
<li>Professional practices (backup, naming, version control, ethics) distinguish amateur from professional work.</li>
<li>Your 30-day action plan turns learning into a career launchpad.</li>
</ul>
`,
  },
];

async function main() {
  console.log('Seeding Course 5: Data Analytics — Excel & SQL Foundations...');

  const existing = await prisma.course.findUnique({ where: { slug: 'data-analytics' } });
  if (existing) {
    console.log('Course 5 already exists. Updating lessons...');
    await prisma.quizQuestion.deleteMany({ where: { quiz: { lesson: { courseId: existing.id } } } });
    await prisma.quiz.deleteMany({ where: { lesson: { courseId: existing.id } } });
    await prisma.lesson.deleteMany({ where: { courseId: existing.id } });
    await prisma.course.update({
      where: { id: existing.id },
      data: {
        title: 'Data Analytics: Excel & SQL Foundations',
        description: 'A comprehensive, practical course that takes you from zero to confident data analyst. Learn Excel for data analysis — formulas, functions, PivotTables, charts, and dashboards. Then master SQL — the language of databases — from basic queries to advanced analytical techniques. This course includes real-world datasets, hands-on exercises, and portfolio-ready projects that demonstrate your skills to employers.',
        category: 'DataAnalytics',
        durationHours: 22,
        level: 'Beginner',
        certificateType: 'Free Certificate',
      }
    });
    for (const lesson of COURSE5_LESSONS) {
      await prisma.lesson.create({
        data: {
          courseId: existing.id,
          title: lesson.title,
          order: lesson.order,
          durationMinutes: lesson.durationMinutes,
          content: lesson.content,
          contentSw: '',
          quiz: {
            create: {
              title: `${lesson.title} Quiz`,
              passingScore: 70,
              questions: {
                create: [
                  {
                    question: 'What is the primary purpose of data analytics?',
                    options: [
                      { id: 'a', text: 'Making data look pretty' },
                      { id: 'b', text: 'Turning raw data into actionable insights' },
                      { id: 'c', text: 'Storing data in databases' },
                      { id: 'd', text: 'Deleting unnecessary data' },
                    ],
                    correctOption: 'b',
                    explanation: 'Data analytics transforms raw data into actionable knowledge for decision-making.',
                  },
                  {
                    question: 'What type of analytics answers "What happened?"',
                    options: [
                      { id: 'a', text: 'Predictive' },
                      { id: 'b', text: 'Prescriptive' },
                      { id: 'c', text: 'Descriptive' },
                      { id: 'd', text: 'Diagnostic' },
                    ],
                    correctOption: 'c',
                    explanation: 'Descriptive analytics summarizes past data to describe what happened.',
                  },
                ],
              },
            },
          },
        },
      });
    }
    console.log('Course 5 updated successfully.');
  } else {
    const course = await prisma.course.create({
      data: {
        title: 'Data Analytics: Excel & SQL Foundations',
        slug: 'data-analytics',
        description: 'A comprehensive, practical course that takes you from zero to confident data analyst. Learn Excel for data analysis — formulas, functions, PivotTables, charts, and dashboards. Then master SQL — the language of databases — from basic queries to advanced analytical techniques. This course includes real-world datasets, hands-on exercises, and portfolio-ready projects that demonstrate your skills to employers.',
        category: 'DataAnalytics',
        provider: 'Job AI Technologies',
        durationHours: 22,
        level: 'Beginner',
        certificateType: 'Free Certificate',
        imageUrl: '/images/courses/data-analytics.jpg',
        lessons: {
          create: COURSE5_LESSONS.map((lesson) => ({
            title: lesson.title,
            order: lesson.order,
            durationMinutes: lesson.durationMinutes,
            content: lesson.content,
            contentSw: '',
            quiz: {
              create: {
                title: `${lesson.title} Quiz`,
                passingScore: 70,
                questions: {
                  create: [
                    {
                      question: 'What is the primary purpose of data analytics?',
                      options: [
                        { id: 'a', text: 'Making data look pretty' },
                        { id: 'b', text: 'Turning raw data into actionable insights' },
                        { id: 'c', text: 'Storing data in databases' },
                        { id: 'd', text: 'Deleting unnecessary data' },
                      ],
                      correctOption: 'b',
                      explanation: 'Data analytics transforms raw data into actionable knowledge for decision-making.',
                    },
                    {
                      question: 'What type of analytics answers "What happened?"',
                      options: [
                        { id: 'a', text: 'Predictive' },
                        { id: 'b', text: 'Prescriptive' },
                        { id: 'c', text: 'Descriptive' },
                        { id: 'd', text: 'Diagnostic' },
                      ],
                      correctOption: 'c',
                      explanation: 'Descriptive analytics summarizes past data to describe what happened.',
                    },
                  ],
                },
              },
            },
          })),
        },
      },
    });
    console.log(`Course 5 created with ${COURSE5_LESSONS.length} lessons.`);
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
