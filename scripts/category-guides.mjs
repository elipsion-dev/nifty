// Hand-written "which tool do I need?" guides for the category pages, keyed by
// category slug. Each one should help a visitor choose between the tools in that
// category and say plainly what the tools cannot do. Links are relative to the
// category folder. The build fails if a guide links to a page that doesn't exist.
export const categoryGuides = {
  finance: `
    <h2>Which finance tool do you need?</h2>
    <p>Start with the state of your file. If your bank's export has blank rows, mixed date formats, or amounts stored as text, run it through the <a href="bank-statement-cleaner.html">Bank Statement Cleaner</a> first, because every other tool here gives better answers on clean data. If the columns are tidy but in the wrong order for the app you are importing into, the <a href="csv-bank-format-converter.html">CSV Bank Format Converter</a> is the shorter route.</p>
    <p>Once the file is clean, pick by question. "Where does my money go?" is the <a href="personal-spending-categorizer.html">Spending Categorizer</a>, or the <a href="credit-card-statement-analyzer.html">Credit Card Statement Analyzer</a> for a one-shot summary. "What am I still paying for?" is the <a href="recurring-subscription-finder.html">Recurring Subscription Finder</a>. "Was I charged twice?" is the <a href="duplicate-transaction-finder.html">Duplicate Transaction Finder</a>. If one shop shows up under five spellings, run the <a href="merchant-name-normalizer.html">Merchant Name Normalizer</a> before any of them.</p>
    <h2>Snowball or avalanche?</h2>
    <p>Both debt calculators use the same monthly budget and the same interest math; only the order of the extra payments changes. The <a href="debt-avalanche-calculator.html">avalanche</a> targets the highest rate and never costs more interest. The <a href="debt-snowball-calculator.html">snowball</a> targets the smallest balance and usually clears a first account sooner. Run your own debts through both: if ranking them from smallest to largest balance gives the same order as ranking them from highest to lowest rate, the two plans are identical.</p>
    <h2>What these tools cannot do</h2>
    <p>They work on CSV files you have already exported. None of them can log in to a bank, read a PDF statement, or know about a transaction that is missing from the file.</p>`,

  spreadsheet: `
    <h2>Which data tool do you need?</h2>
    <p>Most messy-file jobs are one of four problems. For the <strong>wrong file type</strong>, use the <a href="excel-to-csv-cleaner.html">Excel to CSV Cleaner</a>, the <a href="json-csv-converter.html">JSON ↔ CSV Converter</a>, or the <a href="delimiter-converter.html">Delimiter Converter</a> when everything lands in one column because the file uses semicolons or tabs. For the <strong>wrong shape</strong>, use the <a href="column-mapper.html">Column Mapper</a> to rename and reorder fields for an import template.</p>
    <p>For the <strong>wrong number of files</strong>, <a href="merge-csv-files.html">Merge</a> stacks files that share the same columns and <a href="split-csv-files.html">Split</a> breaks up one that is too big for an upload limit. For <strong>rows you do not trust</strong>, the <a href="spreadsheet-error-finder.html">Error Finder</a> points at blanks and uneven rows, <a href="remove-duplicate-rows.html">Remove Duplicate Rows</a> clears repeats, and <a href="compare-two-csvs.html">Compare Two CSVs</a> shows what changed between two versions.</p>
    <h2>A sensible order of operations</h2>
    <p>Convert first, then map columns, then merge, then de-duplicate. De-duplicating before a merge misses repeats that only exist across files, and merging before the columns match puts values under the wrong headings. Keep the original file untouched until you have checked the row count of the result.</p>
    <h2>Watch out for spreadsheet auto-formatting</h2>
    <p>Opening a CSV directly in Excel can drop leading zeros from ZIP codes and turn long ID numbers into scientific notation. If a column looks damaged, check the raw file in a text editor before blaming the export; the original values are often still there.</p>`,

  convert: `
    <h2>Which converter do you need?</h2>
    <p>For photos, decide whether the problem is the format, the file size, or the dimensions. An iPhone HEIC file that will not open needs the <a href="image-format-converter.html">Format Converter</a>. A photo rejected for being over a size limit needs the <a href="image-compressor.html">Compressor</a>. One that has to be an exact number of pixels needs the <a href="image-resizer.html">Resizer</a>. When a form sets both a pixel and a file-size limit, resize first and compress second, because fewer pixels already means a smaller file.</p>
    <p>For PDFs, <a href="images-to-pdf.html">Images to PDF</a> turns phone photos of paperwork into one document, <a href="pdf-merge-split.html">Merge &amp; Split</a> rearranges PDFs you already have, and <a href="pdf-to-images.html">PDF to Images</a> goes the other way. To reuse the words in a document, the <a href="pdf-word-text-extractor.html">Text Extractor</a> reads PDFs that contain real text; a scanned page is only a picture and has no text to extract.</p>
    <h2>Lossy or lossless?</h2>
    <p>JPG, lossy WebP, and MP3 throw away detail to save space, and converting to PNG or WAV afterwards does not bring it back. Keep your original, and convert from it each time rather than from an earlier conversion. Use PNG for screenshots, logos, and transparency; use JPG or WebP for photographs.</p>
    <h2>Before you post a photo publicly</h2>
    <p>Phone photos can carry the GPS position where they were taken. The <a href="exif-viewer-remover.html">EXIF Viewer &amp; Remover</a> shows what is embedded in yours and saves a copy without it.</p>`,

  calculators: `
    <h2>Which calculator do you need?</h2>
    <p>For dates there are three, and they answer different questions. The <a href="age-calculator.html">Age Calculator</a> gives years, months, and days since a birth date. The <a href="date-calculator.html">Date Calculator</a> counts the days between any two dates, including business days, or adds time to one. The <a href="time-zone-meeting-planner.html">Meeting Planner</a> lines up one moment across several cities.</p>
    <p>For money, the <a href="loan-payment-calculator.html">Loan Calculator</a> handles any fixed-rate loan, the <a href="salary-to-hourly-calculator.html">Salary Converter</a> compares job offers quoted in different periods, and the <a href="tip-calculator.html">Tip Calculator</a> splits a bill. For measuring, use <a href="square-footage-calculator.html">Square Footage</a> when you need an area and the <a href="length-unit-converter.html">Length Converter</a> when you only need to change units.</p>
    <h2>Percent versus percentage points</h2>
    <p>The most common mistake people bring to the <a href="percentage-calculator.html">Percentage Calculator</a> is mixing these up. A rate that moves from 4% to 5% has risen by one percentage point, but by 25 percent. News stories and sales copy often quote whichever sounds bigger.</p>
    <h2>Health calculators are for orientation only</h2>
    <p>The <a href="bmi-calculator.html">BMI</a> and <a href="due-date-calculator.html">due date</a> pages apply standard published formulas and show their sources. They cannot take your medical history into account, so use them to prepare questions for a clinician, not to replace one.</p>`,

  documents: `
    <h2>Which document do you need?</h2>
    <p>Pick by what the paper has to prove. To show that <strong>money changed hands</strong>, use the <a href="rent-receipt-generator.html">Rent Receipt</a> for a tenant or the general <a href="printable-receipt-generator.html">Printable Receipt</a> for anything else. To show that <strong>ownership changed hands</strong>, use the <a href="bill-of-sale-generator.html">Bill of Sale</a>. To put <strong>facts on the record under oath</strong>, use the <a href="affidavit-generator.html">Affidavit</a> worksheet, which has no effect until it is properly signed.</p>
    <p>The remaining tools build lists you keep over time. The <a href="mileage-log-generator.html">Mileage Log</a> records trips, the <a href="home-inventory-generator.html">Home Inventory</a> supports an insurance claim, the <a href="equipment-inventory-generator.html">Equipment Inventory</a> tracks what is where, the <a href="business-asset-register.html">Asset Register</a> records purchase dates and costs, and the <a href="estate-inventory-worksheet.html">Estate Worksheet</a> gathers accounts and debts for an executor. These five share a simple row-by-row layout and export to CSV; what differs is the columns each purpose calls for.</p>
    <h2>Fill in records at the time</h2>
    <p>A log written on the day is far more convincing than one rebuilt from memory months later. If you only change one habit, add the row when the trip, purchase, or payment happens.</p>
    <h2>These are drafts, not legal forms</h2>
    <p>States, courts, and agencies can require particular wording, witnesses, or their own official form. Check for one before you sign, especially for vehicle sales, court filings, and probate. Nothing is saved on this site, so download or print a copy before closing the page.</p>`,

  homeowner: `
    <h2>Which cost calculator do you need?</h2>
    <p>If you are choosing between two options, start with a comparison: <a href="rent-vs-buy-calculator.html">Rent vs Buy</a> for a home or <a href="lease-vs-buy-calculator.html">Lease vs Buy</a> for a vehicle. If you have already found the thing you want, use its "real cost of owning" page to see what it takes to keep it. If you own a home now, the <a href="home-maintenance-budget-calculator.html">Maintenance Budget</a> sets a yearly reserve and the <a href="property-tax-estimator.html">Property Tax Estimator</a> checks your bill.</p>
    <h2>How to get a number you can trust</h2>
    <p>The figures already in each form are placeholders that show how the tool works. They are not averages for your area. Replace the largest lines first, because one accurate insurance or boarding quote improves the total more than polishing every small entry. Good sources are a real quote, last year's bills, or an owner nearby.</p>
    <p>Next, look for the lines you left at zero. Storage, registration, and a repair reserve are the ones buyers most often skip. For anything you would use only occasionally, divide the yearly total by the number of days you expect to use it and compare that with the cost of renting.</p>
    <h2>Costs that depend on where you live</h2>
    <p>Property tax, insurance, energy prices, and vehicle fees vary widely between neighboring counties, let alone states. We do not fill those in for you. The article under each calculator explains what drives the cost and where to look up your local figure.</p>
    <h2>Splitting and planning</h2>
    <p>Three tools here are for shared or one-time costs: the <a href="roommate-expense-splitter.html">Roommate Expense Splitter</a>, the <a href="moving-cost-estimator.html">Moving Cost Estimator</a>, and the <a href="vacation-budget-planner.html">Vacation Budget Planner</a>.</p>`,

  business: `
    <h2>Which business calculator do you need?</h2>
    <p>For <strong>setting a price</strong>, freelancers should begin with the <a href="hourly-rate-calculator.html">Hourly Rate Calculator</a>, which works back from the income you need. Then use <a href="service-pricing-calculator.html">Service Pricing</a> for a repeatable service or the <a href="job-cost-calculator.html">Job Cost Calculator</a> to quote a single project with labor and materials.</p>
    <p>For <strong>checking whether a price works</strong>, the <a href="profit-margin-calculator.html">Profit Margin Calculator</a> looks at one sale and the <a href="break-even-calculator.html">Break-Even Calculator</a> looks at how many sales cover your fixed costs. For <strong>deciding what to spend on growth</strong>, compare <a href="customer-lifetime-value-calculator.html">Customer Lifetime Value</a> with <a href="lead-value-calculator.html">Lead Value</a>. For <strong>finding hidden losses</strong>, try the <a href="cost-of-missed-calls-calculator.html">Missed Calls</a> and <a href="cost-of-employee-turnover-calculator.html">Employee Turnover</a> estimates.</p>
    <h2>Margin and markup are not the same</h2>
    <p>Confusing them is an easy way to underprice. An item that costs $60 and sells for $100 has a 40% margin, because $40 is 40% of the price. The markup is about 67%, because $40 is 67% of the cost. Adding a 40% markup to $60 gives a price of $84 and a margin of only about 29%.</p>
    <h2>Use your own records</h2>
    <p>These are simple models, so the answer is only as good as the inputs. Take close rates, churn, and labor hours from your last few months of records rather than from a target. Run a pessimistic version as well, and be wary of any plan that only works with the optimistic one.</p>`,

  government: `
    <h2>Which deadline tool do you need?</h2>
    <p>For retirement, the <a href="social-security-claiming-age-calculator.html">Social Security Claiming Age Calculator</a> compares starting benefits early or late, and the <a href="rmd-calculator.html">RMD Calculator</a> estimates a required withdrawal from a retirement account. For taxes, the <a href="tax-refund-timing-estimator.html">Refund Timing Estimator</a> shows a typical processing window after the IRS accepts a return.</p>
    <p>For work, the <a href="fmla-eligibility-calculator.html">FMLA tool</a> screens the basic requirements for job-protected leave. For immigration dates, use the <a href="naturalization-residency-date-calculator.html">Naturalization Date Calculator</a> or the <a href="i94-overstay-date-calculator.html">I-94 Date Calculator</a>. For a dispute, the <a href="small-claims-deadline-calculator.html">Small Claims Deadline Calculator</a> turns a limitation period you have looked up into a target filing date.</p>
    <h2>Where the rules come from</h2>
    <p>The pages built on federal rules link to the agency that sets them: the Social Security Administration, the IRS, the Department of Labor, USCIS, or Customs and Border Protection. Rules change, so open the linked source before you act. Small claims limits and deadlines are set by each state, which is why that tool asks you to supply the period instead of guessing it.</p>
    <h2>Nifty Utilities is not a government site</h2>
    <p>We are not connected to any agency, and nothing you enter here is filed with one. The results are planning dates, not official decisions. If a date is close, or your status or benefits depend on it, confirm it with the agency or a qualified professional.</p>`,

  useful: `
    <h2>Which odd job are you doing?</h2>
    <p><strong>Getting data out of a picture:</strong> <a href="screenshot-to-csv.html">Screenshot to CSV</a> reads text and tables from an image, and the <a href="screenshot-measurement-calculator.html">Screenshot Measurement Calculator</a> estimates real-world lengths from a photo once you mark one known distance. The estimate is only fair for things on the same flat plane as your reference, photographed roughly straight on.</p>
    <p><strong>Tidying files:</strong> the <a href="filename-cleaner.html">Filename Cleaner</a> fixes names, the <a href="bulk-file-renamer.html">Bulk File Renamer</a> numbers a whole batch, and the <a href="duplicate-photo-detector.html">Duplicate Photo Detector</a> finds byte-for-byte copies. A resized or re-saved version of the same photo is a different file, so it will not be flagged.</p>
    <p><strong>Making or checking codes:</strong> use the <a href="qr-batch-generator.html">QR Batch Generator</a> for links and text, the <a href="barcode-generator.html">Barcode Generator</a> for internal labels, the <a href="upc-validator.html">UPC Validator</a> to catch a mistyped product code, and the <a href="vin-decoder.html">VIN Decoder</a> to check that a vehicle number is well formed.</p>
    <h2>Good to know before you print</h2>
    <p>A barcode you generate is not a registered product number. Retailers need a UPC from GS1, and the CODE128 labels made here suit shelves, assets, and stockrooms. Test-scan one QR code or label with the phone or scanner you will really use before printing a sheet of them.</p>
    <p>A well-formed VIN is not a clean history either. The decoder checks the number itself and cannot tell you about accidents, liens, or recalls.</p>`,

  text: `
    <h2>Which text tool do you need?</h2>
    <p><strong>Writing and editing:</strong> the <a href="word-counter.html">Word Counter</a> checks length limits, the <a href="case-converter.html">Case Converter</a> rescues a paragraph typed with caps lock on, and <a href="text-diff.html">Text Diff</a> shows which lines changed between two drafts. <a href="lorem-ipsum-generator.html">Lorem Ipsum</a> fills a layout until the real words arrive.</p>
    <p><strong>Development work:</strong> the <a href="json-formatter.html">JSON Formatter</a> points to the first syntax error, the <a href="uuid-generator.html">UUID Generator</a> makes unique IDs in bulk, and the <a href="hash-generator.html">Hash Generator</a> confirms that a download matches its published checksum.</p>
    <p><strong>Everyday jobs:</strong> the <a href="password-generator.html">Password Generator</a>, the <a href="random-picker.html">Random Picker</a> for draws and turn-taking, the <a href="signature-drawer.html">Signature Drawer</a>, and a <a href="countdown-timer.html">Timer</a> with stopwatch and Pomodoro modes.</p>
    <h2>Passwords, UUIDs, and hashes are three different things</h2>
    <p>A password must be secret and hard to guess. A UUID must be unique, but it is not meant to be secret. A hash is a fingerprint of something that already exists: the same input always gives the same result. So do not use a UUID as a password, and do not treat a plain hash of a password as safe storage. MD5 and SHA-1 are fine for spotting accidental corruption, but use SHA-256 or SHA-512 when tampering is a concern.</p>
    <h2>Save what you make</h2>
    <p>Generated passwords and signatures are not kept anywhere. Copy a password into a password manager before you leave the page, because nobody can recover it for you.</p>`,

  quizzes: `
    <h2>Which test should you take?</h2>
    <p><strong>Measured skills.</strong> The <a href="typing-speed-test.html">typing</a>, <a href="reaction-time-test.html">reaction time</a>, <a href="click-speed-test.html">click speed</a>, and <a href="memory-test.html">memory</a> tests record something you actually did. They are most useful for comparing yourself with yourself, on the same device and at a similar time of day.</p>
    <p><strong>Estimates.</strong> The <a href="iq-test.html">IQ test</a> uses original questions and an item-response scoring model, and it shows a margin of error beside the score. The <a href="color-blindness-test.html">color blindness test</a> is an informal screening that depends on your screen. Neither replaces a professional assessment.</p>
    <p><strong>Just for fun.</strong> The <a href="personality-type-test.html">personality test</a> can be a good conversation starter. The <a href="love-calculator.html">love calculator</a> and <a href="zodiac-compatibility.html">zodiac compatibility</a> pages are entertainment and measure nothing.</p>
    <h2>How to get a fair score</h2>
    <p>Do a practice run, then take the average of three attempts instead of keeping only the best. Use a real keyboard and mouse where you can, close heavy browser tabs, and avoid testing when you are tired. Phones add input delay, which matters most in the reaction test; that page detects touchscreens and adjusts for it.</p>
    <h2>What we keep</h2>
    <p>Your answers and scores are not sent to us. The typing test can remember your recent runs in your own browser so you can see progress, and clearing your browser data removes them.</p>`,

  "typing-games": `
    <h2>Which typing game should you play?</h2>
    <p><strong>Still looking at the keyboard?</strong> Start with <a href="key-trainer.html">Key Trainer</a>. It shows the target key on a keyboard map and begins with the home row only. Then move to <a href="balloon-pop.html">Balloon Pop</a>, which uses lowercase letters across the whole alphabet at a gentle starting pace.</p>
    <p><strong>Know the letters but type slowly?</strong> Play <a href="falling-letters.html">Falling Letters</a>, which mixes in capitals from level two and so makes you practice Shift. Use <a href="musical-typing.html">Musical Typing</a> when you want practice without a clock.</p>
    <p><strong>Ready for whole words?</strong> <a href="word-sprint.html">Word Sprint</a> gives you 60 seconds and a words-per-minute figure. <a href="word-cannon.html">Word Cannon</a> uses words of six letters or more and adds the pressure of choosing which one to save first. <a href="key-memory.html">Key Memory</a> is a break from speed: it trains recall of a sequence, not pace.</p>
    <h2>A ten-minute practice plan</h2>
    <p>Play two rounds of Key Trainer and aim for accuracy above 95% before you think about speed. Follow with three rounds of Falling Letters or Balloon Pop, then two of Word Sprint, and write down the WPM. Once a week, take the full <a href="../quizzes/typing-speed-test.html">typing speed test</a> as your real measurement, because single words are easier than sentences with punctuation.</p>
    <h2>Playing on a phone</h2>
    <p>The games show on-screen keys on touch devices so that you can still play. Learning to touch type needs a physical keyboard, though, since the skill lies in finding keys by feel.</p>`
};
