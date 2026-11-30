<div align="center">
  <img src="src/app/icon.svg" alt="Penny, the GoldenScholarship mascot" width="96" height="96" />

  <h1>GoldenScholarship</h1>

  <p><b>The scholarships worth applying to.</b><br />
  A free, open directory of the scholarships US colleges give their own students,<br />
  plus the ones open to students at any school. No account, no sponsored listings.</p>

  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js%2016-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" />
  <img alt="React 19" src="https://img.shields.io/badge/React%2019-20232a?style=for-the-badge&logo=react&logoColor=61dafb" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind%20CSS%204-0f172a?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8" />
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-1c1c1c?style=for-the-badge&logo=supabase&logoColor=3ecf8e" />
  <img alt="PostHog" src="https://img.shields.io/badge/PostHog-1d4aff?style=for-the-badge&logo=posthog&logoColor=white" />
  <img alt="Vercel" src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" />

  <p>
    <a href="https://goldenscholarship.com"><b>Use the site</b></a> ·
    <a href="directory/README.md">Browse by school</a> ·
    <a href="directory/any-school.md">Open to any school</a> ·
    <a href="data/scholarships.csv">Download the data</a> ·
    <a href="../../issues/new">Report a problem</a>
  </p>

  <table>
    <tr>
      <td align="center"><b>151,331</b><br /><sub>scholarships</sub></td>
      <td align="center"><b>2,258</b><br /><sub>schools</sub></td>
      <td align="center"><b>11,964</b><br /><sub>foundations</sub></td>
      <td align="center"><b>55,744</b><br /><sub>open right now</sub></td>
    </tr>
  </table>

  <sub>Listings updated Nov 30, 2026. This page, the directory and the spreadsheet are rebuilt from the database every day.</sub>
</div>

## Contents

