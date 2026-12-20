# SkillCheck

A browser-based resume keyword checker built with **HTML, CSS and JavaScript**. Paste a resume and a job description to see which listed skills appear in both, then inspect the first resume line that mentions each match.

![SkillCheck showing the sample Java internship comparison](preview.png)

## Run locally

Download the project, extract the files and open `index.html` in a browser. Keep `style.css` and `script.js` in the same folder. No installation, API key or server is required.

Select **Try example** to compare a student management project with a Java internship. The example matches Java, Spring Boot and SQL. Git and Docker are missing, so the coverage is **3 out of 5 (60%)**.

## How it works

1. Find distinct skills from a predefined list in the job description.
2. Search resume lines for each skill using case-insensitive regular expressions. Word boundaries keep Java separate from JavaScript.
3. Display matching lines, missing keywords and the percentage of recognized job skills that appear in the resume.
4. Use **Print / Save PDF** to keep a copy of the report.

The checker processes pasted text locally. It makes no external requests. Use fictional data for public demonstrations.

## Manual checks

| Resume | Job description | Expected result |
| --- | --- | --- |
| JavaScript | Java | 0% |
| Java, SQL | JAVA, Java, SQL | 100% |
| C++ | C, C++, C# | 33% |
| GitHub, MySQL | Git, SQL | 0% |
| Python | No recognized keywords | Message instead of a score |

## Scope

This is a rule-based text comparison. It cannot assess proficiency, interpret negation or infer experience. Each recognized skill has equal weight. Unsupported terms are excluded from the calculation. To add more terms, edit the `skills` array in `script.js`.
