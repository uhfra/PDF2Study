# Import three biology cards into Anki

Tested with Anki Desktop 26.11 on Windows in an empty profile.

1. Open a fresh copy of the [four-card sample](https://pdf2study.fitpier2.chatgpt.site/#review). On **Card 3** (stomata, page 2), replace the front with `Qual è il ruolo degli stomi?` and the back with `Regolano gli scambi gassosi.` Leave the page number out.
2. Uncheck **Card 4** (roots). When you see **3 / 4 selected**, choose **Download TSV**.
3. In Anki, choose **File → Import** and open `PDF2Study.tsv`. Set **Field separator** to **Tab** if needed. Each row is a note, with one tab between the question and answer. Check that the preview has three rows and two columns, and that `è` looks right.
4. Leave **Allow HTML in fields** off for plain text. Select the **Basic** note type and your destination deck. Under **Field mapping**, map column 1 to **Front**, column 2 to **Back** and leave **Tags** empty. Choose **Import**.

In an empty profile you should get **3 new notes and 3 cards**. Check the last one in **Browse**.

| Front | Back |
| --- | --- |
| Qual è il ruolo degli stomi? | Regolano gli scambi gassosi. (p. 2) |

PDF2Study appends the page reference to the answer. It stays in the second column. The roots card should be absent.

If you import the same unchanged file again with the default matching options, Anki skips the three existing notes.