- [Why this exists](#why-this-exists)
- [What you get](#what-you-get)
- [Closing soon](#closing-soon)
- [How it works](#how-it-works)
- [Tech stack](#tech-stack)
- [Run it yourself](#run-it-yourself)
- [Project layout](#project-layout)
- [Contributing](#contributing)

## Why this exists

Most scholarship sites list the same national awards under every school's name. The ones you can actually win are usually smaller and closer to home: a department award, a donor fund, a local foundation. They sit on pages nobody links to, inside a school's application portal, or in a foundation's tax filing.

GoldenScholarship collects those into one list, with deadlines, amounts and a direct link to the official page for each one.

## What you get

- **Your school's own scholarships.** Type a school and see what it gives out, with its own awards listed first.
- **Scholarships open to any school.** 32,984 from community foundations and organizations.
- **Filters that hide what you can't apply for.** Five quick questions (year, field, GPA, need, and anything else about you) remove the ones that don't fit. Requirements we can't check are shown as labels on the listing.
- **No account.** Answers stay in your browser. Leaving an email for updates is optional.
- **No sponsored listings.** Nothing is ranked by who paid.
- **Open data.** Every listing is in [one spreadsheet](data/scholarships.csv) and in the [directory](directory/README.md) in this repository.
- **Readable by search engines and AI assistants.** Each scholarship has its own page with structured data, and the site publishes `llms.txt` files and sitemaps.

## Closing soon

<details open>
<summary><b>At a school</b> (soonest 100 deadlines, at most three per school)</summary>

| Scholarship | School | Amount | Deadline |
| --- | --- | --- | --- |
| [Dr. Charles Traina Memorial Scholarship Fund](https://stjohns.academicworks.com/opportunities/13631) | [St. John's University-New York](directory/NY/st-john-s-university-new-york-195809.md) |  | Dec 1, 2026 |
| [Steven and Ellen DeSanctis Scholarship](https://stjohns.academicworks.com/opportunities/13754) | [St. John's University-New York](directory/NY/st-john-s-university-new-york-195809.md) |  | Dec 1, 2026 |
| [Prentis Ellis Scholarship](https://parisjc.academicworks.com/opportunities/655) | [Paris Junior College](directory/TX/paris-junior-college-227401.md) |  | Dec 1, 2026 |
| [Geraldine Toon Clifford Scholarship](https://parisjc.academicworks.com/opportunities/391) | [Paris Junior College](directory/TX/paris-junior-college-227401.md) |  | Dec 1, 2026 |
| [R.J. Mitchell Math & Science Endowed Schoalrship](https://uhv.academicworks.com/opportunities/1559) | [University of Houston-Victoria](directory/TX/university-of-houston-victoria-225502.md) |  | Dec 1, 2026 |
| [Shelby Jane Bays Memorial Scholarship](https://ecok.academicworks.com/opportunities/6434) | [East Central University](directory/OK/east-central-university-207041.md) |  | Dec 1, 2026 |
| [Jared M. Lamb Scholarship](https://ecok.academicworks.com/opportunities/6143) | [East Central University](directory/OK/east-central-university-207041.md) |  | Dec 1, 2026 |
| [David R. Wilkes Scholarship Fund](https://stjohns.academicworks.com/opportunities/13135) | [St. John's University-New York](directory/NY/st-john-s-university-new-york-195809.md) |  | Dec 1, 2026 |
| [Giannaris Family Scholarship](https://hagerstowncc.academicworks.com/opportunities/12487) | [Hagerstown Community College](directory/MD/hagerstown-community-college-162690.md) |  | Dec 1, 2026 |
| [Ralph D. Hochstetter Fund II](https://buffalo.academicworks.com/opportunities/23832) | [University at Buffalo](directory/NY/university-at-buffalo-196088.md) |  | Dec 1, 2026 |
| [Debbie Myers Scholarship](https://hagerstowncc.academicworks.com/opportunities/12580) | [Hagerstown Community College](directory/MD/hagerstown-community-college-162690.md) |  | Dec 1, 2026 |
| [James Saied Band Scholarship](https://ecok.academicworks.com/opportunities/877) | [East Central University](directory/OK/east-central-university-207041.md) |  | Dec 1, 2026 |
| [Hcc Alumni Association Scholarship](https://hagerstowncc.academicworks.com/opportunities/12403) | [Hagerstown Community College](directory/MD/hagerstown-community-college-162690.md) |  | Dec 1, 2026 |
| [The Peace Scholarship](https://neiu.academicworks.com/opportunities/2701) | [Northeastern Illinois University](directory/IL/northeastern-illinois-university-147776.md) | $2,900 | Dec 1, 2026 |
| [Great Salt Lake Scholarship](https://financialaid.utah.edu/types-of-aid/scholarships/freshman/great-salt-lake-scholarship.php) | [University of Utah](directory/UT/university-of-utah-230764.md) | $3,000 | Dec 1, 2026 |
| [Details On the Centennial Center Leadership Scholarship](https://www.hws.edu/admissions/tuition-scholarships-and-aid/centennial-center-leadership-scholarship.aspx) | [Hobart William Smith Colleges](directory/NY/hobart-william-smith-colleges-191630.md) | $10,000 | Dec 1, 2026 |
| [Amelia J. Bargar Scholarship](https://buffalo.academicworks.com/opportunities/23912) | [University at Buffalo](directory/NY/university-at-buffalo-196088.md) |  | Dec 1, 2026 |
| [Air Force ROTC Scholarships](https://www.wilkes.edu/admissions/financial-aid/scholarships.aspx) | [Wilkes University](directory/PA/wilkes-university-216931.md) |  | Dec 1, 2026 |
| [Art and music scholarships](https://www.wsc.edu/scholarships/freshman-scholarships/3) | [Wayne State College](directory/NE/wayne-state-college-181783.md) |  | Dec 1, 2026 |
| [Harvey Lynn & Patsy Milton Scholarship](https://parisjc.academicworks.com/opportunities/397) | [Paris Junior College](directory/TX/paris-junior-college-227401.md) |  | Dec 1, 2026 |
| [Art Scholarships](https://www.usd.edu/Academics/Colleges-and-Schools/college-of-fine-arts/Department-of-Art/Art-Scholarships) | [University of South Dakota](directory/SD/university-of-south-dakota-219471.md) |  | Dec 1, 2026 |
| [Crabtree Diversity of Thought Sales Scholarship](https://salisbury.academicworks.com/opportunities/5959) | [Salisbury University](directory/MD/salisbury-university-163851.md) | $2,500 | Dec 1, 2026 |
| [Terry Foundation ® Scholarship for First Time in College Students](https://www.depts.ttu.edu/scholarships/terrys/) | [Texas Tech University](directory/TX/texas-tech-university-229115.md) |  | Dec 1, 2026 |
| [George K. Fraley Scholarship Fund](https://buffalo.academicworks.com/opportunities/25953) | [University at Buffalo](directory/NY/university-at-buffalo-196088.md) |  | Dec 1, 2026 |
| [Nursing scholarship](https://www.bluffton.edu/nursing/scholarship.aspx) | [Bluffton University](directory/OH/bluffton-university-201371.md) | $5,000 | Dec 1, 2026 |
| [Boren Scholarships/Fellowships](https://iris.wisc.edu/funding/students/boren/) | [University of Wisconsin-Madison](directory/WI/university-of-wisconsin-madison-240444.md) | $30,000 | Dec 1, 2026 |
| [K-State Salina Competitive Scholarships](https://www.salina.k-state.edu/admissions/tuition-scholarships-financial-aid/scholarships/salina-competitive/) | [Kansas State University](directory/KS/kansas-state-university-155399.md) | $25,000 | Dec 1, 2026 |
| [Permalink for Key Club Scholarship](https://www.sfa.msstate.edu/scholarships/details/key-club-scholarship) | [Mississippi State University](directory/MS/mississippi-state-university-176080.md) | $250 | Dec 1, 2026 |
| [Drug Rehab USA - Mental Health Scholarship](https://www.cerrocoso.edu/enrollment-aid/scholarships/) | [Cerro Coso Community College](directory/CA/cerro-coso-community-college-111896.md) | $2,000 | Dec 1, 2026 |
| [This award is open to participants in the COLA](https://utexas.scholarships.ngwebsolutions.com/Scholarships/Search) | [The University of Texas at Austin](directory/TX/university-of-texas-at-austin-228778.md) |  | Dec 1, 2026 |
| [Uwsp Foundation Scholarships](https://www.uwsp.edu/wausau/wausau-scholarships/) | [University of Wisconsin-Stevens Point](directory/WI/university-of-wisconsin-stevens-point-240480.md) |  | Dec 1, 2026 |
| [Visit Grant](https://www.tiffin.edu/admissions/financial-aid/grants-scholarships/) | [Tiffin University](directory/OH/tiffin-university-206048.md) | $500–$1,000 | Dec 1, 2026 |
| [COLA: Bologna Summer Program Scholarship](https://utexas.scholarships.ngwebsolutions.com/Scholarships/Search) | [The University of Texas at Austin](directory/TX/university-of-texas-at-austin-228778.md) |  | Dec 1, 2026 |
| [Texas A&M University-Victoria Staff Council Scholarship](https://uhv.academicworks.com/opportunities/1554) | [University of Houston-Victoria](directory/TX/university-of-houston-victoria-225502.md) | $500 | Dec 1, 2026 |
| [CMU Scholarships](https://www.cmich.edu/undergraduate/cost-aid-scholarships/scholarships) | [Central Michigan University](directory/MI/central-michigan-university-169248.md) | $5,500 | Dec 1, 2026 |
| [SMART Scholarship](https://www.atu.edu/scholarships/smart/) | [Arkansas Tech University](directory/AR/arkansas-tech-university-106467.md) | $15,000 | Dec 1, 2026 |
| [Ruth McGaffey Scholarship](https://uwm.academicworks.com/opportunities/23622) | [University of Wisconsin-Milwaukee](directory/WI/university-of-wisconsin-milwaukee-240453.md) | $5,000 | Dec 1, 2026 |
| [HeySunday Eco-Warriors Scholarship](https://www.lsua.edu/admissions/scholarships/) | [Louisiana State University-Alexandria](directory/LA/louisiana-state-university-alexandria-159382.md) | $1,000 | Dec 1, 2026 |
| [Bob and Lee Zawadzki Endowed Scholarship](https://uhv.academicworks.com/opportunities/1894) | [University of Houston-Victoria](directory/TX/university-of-houston-victoria-225502.md) |  | Dec 1, 2026 |
| [Presidential Scholarship (Full Tuition)](https://www.kings.edu/cost-aid/types-of-aid/scholarships.html) | [King's College](directory/PA/king-s-college-213321.md) |  | Dec 1, 2026 |
| [Honors Research Funding Award](https://isu.academicworks.com/opportunities/25702) | [Idaho State University](directory/ID/idaho-state-university-142276.md) |  | Dec 1, 2026 |
| [STM Scholarship](https://www.uu.edu/admissions/financial-aid/scholarships/details/) | [Union University](directory/TN/union-university-221971.md) | $2,000 | Dec 1, 2026 |
| [Two-Year College Transfer Grant - Fall Semester](https://jmu.academicworks.com/opportunities/17152) | [James Madison University](directory/VA/james-madison-university-232423.md) |  | Dec 1, 2026 |
| [Success and Innovation Scholarship](https://jscc.edu/costs-and-aid/types-of-aid/scholarships/) | [Jackson State Community College](directory/TN/jackson-state-community-college-220400.md) |  | Dec 1, 2026 |
| [David Coon Memorial Scholarship](https://eiu.academicworks.com/opportunities/20870) | [Eastern Illinois University](directory/IL/eastern-illinois-university-144892.md) |  | Dec 1, 2026 |
| [SMART Scholarship](https://und.edu/academics/national-scholarships/research.html) | [University of North Dakota](directory/ND/university-of-north-dakota-200280.md) | $41,000 | Dec 1, 2026 |
| [Changemaker Engagement Endowment for the Center for Multicultural Student Services](https://jmu.academicworks.com/opportunities/16128) | [James Madison University](directory/VA/james-madison-university-232423.md) |  | Dec 1, 2026 |
| [Goodnight Scholarships](https://goodnight.ncsu.edu/first-year/) | [North Carolina State University at Raleigh](directory/NC/north-carolina-state-university-at-raleigh-199193.md) | $25,000 | Dec 1, 2026 |
| [DeSales Scholarships for Undergraduate Students](https://www.desales.edu/cost-aid-scholarships/scholarships) | [DeSales University](directory/PA/desales-university-210739.md) | $8,000 | Dec 1, 2026 |
| [Pearl I. Young Scholarship](https://ndspacegrant.und.edu/college-students/scholarships/pearl-i-young.html) | [University of North Dakota](directory/ND/university-of-north-dakota-200280.md) | $2,500 | Dec 1, 2026 |
| [Cornelius Vanderbilt Scholarship Program](https://www.vanderbilt.edu/scholarships/signature/) | [Vanderbilt University](directory/TN/vanderbilt-university-221999.md) |  | Dec 1, 2026 |
| [OWU Referral Award](https://www.owu.edu/admission/financial-aid-scholarships-tuition/first-year-students/merit-scholarships-awards/) | [Ohio Wesleyan University](directory/OH/ohio-wesleyan-university-204909.md) | $4,000 | Dec 1, 2026 |
| [Presidential Scholarship](https://www.bu.edu/admissions/tuition-aid/scholarships-financial-aid/first-year-merit/) | [Boston University](directory/MA/boston-university-164988.md) |  | Dec 1, 2026 |
| [Horatio Alger Denny Sanford Scholarship](https://www.augie.edu/admission-financial-aid/financial-aid-costs-scholarships/need-based-financial-aid) | [Augustana University](directory/SD/augustana-university-219000.md) | $25,000 | Dec 1, 2026 |
| [The Lawrence Dana Pinkham Study Abroad Scholarship](https://umass.academicworks.com/opportunities/26671) | [University of Massachusetts-Amherst](directory/MA/university-of-massachusetts-amherst-166629.md) | $1,000 | Dec 1, 2026 |
| [Jimmy P. Ferris Family Ring Scholarship](https://shsu.academicworks.com/opportunities/48417) | [Sam Houston State University](directory/TX/sam-houston-state-university-227881.md) | $2,000 | Dec 1, 2026 |
| [College Board National Recognition Program Scholarship Application](https://msstate.academicworks.com/opportunities/97443) | [Mississippi State University](directory/MS/mississippi-state-university-176080.md) | $5,000–$10,000 | Dec 1, 2026 |
| [Pearl I. Young Distinguished Scholarship](https://ndspacegrant.und.edu/college-students/scholarships/pearl-i-young.html) | [University of North Dakota](directory/ND/university-of-north-dakota-200280.md) | $2,500 | Dec 1, 2026 |
| [Undergraduate Research, Scholarly and Creative Activity Scholarship](https://uwplatt.academicworks.com/opportunities/11660) | [University of Wisconsin-Platteville](directory/WI/university-of-wisconsin-platteville-240462.md) | $1,000 | Dec 1, 2026 |
| [Key Club Scholarship](https://msstate.academicworks.com/opportunities/95740) | [Mississippi State University](directory/MS/mississippi-state-university-176080.md) |  | Dec 1, 2026 |
| [MIT Scholars](https://vt.academicworks.com/opportunities/66663) | [Virginia Polytechnic Institute and State University](directory/VA/virginia-polytechnic-institute-and-state-university-233921.md) | $2,000 | Dec 1, 2026 |
| [Harolyn Atwater Torain Leadership Scholarship](https://www.usi.edu/financial-aid/manage-your-aid/scholarship-guidelines/harolyn-atwater-torain-leadership-scholarship) | [University of Southern Indiana](directory/IN/university-of-southern-indiana-151306.md) | $5,000 | Dec 1, 2026 |
| [Ignatian Scholarship](https://www.loyno.edu/admissions/tuition-financial-aid/scholarships) | [Loyola University New Orleans](directory/LA/loyola-university-new-orleans-159656.md) |  | Dec 1, 2026 |
| [Study Away/Study Abroad Endowment in the College of Education](https://jmu.academicworks.com/opportunities/16904) | [James Madison University](directory/VA/james-madison-university-232423.md) | $1,000 | Dec 1, 2026 |
| [Tuition Exchange Scholarships at Member Institutions](https://sfs.temple.edu/financial-aid-types/scholarships/scholarship-opportunities-temple/new-incoming-students/tuition-exchange-scholarships) | [Temple University](directory/PA/temple-university-216339.md) |  | Dec 1, 2026 |
| [Melanson, Philip H. Memorial Scholarship - Graduate](https://umassd.scholarships.ngwebsolutions.com/Scholarships/Search) | [University of Massachusetts-Dartmouth](directory/MA/university-of-massachusetts-dartmouth-167987.md) |  | Dec 1, 2026 |
| [Southern Experience Scholarship](https://www.flsouthern.edu/admissions-and-aid/undergraduate/financial-aid/scholarships/southern-experience-scholarship.html) | [Florida Southern College](directory/FL/florida-southern-college-134079.md) | $2,000 | Dec 1, 2026 |
| [3-Way Match Scholarship](https://catalog.swau.edu/3way-match-scholarship) | [Southwestern Adventist University](directory/TX/southwestern-adventist-university-228468.md) | $500 | Dec 1, 2026 |
| [John Paul Jones Scholarship](https://uwm.academicworks.com/opportunities/24868) | [University of Wisconsin-Milwaukee](directory/WI/university-of-wisconsin-milwaukee-240453.md) | $500 | Dec 1, 2026 |
| [John R. Johnson Scholarship](https://uwm.academicworks.com/opportunities/25012) | [University of Wisconsin-Milwaukee](directory/WI/university-of-wisconsin-milwaukee-240453.md) | $850 | Dec 1, 2026 |
| [Traditional Student Merit Scholarships](https://www.msj.edu/tuition-aid/financial-aid-grants-loans-scholarships/scholarships/index.html) | [Mount St. Joseph University](directory/OH/mount-st-joseph-university-204200.md) |  | Dec 1, 2026 |
| [Jesuit Community Scholarship](https://www.slu.edu/financial-aid/types-of-aid/scholarships.php) | [Saint Louis University](directory/MO/saint-louis-university-179159.md) | $5,000 | Dec 1, 2026 |
| [Boren Awards](https://iris.wisc.edu/funding/students/boren/) | [University of Wisconsin-Madison](directory/WI/university-of-wisconsin-madison-240444.md) | $30,000 | Dec 1, 2026 |
| [Entering Freshman Scholarships](https://www.utrgv.edu/scholarships/freshman-scholarships/index.htm) | [The University of Texas Rio Grande Valley](directory/TX/university-of-texas-rio-grande-valley-227368.md) |  | Dec 1, 2026 |
| [Kate Neal Kinley Memorial Fellowship](https://faa.illinois.edu/research/research-funding-resources/kate-neal-kinley-memorial-fellowship/) | [University of Illinois Urbana-Champaign](directory/IL/university-of-illinois-urbana-champaign-145637.md) | $20,000 | Dec 1, 2026 |
| [Provost's Scholarship](https://financialaid.utah.edu/types-of-aid/scholarships/freshman/provosts-scholarship.php) | [University of Utah](directory/UT/university-of-utah-230764.md) | $8,000 | Dec 1, 2026 |
| [Look Twice, Save A Life Scholarship](https://www.uaa.alaska.edu/students/financial-aid/types-of-aid/scholarships/) | [University of Alaska Anchorage](directory/AK/university-of-alaska-anchorage-102553.md) |  | Dec 1, 2026 |
| [Art major scholarships](https://www.bluffton.edu/art/scholarships/index.aspx) | [Bluffton University](directory/OH/bluffton-university-201371.md) | $2,000 | Dec 1, 2026 |
| [Centenary United Methodist Church - Spring 2016](https://allegany.academicworks.com/opportunities/5416) | [Allegany College of Maryland](directory/MD/allegany-college-of-maryland-161688.md) | $750 | Dec 1, 2026 |
| [Seminary Merit Scholarship](https://www.bethel.edu/seminary/financial-aid/types/scholarships/) | [Bethel University](directory/MN/bethel-university-173160.md) | $3,000 | Dec 1, 2026 |
| [Spring NDSU Green and Gold](https://ndsu.academicworks.com/opportunities/39157) | [North Dakota State University-Main Campus](directory/ND/north-dakota-state-university-main-campus-200332.md) |  | Dec 1, 2026 |
| [Heinz Ahlmeyer, Jr. Emergency Scholarship for Veterans and Returning Military](https://newpaltz.academicworks.com/opportunities/8411) | [State University of New York at New Paltz](directory/NY/state-university-of-new-york-at-new-paltz-196176.md) |  | Dec 1, 2026 |
| [Education Abroad Grants](https://honors.uky.edu/opportunities/scholarships-grants-and-awards) | [University of Kentucky](directory/KY/university-of-kentucky-157085.md) | $2,000 | Dec 1, 2026 |
| [COLA: Language and Culture in Santander Scholarship](https://utexas.scholarships.ngwebsolutions.com/Scholarships/Search) | [The University of Texas at Austin](directory/TX/university-of-texas-at-austin-228778.md) |  | Dec 1, 2026 |
| [Atlantic's Annual Full-Tuition Award](https://atlanticactingschool.org/admissions/scholarships/) | [Atlantic Acting School](directory/NY/atlantic-acting-school-499866.md) | $4,000 | Dec 1, 2026 |
| [Barbara Willey Endowment For International Studies Scholarship Fund](https://plymouth.academicworks.com/opportunities/5259) | [Plymouth State University](directory/NH/plymouth-state-university-183080.md) |  | Dec 1, 2026 |
| [Insurance Providers - Look Twice, Save A Life Scholarship (Annual Scholarship)](https://www.mckendree.edu/offices/financial-aid/undergraduate/first-year/additional-scholarships.php) | [McKendree University](directory/IL/mckendree-university-147013.md) |  | Dec 1, 2026 |
| [Academy (El Paso, Texas) or St. Mary's Academy (Denver, Colorado). Three scholarships](https://www.webster.edu/scholarship-applications.php) | [Webster University](directory/MO/webster-university-179894.md) | $15,000 | Dec 1, 2026 |
| [ANSWER Scholarship](https://answerscholarship.org/) | [Central Piedmont Community College](directory/NC/central-piedmont-community-college-198260.md) | $5,500 | Dec 1, 2026 |
| [AnBryce Scholarship](https://www.law.nyu.edu/financialaid/jdscholarships/anbryce) | [New York University](directory/NY/new-york-university-193900.md) | $600 | Dec 1, 2026 |
| [Completing the Dream Scholarship](https://holmescc.edu/financial-aid/grants-scholarships-2/) | [Holmes Community College](directory/MS/holmes-community-college-175810.md) | $2,500 | Dec 1, 2026 |
| [Sigrid Haugstad Woodward Thornby Student Teacher Scholarship](https://montana.academicworks.com/opportunities/28848) | [Montana State University](directory/MT/montana-state-university-180461.md) |  | Dec 1, 2026 |
| [OI-Fort Ticonderoga Short-Term Visiting Fellowships](https://oieahc.wm.edu/fellowships/predoctoral/omohundro-institute-fort-ticonderoga-short-term-visiting-fellowships/) | [William & Mary](directory/VA/william-and-mary-231624.md) | $2,500 | Dec 1, 2026 |
| [Matelich Scholarship](https://www.pugetsound.edu/student-financial-services-current-undergraduate-students/scholarships-grants/scholarships/incoming) | [University of Puget Sound](directory/WA/university-of-puget-sound-236328.md) |  | Dec 1, 2026 |
| [Ecumenical Scholarship](https://utsnyc.edu/admissions/financial-aid/ecumenical-scholarship/) | [Union Theological Seminary in the City of New York](directory/NY/union-theological-seminary-in-the-city-of-new-york-196884.md) |  | Dec 1, 2026 |
| [Presidential Fellows Scholarship](https://miamioh.edu/admission-aid/majors-minors-programs/honors-programs/presidential-fellows-program.html) | [Miami University-Oxford](directory/OH/miami-university-oxford-204024.md) |  | Dec 1, 2026 |
| [Spring Bison Merit](https://ndsu.academicworks.com/opportunities/39162) | [North Dakota State University-Main Campus](directory/ND/north-dakota-state-university-main-campus-200332.md) |  | Dec 1, 2026 |
| [Rural King Online Scholarship](https://eiu.academicworks.com/opportunities/21471) | [Eastern Illinois University](directory/IL/eastern-illinois-university-144892.md) | $2,000 | Dec 1, 2026 |
| [Look Twice, Save A Life Scholarship](https://www.uaa.alaska.edu/students/financial-aid/types-of-aid/scholarships/index) | [University of Alaska System of Higher Education](directory/AK/university-of-alaska-system-of-higher-education-103529.md) |  | Dec 1, 2026 |
| [Billiken Scholarship](https://www.slu.edu/financial-aid/types-of-aid/scholarships.php) | [Saint Louis University](directory/MO/saint-louis-university-179159.md) | $15,500 | Dec 1, 2026 |

</details>

<details>
<summary><b>Open to any school</b></summary>

| Scholarship | From | Amount | Deadline |
| --- | --- | --- | --- |
| [Breeder's Choice Gelbvieh Bull Futurity Scholarship](https://gelbvieh.org/juniors/scholarships) | American Gelbvieh Foundation | $1,000 | Dec 1, 2026 |
| [FAEMSE EMT and Paramedic Scholarship](https://www.faemsefoundation.org/index.html) | Florida Association of EMS Educators Foundation | $500 | Dec 1, 2026 |
| [Ronald V. Dellums Memorial SMART Scholarship](https://www.smartscholarship.org/smart?id=kb_article&sys_id=5eb87d811b1f6d504e7ba820f54bcbf7) | United States Department of Defense (DoD) | $46,000 | Dec 1, 2026 |
| [Glick-Zedak Scholarship](https://www.akroncf.org/students/) | Akron Community Foundation |  | Dec 1, 2026 |
| [Presidential Scholarship](https://www.neiu.edu/financial-aid/university-and-private-scholarship-opportunities) | Northeastern Illinois University Foundation | $60,000 | Dec 1, 2026 |
| Phyllis J Mcguire Charitable Foundation | Phyllis J Mcguire Charitable Foundation |  | Dec 1, 2026 |
| [Out-of-state and international freshman merit scholarships](https://admissions.ku.edu/afford/scholarships) | University of Kansas Center for Research Inc | $64,000 | Dec 1, 2026 |
| [Military Child of the Year Award](https://operationhomefront.org/military-child-of-the-year/) | Operation Homefront | $10,000 | Dec 1, 2026 |
| [Mary Szczepanski "Never Give Up" Scholarship Program](https://msscholarship.org/) | Mary J. Szczepanski MS Scholarship Foundation | $500 | Dec 1, 2026 |
| [Alpha Delta Kappa Xi Education Scholarship](https://cfnil.org/students/scholarships) | Community Foundation of Northern Illinois |  | Dec 1, 2026 |
| [K-State Salina Competitive Scholarships](https://www.communityfoundation.us/scholarships-other-opportunities.cfm) | The Community Foundation of Dickinson County Inc |  | Dec 1, 2026 |
| [Rudd Scholarship](https://www.emporia.edu/admissions-costs/admissions-and-costs/scholarships/rudd-scholarship/) | Emporia State University Foundation |  | Dec 1, 2026 |
| [San Diego Chapter Antique Airplane Association Maintenance Training Scholarship](https://www.aaasdc.org/scholarship-program-info.html) | Antique Airplane Association-San Diego Chapter |  | Dec 1, 2026 |
| William G Davis Charitable Trust # -7 | William G Davis Charitable Trust # -7 |  | Dec 1, 2026 |
| [BigFuture Scholarships Official Rules](https://bigfuture.collegeboard.org/pay-for-college/bigfuture-scholarships/official-rules-class-2027) | College Board | $40,000 | Dec 1, 2026 |
| [Ron Brown Scholarship](https://www.bartlesvillescholars.org/scholarship-lookup) | Young Scholars of Bartlesville Inc | $10,000 | Dec 1, 2026 |
| [RRLC Scholarships](https://www.rrlc.net/copy-of-about) | Redwood Region Logging Conference | $1,000 | Dec 1, 2026 |
| [Gerstenkorn Scholarship](https://bartlesvillecf.org/scholarships/gerstenkorn-scholarship/) | Young Scholars of Bartlesville Inc | $5,000 | Dec 1, 2026 |
| [Shining STAR Scholarship](https://gostar.org/scholarships/) | South Texas Agricultural Roundup |  | Dec 1, 2026 |
| [Einar and Eva Lund Haugen Memorial Scholarship](https://scandinavianstudy.org/awards-fellowships/haugen-scholarship/) | Norwegian-American Historical Society | $3,000 | Dec 1, 2026 |
| [Realtor® Member Scholarships](https://gmaronline.com/scholarships) | Greater Metropolitan Assoc of Realtors |  | Dec 1, 2026 |
| [Barbara Lotze Scholarship](https://www.aapt.org/Programs/grants/lotze.cfm) | American Association of Physics Teachers (AAPT) | $3,000 | Dec 1, 2026 |
| [Eastern Area Links Finish Line Scholarship](https://tmcf.org/open-scholarships/2026-2027-tmcf-eastern-area-links-finish-line-scholarship/) | TMCF \| Eastern Area Links | $1,500 | Dec 1, 2026 |
| [Hanlon Family Scholarship Fund](https://www.akroncf.org/students/) | Akron Community Foundation |  | Dec 1, 2026 |
| [Kansas City Scholarship Program](https://thenextstepstl.org/scholarships/kc/) | The Next Step |  | Dec 1, 2026 |
| [Leandro Rizzuto Scholarship](https://columbuscitizens.org/scholarships/leandro-rizzuto-scholarship/) | Columbus Citizens Foundation |  | Dec 1, 2026 |
| The Ralph and Donna Korte Family Charitable Foundation | The Ralph and Donna Korte Family Charitable Foundation |  | Dec 1, 2026 |
| Mcdavid Foundation | Mcdavid Foundation |  | Dec 1, 2026 |
| Harris Raymond J Pers Scholarship | Harris Raymond J Pers |  | Dec 1, 2026 |
| Alfred J Loser Memorial Scholarship Fund | Alfred J Loser Memorial Scholarship Fund |  | Dec 1, 2026 |
| [Thomas B. McDowell Memorial Scholarship](https://cfsga.net/our-scholarships/) | Community Foundation of South Georgia Inc |  | Dec 1, 2026 |
| [Educational Scholarships](https://paoes.org/scholarships/) | Grand Chapter of Pennsylvania Order of the Eastern Star Inc |  | Dec 1, 2026 |
| [Jim Gulmi Genesco Employee Scholarship Fund (USA)](https://www.cfmt.org/scholarships/genesco-scholarship-fund/) | Community Foundation of Middle Tennessee |  | Dec 1, 2026 |
| [Educational Scholarships Purpose](https://www.wshja.org/scholarships) | Washington State Hunters & Jumpers Association | $750 | Dec 1, 2026 |
| [Secondary Success and Beyond Scholarship](https://cfnil.org/students/scholarships/secondary-success-and-beyond-scholarship) | Community Foundation of Northern Illinois |  | Dec 1, 2026 |
| [Golden Apple Scholars](https://www.goldenapple.org/apply) | Golden Apple | $23,000 | Dec 1, 2026 |
| Phil and Susan Smith Family Foundation Inc | Phil and Susan Smith Family Foundation Inc |  | Dec 1, 2026 |
| [Nursing Student Scholarship](https://www.courseyenterprises.com/scholarships) | Coursey Enterprises | $250 | Dec 1, 2026 |
| [TMCF Gap Completion Scholarships](https://langston.edu/popups/open-scholarships/) | TMCF |  | Dec 1, 2026 |
| [Dian and Harlan Stai Honors Access Scholarship](https://www.sallie.com/scholarships/scholly/dian-and-harlan-stai-honors-access-scholarship) | Nitro | $2,000 | Dec 1, 2026 |

[All 32,984 open to any school →](directory/any-school.md)

</details>

<details>
<summary><b>Schools with the most open right now</b></summary>

| School | State | Open |
| --- | --- | ---: |
| [The University of Alabama](directory/AL/university-of-alabama-100751.md) | AL | 2,461 |
| [Colorado State University-Fort Collins](directory/CO/colorado-state-university-fort-collins-126818.md) | CO | 1,818 |
| [North Dakota State University-Main Campus](directory/ND/north-dakota-state-university-main-campus-200332.md) | ND | 1,505 |
| [University of North Dakota](directory/ND/university-of-north-dakota-200280.md) | ND | 1,388 |
| [Western Kentucky University](directory/KY/western-kentucky-university-157951.md) | KY | 1,259 |
| [Montana State University](directory/MT/montana-state-university-180461.md) | MT | 1,254 |
| [East Carolina University](directory/NC/east-carolina-university-198464.md) | NC | 1,166 |
| [University of Wisconsin-Milwaukee](directory/WI/university-of-wisconsin-milwaukee-240453.md) | WI | 1,066 |
| [Southern Illinois University-Carbondale](directory/IL/southern-illinois-university-carbondale-149222.md) | IL | 997 |
| [University of Missouri-Kansas City](directory/MO/university-of-missouri-kansas-city-178402.md) | MO | 910 |
| [Calvin University](directory/MI/calvin-university-169080.md) | MI | 885 |
| [California State University-Fresno](directory/CA/california-state-university-fresno-110556.md) | CA | 850 |
| [University of Arkansas](directory/AR/university-of-arkansas-106397.md) | AR | 745 |
| [Sam Houston State University](directory/TX/sam-houston-state-university-227881.md) | TX | 742 |
| [George Washington University](directory/DC/george-washington-university-131469.md) | DC | 729 |
| [University of Nebraska at Omaha](directory/NE/university-of-nebraska-at-omaha-181394.md) | NE | 710 |
| [California State University-Sacramento](directory/CA/california-state-university-sacramento-110617.md) | CA | 698 |
| [University of Northern Colorado](directory/CO/university-of-northern-colorado-127741.md) | CO | 688 |
| [Florida State University](directory/FL/florida-state-university-134097.md) | FL | 665 |
| [University of Central Missouri](directory/MO/university-of-central-missouri-176965.md) | MO | 661 |
| [Texas Woman's University](directory/TX/texas-woman-s-university-229179.md) | TX | 615 |
| [Eastern Illinois University](directory/IL/eastern-illinois-university-144892.md) | IL | 592 |
| [University of Colorado Boulder](directory/CO/university-of-colorado-boulder-126614.md) | CO | 572 |
| [University of Wisconsin-Platteville](directory/WI/university-of-wisconsin-platteville-240462.md) | WI | 562 |
| [University of Memphis](directory/TN/university-of-memphis-220862.md) | TN | 529 |
| [Xavier University](directory/OH/xavier-university-206622.md) | OH | 512 |
| [San Mateo County Community College District Office](directory/CA/san-mateo-county-community-college-district-office-122782.md) | CA | 495 |
| [North Carolina State University at Raleigh](directory/NC/north-carolina-state-university-at-raleigh-199193.md) | NC | 483 |
| [Wayne State College](directory/NE/wayne-state-college-181783.md) | NE | 459 |
| [Arkansas State University](directory/AR/arkansas-state-university-106458.md) | AR | 456 |
| [Montgomery College](directory/MD/montgomery-college-163426.md) | MD | 453 |
| [Radford University](directory/VA/radford-university-233277.md) | VA | 453 |
| [University of Wisconsin-Madison](directory/WI/university-of-wisconsin-madison-240444.md) | WI | 426 |
| [Frostburg State University](directory/MD/frostburg-state-university-162584.md) | MD | 419 |
| [East Central University](directory/OK/east-central-university-207041.md) | OK | 417 |
| [State University of New York at Cortland](directory/NY/state-university-of-new-york-at-cortland-196149.md) | NY | 411 |
| [Minot State University](directory/ND/minot-state-university-200253.md) | ND | 402 |
| [Lander University](directory/SC/lander-university-218229.md) | SC | 397 |
| [University of Wisconsin-River Falls](directory/WI/university-of-wisconsin-river-falls-240471.md) | WI | 384 |
| [Cape Fear Community College](directory/NC/cape-fear-community-college-198154.md) | NC | 382 |
| [Minnesota State University-Mankato](directory/MN/minnesota-state-university-mankato-173920.md) | MN | 379 |
| [Colorado Mesa University](directory/CO/colorado-mesa-university-127556.md) | CO | 378 |
| [SUNY Brockport](directory/NY/suny-brockport-196121.md) | NY | 360 |
| [Missouri Southern State University](directory/MO/missouri-southern-state-university-178341.md) | MO | 353 |
| [Glendale Community College](directory/CA/glendale-community-college-115001.md) | CA | 351 |
| [South Plains College](directory/TX/south-plains-college-228158.md) | TX | 347 |
| [Allegany College of Maryland](directory/MD/allegany-college-of-maryland-161688.md) | MD | 342 |
| [Saginaw Valley State University](directory/MI/saginaw-valley-state-university-172051.md) | MI | 342 |
| [University of Central Arkansas](directory/AR/university-of-central-arkansas-106704.md) | AR | 338 |
| [Vance-Granville Community College](directory/NC/vance-granville-community-college-199838.md) | NC | 338 |
| [Tyler Junior College](directory/TX/tyler-junior-college-229355.md) | TX | 318 |
| [Bemidji State University](directory/MN/bemidji-state-university-173124.md) | MN | 317 |
| [Northern Illinois University](directory/IL/northern-illinois-university-147703.md) | IL | 310 |
| [North Carolina Central University](directory/NC/north-carolina-central-university-199157.md) | NC | 274 |
| [Montana State University Billings](directory/MT/montana-state-university-billings-180179.md) | MT | 266 |
| [Southeastern Oklahoma State University](directory/OK/southeastern-oklahoma-state-university-207847.md) | OK | 262 |
| [SUNY College of Technology at Canton](directory/NY/suny-college-of-technology-at-canton-196015.md) | NY | 259 |
| [Salisbury University](directory/MD/salisbury-university-163851.md) | MD | 245 |
| [Stockton University](directory/NJ/stockton-university-186876.md) | NJ | 237 |
| [Hagerstown Community College](directory/MD/hagerstown-community-college-162690.md) | MD | 232 |

</details>

[All 2,258 schools →](directory/README.md)

## How it works

```mermaid
flowchart LR
  A[School portals and pages<br/>Foundation websites<br/>IRS filings] -->|collector, separate repository| B[(Supabase)]
  B -->|npm run data, before every build| C[Static listing files]
  C --> D[Prebuilt pages on Vercel]
  D -->|filters run in the browser| E[Student]
  B -->|npm run readme, daily| F[This README, directory and spreadsheet]
```

The site never queries the database while someone is browsing. Before each build, `npm run data` exports every listing into static files; the pages are built from those, and all filtering happens in the browser. The only requests that reach the database at runtime are the three small forms: email signup, problem reports, and searches that found nothing.

The data is early. Deadlines and amounts come straight from each listing and can be wrong or out of date, so check the official page before you apply.

## Tech stack

| Layer | What we use |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, cache components, Turbopack) with [React 19](https://react.dev) |
| Language | [TypeScript](https://www.typescriptlang.org) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) |
| Data | [Supabase](https://supabase.com) (Postgres), exported to static JSON at build time |
| Analytics | [PostHog](https://posthog.com), proxied through the site; optional |
| Hosting | [Vercel](https://vercel.com) |
| Automation | GitHub Actions, for the daily listing update |

## Run it yourself

You need Node.js 22.9 or newer and a Supabase project that holds the scholarship tables.

```bash
git clone https://github.com/v1m08/GoldenScholarships.git
cd GoldenScholarships
npm install
cp .env.example .env.local   # then fill in the values below
npm run data                 # exports the listings the site reads
npm run dev                  # http://localhost:3000
```

Run [`supabase/setup.sql`](supabase/setup.sql) once in the Supabase SQL editor to create the tables the site writes to.

### Environment variables

| Variable | Needed | What it is |
| --- | --- | --- |
| `SUPABASE_URL` | Yes | Your Supabase project address |
| `SUPABASE_SECRET_KEY` | Yes | Server-only key. It is never sent to the browser |
| `NEXT_PUBLIC_POSTHOG_KEY` | No | Leave empty to run without analytics |
| `POSTHOG_REGION` | No | `us` or `eu`, matching the PostHog project |
| `NEXT_PUBLIC_SITE_URL` | In production | The site's address, used for sitemaps, canonical links and share cards |

### Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site locally |
| `npm run data` | Exports the listings from the database into static files |
| `npm run build` | Runs the export, then builds the production site |
| `npm run readme` | Rebuilds this page, `directory/` and `data/scholarships.csv` |
| `npm run lint` | Checks the code |

## Project layout

```text
src/app/           pages and routes: home, schools, scholarships, stats, why, blog
src/components/    the search, the question flow, the filterable list, Penny
src/lib/           filtering rules, questions, data loading, share cards
scripts/           build-data.mjs (site export) and build-readme.mjs (this page)
supabase/          setup.sql for the tables the site writes to
directory/         every school's open scholarships as Markdown, by state
data/              scholarships.csv, everything in one file
```

## Contributing

- **Found a mistake, or is your school missing?** [Open an issue](../../issues/new) with the school and the link. Missing schools are collected in the order people ask for them.
- **Want to change the site?** Fork the repository, make the change on a branch and open a pull request. Run `npm run lint` and `npm run build` first.
- **Do not edit `README.md`, `directory/` or `data/` by hand.** They are generated; change `scripts/build-readme.mjs` instead.

<div align="center">
  <sub>Built by students who have been through it. Every link goes to the official page. No signup, no sweepstakes.</sub>
</div>
