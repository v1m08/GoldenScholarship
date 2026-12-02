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
      <td align="center"><b>55,497</b><br /><sub>open right now</sub></td>
    </tr>
  </table>

  <sub>Listings updated Dec 1, 2026. This page, the directory and the spreadsheet are rebuilt from the database every day.</sub>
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
| [Saving Smiles Scholarship](https://www.cuw.edu/admissions/financial-aid/scholarships-grants.html) | [Concordia University-Wisconsin](directory/WI/concordia-university-wisconsin-238616.md) | $1,000 | Dec 2, 2026 |
| [Theodora Jackson Cummings Education Scholarship (College of Education)](https://memphis.academicworks.com/opportunities/31289) | [University of Memphis](directory/TN/university-of-memphis-220862.md) |  | Dec 2, 2026 |
| [Beverly Hope Presley Scholarship (College of Education)](https://memphis.academicworks.com/opportunities/31313) | [University of Memphis](directory/TN/university-of-memphis-220862.md) |  | Dec 2, 2026 |
| [Saving Smiles Scholarship](https://www.cuaa.edu/admissions/financial-aid/scholarships-grants.html) | [Concordia University Ann Arbor](directory/MI/concordia-university-ann-arbor-169363.md) | $1,000 | Dec 2, 2026 |
| [CISAC Fellowship Program](https://cisac.fsi.stanford.edu/) | [Stanford University](directory/CA/stanford-university-243744.md) | $1,500 | Dec 2, 2026 |
| [MAD Scholarship](https://westliberty.edu/academics/colleges-departments/college-of-liberal-and-creative-arts/media-and-visual-arts/mad-scholarship/) | [West Liberty University](directory/WV/west-liberty-university-237932.md) | $4,700 | Dec 2, 2026 |
| [Carthage College Kenosha/Racine Scholarship](https://www.carthage.edu/admissions/undergraduate-students/undergraduate-scholarships/kenosha-racine-scholarships/) | [Carthage College](directory/WI/carthage-college-238476.md) | $33,000 | Dec 3, 2026 |
| [Engineering/Computer Science/Game Development Scholarships](https://www.carthage.edu/admissions/undergraduate-students/undergraduate-scholarships/) | [Carthage College](directory/WI/carthage-college-238476.md) | $33,000 | Dec 3, 2026 |
| [Carthage College Fine Art History Scholarships](https://www.carthage.edu/admissions/scholarships/competitive-scholarships/) | [Carthage College](directory/WI/carthage-college-238476.md) | $33,000 | Dec 3, 2026 |
| [Emergency Grant and Scholarships](https://undocu.berkeley.edu/financial-support/uc-berkeley-support/emergency-grants) | [University of California-Berkeley](directory/CA/university-of-california-berkeley-110635.md) | $1,200 | Dec 3, 2026 |
| [Banyan Next Generation Healers Scholarship](https://www.vcom.edu/admissions/tuition-and-fees/scholarships/banyan-next-generation-healers-scholarship) | [Edward Via College of Osteopathic Medicine](directory/VA/edward-via-college-of-osteopathic-medicine-442806.md) | $1,000 | Dec 3, 2026 |
| [Banyan Scholarship for Clinical Education and Healthcare Professions](https://www.bolivarcollege.edu/scholarships/) | [Bolivar Technical College](directory/MO/bolivar-technical-college-490203.md) | $1,000 | Dec 3, 2026 |
| [Commonwealth Honors College Bloom International Fellows Program](https://umass.academicworks.com/opportunities/28440) | [University of Massachusetts-Amherst](directory/MA/university-of-massachusetts-amherst-166629.md) | $3,000 | Dec 3, 2026 |
| [Phyllis Mork Scholarship](https://glenville.academicworks.com/opportunities/2883) | [Glenville State University](directory/WV/glenville-state-university-237385.md) | $2,000 | Dec 4, 2026 |
| [Suffolk Community College Foundation Scholarship - Full-Time Students](https://sunysuffolk.academicworks.com/opportunities/7520) | [Suffolk County Community College](directory/NY/suffolk-county-community-college-366395.md) | $400 | Dec 4, 2026 |
| [General Meritorious Scholarship](https://glenville.academicworks.com/opportunities/2823) | [Glenville State University](directory/WV/glenville-state-university-237385.md) |  | Dec 4, 2026 |
| [Tommy G. Thompson Leadership Scholarship](https://uwm.academicworks.com/opportunities/23813) | [University of Wisconsin-Milwaukee](directory/WI/university-of-wisconsin-milwaukee-240453.md) | $3,000 | Dec 4, 2026 |
| [DoW SMART Scholarship](https://equity.psu.edu/offices/veterans-programs/scholarships) | [Pennsylvania State University-Main Campus](directory/PA/pennsylvania-state-university-main-campus-214777.md) | $30,000–$46,000 | Dec 4, 2026 |
| [Member-Based Scholarships](https://alumni.ua.edu/scholarships/member-based/) | [The University of Alabama](directory/AL/university-of-alabama-100751.md) | $1,000 | Dec 4, 2026 |
| [Jim Hamrick Athletic/Academic Scholarship](https://glenville.academicworks.com/opportunities/2987) | [Glenville State University](directory/WV/glenville-state-university-237385.md) | $500 | Dec 4, 2026 |
| [Robert and Lois Atherton Scholarship](https://lmu.academicworks.com/opportunities/25151) | [Loyola Marymount University](directory/CA/loyola-marymount-university-117946.md) |  | Dec 4, 2026 |
| [D.I.S.C. - Full-Time and Part-Time Students](https://sunysuffolk.academicworks.com/opportunities/7443) | [Suffolk County Community College](directory/NY/suffolk-county-community-college-366395.md) | $150 | Dec 4, 2026 |
| [Sona Hoefman Art Foundation Scholarship](https://sunysuffolk.academicworks.com/opportunities/7202) | [Suffolk County Community College](directory/NY/suffolk-county-community-college-366395.md) | $1,150 | Dec 4, 2026 |
| [Fine Arts and Research Scholarship](https://www.cwu.edu/admissions-aid/financial-aid-scholarships/scholarships/c-farrell-fine-arts-research-scholarship.php) | [Central Washington University](directory/WA/central-washington-university-234827.md) |  | Dec 4, 2026 |
| [Lillian Maria Fleming Laggan Endowed Scholarship in Nursing](https://ua.academicworks.com/opportunities/27569) | [The University of Alabama](directory/AL/university-of-alabama-100751.md) |  | Dec 4, 2026 |
| [Judge Robert V. & Florene J. Wooldridge Endowed Scholarship](https://ua.academicworks.com/opportunities/25247) | [The University of Alabama](directory/AL/university-of-alabama-100751.md) |  | Dec 4, 2026 |
| [Kappa Delta Pi/Dewald Scholarship for Education](https://stthom.academicworks.com/opportunities/7059) | [University of St Thomas](directory/TX/university-of-st-thomas-227863.md) |  | Dec 4, 2026 |
| [Mary Jean Lantz Memorial Scholarship](https://stthom.academicworks.com/opportunities/7061) | [University of St Thomas](directory/TX/university-of-st-thomas-227863.md) | $661 | Dec 4, 2026 |
| [Rev. Dennis Andrews Graduate Educators](https://stthom.academicworks.com/opportunities/7063) | [University of St Thomas](directory/TX/university-of-st-thomas-227863.md) |  | Dec 4, 2026 |
| [National Science Foundation Spark a Fire Transfer Student Scholarship](https://isu.academicworks.com/opportunities/25582) | [Idaho State University](directory/ID/idaho-state-university-142276.md) | $10,000 | Dec 4, 2026 |
| [Abbott Scholars Nursing Scholarship](https://pacific.academicworks.com/opportunities/26448) | [University of the Pacific](directory/CA/university-of-the-pacific-120883.md) |  | Dec 4, 2026 |
| [Tommy Thompson Leadership Scholarship](https://www.uwosh.edu/financialaid/2026/10/tommy-thompson-leadership-scholarship/) | [University of Wisconsin-Oshkosh](directory/WI/university-of-wisconsin-oshkosh-240365.md) | $3,000 | Dec 4, 2026 |
| [Daniel K Kuzuhara Hope Center Scholarship (Must be a Psychology, Anthropology, or Counselor Education Major)](https://neiu.academicworks.com/opportunities/2709) | [Northeastern Illinois University](directory/IL/northeastern-illinois-university-147776.md) | $1,800 | Dec 4, 2026 |
| [Heritage Scholarship](https://www.letu.edu/admissions/heritage-scholarship-competition.html) | [LeTourneau University](directory/TX/letourneau-university-226231.md) | $7,000 | Dec 4, 2026 |
| [Albert, Ruth, and Donna Terry Katz Scholarship (Must be a Counselor Education Major)](https://neiu.academicworks.com/opportunities/2672) | [Northeastern Illinois University](directory/IL/northeastern-illinois-university-147776.md) | $1,500 | Dec 4, 2026 |
| [Jason Spaulding Memorial Scholarship](https://www.cmcc.edu/admissions/admissions-aid/scholarships/) | [Central Maine Community College](directory/ME/central-maine-community-college-161077.md) |  | Dec 4, 2026 |
| [Spring 2027 Continuing Student Academic Merit Scholarship](https://www.qcc.cuny.edu/scholarships/index.html) | [CUNY System Office](directory/NY/cuny-system-office-190035.md) | $1,000 | Dec 4, 2026 |
| [Professional School Counseling Program Pathway Grant](https://mnsu.academicworks.com/opportunities/26179) | [Minnesota State University-Mankato](directory/MN/minnesota-state-university-mankato-173920.md) |  | Dec 4, 2026 |
| [Midtown Forum Foundation Scholarship](https://csus.academicworks.com/opportunities/22468) | [California State University-Sacramento](directory/CA/california-state-university-sacramento-110617.md) |  | Dec 4, 2026 |
| [Don Dame Memorial Scholarship](https://cod.academicworks.com/opportunities/7349) | [College of DuPage](directory/IL/college-of-dupage-144865.md) | $1,000 | Dec 4, 2026 |
| [The Paciﬁc Nursing Workforce Education Program (PNWEP) Scholarship](https://pacific.academicworks.com/opportunities/26450) | [University of the Pacific](directory/CA/university-of-the-pacific-120883.md) | $40,000 | Dec 4, 2026 |
| [HSHS Nursing Student Scholarship](https://www.hshs.org/medical-professionals/student-opportunities/nursing-scholarship) | [St. John's College-Department of Nursing](directory/IL/st-john-s-college-department-of-nursing-148593.md) | $10,000 | Dec 4, 2026 |
| [The Mueller Family, USMC, Veterans Memorial Scholarship](https://neiu.academicworks.com/opportunities/2030) | [Northeastern Illinois University](directory/IL/northeastern-illinois-university-147776.md) | $1,650 | Dec 4, 2026 |
| [Make Your Mark Leadership Scholarship](https://umbc.academicworks.com/opportunities/9011) | [University of Maryland-Baltimore County](directory/MD/university-of-maryland-baltimore-county-163268.md) | $4,000 | Dec 5, 2026 |
| [Stephen Brady Stop Hunger Scholarship](https://www.rollins.edu/scholarships-aid/scholarships/scholarship-search/) | [Rollins College](directory/FL/rollins-college-136950.md) | $10,000 | Dec 5, 2026 |
| [The Madruga Family Scholarship](https://hostos.academicworks.com/opportunities/5539) | [CUNY Hostos Community College](directory/NY/cuny-hostos-community-college-190585.md) | $1,000 | Dec 5, 2026 |
| [Drs. Henry J. and Bonita R. Durand Scholarship Fund](https://buffalo.academicworks.com/opportunities/26332) | [University at Buffalo](directory/NY/university-at-buffalo-196088.md) | $250–$5,000 | Dec 5, 2026 |
| [Mark T. Banner Scholarship](https://law.utexas.edu/financial-aid/scholarships/mark-t-banner-scholarship-3/) | [The University of Texas at Austin](directory/TX/university-of-texas-at-austin-228778.md) | $10,000 | Dec 6, 2026 |
| [Admissions Scholarships](https://louisville.edu/cost-aid/undergraduate-scholarships-aid/out-state-scholarships-aid) | [University of Louisville](directory/KY/university-of-louisville-157289.md) |  | Dec 6, 2026 |
| [Out-Of-State Scholarships & Aid](https://louisville.edu/cost-aid/undergraduate-scholarships-aid/out-state-scholarships-aid) | [University of Louisville](directory/KY/university-of-louisville-157289.md) | $6,500 | Dec 6, 2026 |
| [Mark T. Banner Scholarship](https://law.mc.edu/admissions/tuition-financial-aid/scholarships) | [Mississippi College](directory/MS/mississippi-college-176053.md) | $10,000 | Dec 6, 2026 |
| [Global Education Office (GEO) Scholarship Application](https://vt.academicworks.com/opportunities/75713) | [Virginia Polytechnic Institute and State University](directory/VA/virginia-polytechnic-institute-and-state-university-233921.md) |  | Dec 6, 2026 |
| [Boren Awards](https://veterans.asu.edu/scholarships) | [Arizona State University Campus Immersion](directory/AZ/arizona-state-university-campus-immersion-104151.md) | $30,000 | Dec 6, 2026 |
| [AC Foundation MaSH Scholarship](https://alvincollege.academicworks.com/opportunities/2803) | [Alvin Community College](directory/TX/alvin-community-college-222567.md) | $750–$1,000 | Dec 6, 2026 |
| [Master in Social Work Catalyst Scholarship](https://www.grandview.edu/forms/msw-catalyst) | [Grand View University](directory/IA/grand-view-university-153375.md) |  | Dec 6, 2026 |
| [Gerald Meyer Community Service Transfer Scholarship](https://hostos.academicworks.com/opportunities/5527) | [CUNY Hostos Community College](directory/NY/cuny-hostos-community-college-190585.md) | $1,000 | Dec 6, 2026 |
| [Financial Literacy Scholarship](https://www.tacoma.uw.edu/business/cfw/fl-scholarship-application) | [University of Washington-Tacoma Campus](directory/WA/university-of-washington-tacoma-campus-377564.md) | $1,000 | Dec 6, 2026 |
| [Financial award](https://law.utexas.edu/financial-aid/scholarships/mark-t-banner-scholarship-3/) | [The University of Texas at Austin](directory/TX/university-of-texas-at-austin-228778.md) | $10,000 | Dec 6, 2026 |
| [Council of College and Military Educators (CCME) Scholarship](https://equity.psu.edu/offices/veterans-programs/scholarships) | [Pennsylvania State University-Main Campus](directory/PA/pennsylvania-state-university-main-campus-214777.md) |  | Dec 6, 2026 |
| [Firstmark's First-Gen Futures Scholarship](https://utsa.academicworks.com/opportunities/13709) | [The University of Texas at San Antonio](directory/TX/university-of-texas-at-san-antonio-229027.md) | $5,000 | Dec 6, 2026 |
| [Master of Social Work Catalyst Scholarship](https://www.grandview.edu/admissions/financial-aid/scholarships-grants) | [Grand View University](directory/IA/grand-view-university-153375.md) |  | Dec 6, 2026 |
| [Kentucky & Southern Indiana Scholarships & Aid](https://louisville.edu/cost-aid/undergraduate-scholarships-aid/kentucky-southern-indiana-scholarships-aid) | [University of Louisville](directory/KY/university-of-louisville-157289.md) | $10,000 | Dec 6, 2026 |
| [Miriam Williford Scholarship](https://umass.academicworks.com/opportunities/28387) | [University of Massachusetts-Amherst](directory/MA/university-of-massachusetts-amherst-166629.md) |  | Dec 7, 2026 |
| [John Bell Construction Scholarship](https://fiu.academicworks.com/opportunities/22722) | [Florida International University](directory/FL/florida-international-university-133951.md) |  | Dec 7, 2026 |
| [Tina Allen Developmental Education Memorial Scholarship](https://morainevalley.academicworks.com/opportunities/2972) | [Moraine Valley Community College](directory/IL/moraine-valley-community-college-147378.md) | $666 | Dec 7, 2026 |
| [Daniel and Gail Alexander Scholarships](https://buffalo.academicworks.com/opportunities/24199) | [University at Buffalo](directory/NY/university-at-buffalo-196088.md) |  | Dec 7, 2026 |
| [Panorama Travel Scholarship](https://fiu.academicworks.com/opportunities/22923) | [Florida International University](directory/FL/florida-international-university-133951.md) |  | Dec 7, 2026 |
| [Steven Kasin Operating Scholarship](https://www.towson.edu/chp/departments/kinesiology/scholarships.html) | [Towson University](directory/MD/towson-university-164076.md) |  | Dec 7, 2026 |
| [George Krambles Transportation Scholarship](https://utc.uic.edu/engage/scholarships-and-funding/krambles-award/) | [University of Illinois Chicago](directory/IL/university-of-illinois-chicago-145600.md) | $1,000 | Dec 7, 2026 |
| [David M. Rosenberg Scholarship for Jewish Studies Majors](https://liberalarts.utexas.edu/scjs/undergraduate-studies/scholarships/majors-minors.html) | [The University of Texas at Austin](directory/TX/university-of-texas-at-austin-228778.md) | $2,000 | Dec 7, 2026 |
| [Lifeguard Heroes Scholarship](https://www.cuw.edu/admissions/financial-aid/scholarships-grants.html) | [Concordia University-Wisconsin](directory/WI/concordia-university-wisconsin-238616.md) | $1,000 | Dec 7, 2026 |
| [Steve Kasin Scholarship](https://towson.academicworks.com/opportunities/10047) | [Towson University](directory/MD/towson-university-164076.md) | $1,000 | Dec 7, 2026 |
| [Palliative Medicine Excellence Fund for Medical Students](https://buffalo.academicworks.com/opportunities/24602) | [University at Buffalo](directory/NY/university-at-buffalo-196088.md) |  | Dec 7, 2026 |
| [Lifeguard Heroes Scholarship](https://www.cuaa.edu/admissions/financial-aid/scholarships-grants.html) | [Concordia University Ann Arbor](directory/MI/concordia-university-ann-arbor-169363.md) | $1,000 | Dec 7, 2026 |
| [University+ Scholarship Application](https://umass.academicworks.com/opportunities/28368) | [University of Massachusetts-Amherst](directory/MA/university-of-massachusetts-amherst-166629.md) |  | Dec 7, 2026 |
| [Padron Family Foundation Scholarship](https://fiu.academicworks.com/opportunities/22982) | [Florida International University](directory/FL/florida-international-university-133951.md) | $1,600 | Dec 7, 2026 |
| [Mission and Meaning Scholarship](https://www.augustana.edu/admissions/scholarships) | [Augustana College](directory/IL/augustana-college-143084.md) | $1,000 | Dec 7, 2026 |
| [Columbia Internship Award](https://www.colum.edu/student-financial-services/scholarships/columbia-internship-award) | [Columbia College Chicago](directory/IL/columbia-college-chicago-144281.md) | $2,500 | Dec 7, 2026 |
| [The Lettie Pate Whitehead Scholarship](https://tnstate.academicworks.com/opportunities/22360) | [Tennessee State University](directory/TN/tennessee-state-university-221838.md) |  | Dec 7, 2026 |
| [Dedicated Volunteer Scholarship](https://law.mc.edu/admissions/tuition-financial-aid/scholarships) | [Mississippi College](directory/MS/mississippi-college-176053.md) |  | Dec 7, 2026 |
| [Cheatham-White Four-Year Scholarship](https://www.wssu.edu/admissions/scholarships-and-financial-aid/scholarships/cheatham-white-four-year-scholarship.html) | [Winston-Salem State University](directory/NC/winston-salem-state-university-199999.md) |  | Dec 8, 2026 |
| [UMBC Winter Session Scholarship](https://umbc.academicworks.com/opportunities/8592) | [University of Maryland-Baltimore County](directory/MD/university-of-maryland-baltimore-county-163268.md) |  | Dec 9, 2026 |
| [Montgomery College's STEM Scholars Program](https://www.montgomerycollege.edu/academics/honors/stem-scholars-program.html) | [Montgomery College](directory/MD/montgomery-college-163426.md) | $5,400 | Dec 9, 2026 |
| [Graduating Student and Transfer Scholarships](https://www.sunywcc.edu/apply-enroll/financial-aid/scholarships/graduating-student-and-transfer-scholarships/) | [SUNY Westchester Community College](directory/NY/suny-westchester-community-college-197294.md) | $55,000 | Dec 9, 2026 |
| [Renaissance Scholar Honors Program](https://www.montgomerycollege.edu/academics/honors/renaissance-scholars.html) | [Montgomery College](directory/MD/montgomery-college-163426.md) | $5,400 | Dec 9, 2026 |
| [Jack Kent Cooke Scholarship](https://www.cerrocoso.edu/enrollment-aid/scholarships/) | [Cerro Coso Community College](directory/CA/cerro-coso-community-college-111896.md) | $1,000 | Dec 9, 2026 |
| [Jack Kent Cooke Undergraduate Transfer Scholarship](https://www.lbcc.edu/post/campus-scholarship-opportunities) | [Long Beach City College](directory/CA/long-beach-city-college-117645.md) | $55,000 | Dec 9, 2026 |
| [Burress Injury Law Underdog Scholarship](https://www.cuaa.edu/admissions/financial-aid/scholarships-grants.html) | [Concordia University Ann Arbor](directory/MI/concordia-university-ann-arbor-169363.md) | $5,000 | Dec 9, 2026 |
| [Montgomery Scholars Scholarship](https://www.montgomerycollege.edu/academics/honors/montgomery-scholars/index.html) | [Montgomery College](directory/MD/montgomery-college-163426.md) | $5,400 | Dec 9, 2026 |
| [Burress Injury Law Underdog Scholarship](https://www.cuw.edu/admissions/financial-aid/scholarships-grants.html) | [Concordia University-Wisconsin](directory/WI/concordia-university-wisconsin-238616.md) | $5,000 | Dec 9, 2026 |
| [Jack Kent Cooke Foundation Undergraduate Transfer Scholarship Program (opens in a new tab)](https://bmcc.scholarships.ngwebsolutions.com/Scholarships/Search) | [Bay Mills Community College](directory/MI/bay-mills-community-college-380359.md) | $30,000 | Dec 9, 2026 |
| [Emergency Grant Application](https://ku.academicworks.com/opportunities/49837) | [University of Kansas](directory/KS/university-of-kansas-155317.md) | $500 | Dec 10, 2026 |
| [Lee R. and Regina Aultice Steeneck Experiential Learning Scholarship](https://vt.academicworks.com/opportunities/73580) | [Virginia Polytechnic Institute and State University](directory/VA/virginia-polytechnic-institute-and-state-university-233921.md) |  | Dec 10, 2026 |
| [Bridging the Gap Fall Scholarship](https://umassd.scholarships.ngwebsolutions.com/Scholarships/Search) | [University of Massachusetts-Dartmouth](directory/MA/university-of-massachusetts-dartmouth-167987.md) |  | Dec 10, 2026 |
| [Greater Milwaukee Foundation Juney Foundation Scholarship](https://uwm.academicworks.com/opportunities/26202) | [University of Wisconsin-Milwaukee](directory/WI/university-of-wisconsin-milwaukee-240453.md) |  | Dec 10, 2026 |
| [The Stay Black and Gold Emergency Fund](https://umbc.academicworks.com/opportunities/8189) | [University of Maryland-Baltimore County](directory/MD/university-of-maryland-baltimore-county-163268.md) |  | Dec 10, 2026 |
| [Bridges to Success](https://hostos.academicworks.com/opportunities/5555) | [CUNY Hostos Community College](directory/NY/cuny-hostos-community-college-190585.md) | $500 | Dec 10, 2026 |
| [Mary Ellen Ridilla Memorial Nursing Scholarship](https://westmoreland.academicworks.com/opportunities/3334) | [Westmoreland County Community College](directory/PA/westmoreland-county-community-college-216825.md) |  | Dec 11, 2026 |
| [Beverly Veterans Educational Support](https://ubalt.academicworks.com/opportunities/3974) | [University of Baltimore](directory/MD/university-of-baltimore-161873.md) |  | Dec 11, 2026 |
| [Never Enough Boutique](https://westmoreland.academicworks.com/opportunities/3125) | [Westmoreland County Community College](directory/PA/westmoreland-county-community-college-216825.md) |  | Dec 11, 2026 |

</details>

<details>
<summary><b>Open to any school</b></summary>

| Scholarship | From | Amount | Deadline |
| --- | --- | --- | --- |
| [Jon "Casey" Williams Health Care Scholarship](https://innovia.org/students/) | Innovia Foundation | $5,000 | Dec 2, 2026 |
| [National Association of Student Councils Student (NASC) Scholarship](https://www.natstuco.org/scholarship/) | National Association of Student Councils (NASC) | $40,000 | Dec 2, 2026 |
| [Native Forward Direct Scholarship Winter/Spring 2026-2027](https://www.nativeforward.org/scholarships/native-forward-direct-scholarship-winter-spring/) | Native Forward Scholars Fund |  | Dec 2, 2026 |
| [Native Forward Direct Scholarship](https://www.nativeforward.org/scholarships/native-forward-direct-scholarship-winter-spring/) | Native Forward Scholars Fund | $3,700 | Dec 2, 2026 |
| [PNM Pueblo Education Endowment Scholarship 2026-2027](https://www.nativeforward.org/scholarships/pnm-pueblo-education-endowment-scholarship/) | Native Forward Scholars Fund |  | Dec 2, 2026 |
| [PNM Pueblo Education Endowment Scholarship](https://www.nativeforward.org/scholarships/pnm-pueblo-education-endowment-scholarship/) | Native Forward Scholars Fund |  | Dec 2, 2026 |
| [Miller Indigenous Economic Development Fellowship 2026-2027](https://www.nativeforward.org/scholarships/miller-indigenous-scholarship/) | Native Forward Scholars Fund |  | Dec 2, 2026 |
| [Anne and Henry Zarrow Foundation Scholarship](https://langston.edu/popups/open-scholarships/) | Langston University Foundation |  | Dec 2, 2026 |
| [AFS-USA Student Scholarship](https://www.frenchteachers.org/awards-and-grants) | AFS-USA | $7,500 | Dec 3, 2026 |
| [MDA College Scholarship](https://www.mda.org/scholarship) | Muscular Dystrophy Association | $5,000 | Dec 3, 2026 |
| [Career and Technical Education Award](https://pointfoundation.org/scholarships/cte) | Point Foundation | $1,500 | Dec 3, 2026 |
| [Buser Memorial Scholarship](https://www.the-ctf.org/scholarships) | California Department of Transportation | $1,500 | Dec 3, 2026 |
| [Tim Fleming Memorial Scholarship](https://www.the-ctf.org/scholarships) | California Transportation Foundation | $5,000 | Dec 4, 2026 |
| [Lilah Tov Overnight Camp Scholarship](https://www.jewishtampa.com/lilahtov) | Tampa Jccfederation Inc |  | Dec 4, 2026 |
| [ISL Education Lending Scholarship](https://indianhills.edu/payingforcollege/exterior_scholarships.php) | Indian Hills Community College Foundation Inc | $2,500 | Dec 4, 2026 |
| [Idaho FFA Foundation Scholarship Program](https://www.growidahoffa.org/scholarships/) | Idaho FFA Foundation |  | Dec 4, 2026 |
| [MHSAA Scholar-Athlete Award](https://www.mhsaa.com/schools/students/scholar-athlete-award) | Michigan High School Athletic Association | $2,000 | Dec 4, 2026 |
| [ISL Education Lending Scholarship](https://www.iowastudentloan.org/scholarships/) | Iowa Student Loan | $250 | Dec 4, 2026 |
| [Spring 2027 Continuing Student Academic Merit Scholarship](https://www.qcc.cuny.edu/scholarships/index.html) | Queensborough Community College Fund Inc | $1,000 | Dec 4, 2026 |
| [for 2026 Autism Scholarship Offered by the](https://www.dbphoenixcriminallawyer.com/autism-scholarship/) | Law Offices of David A. Black | $1,000 | Dec 4, 2026 |
| [Competitive Scholarships](https://alumni.ua.edu/scholarships/competitive/) | University of Alabama Alumni Association | $3,500 | Dec 4, 2026 |
| [USPCE Swine Legacy Scholarship](https://nppc.org/get-involved/education-programs/) | National Pork Producers Council |  | Dec 4, 2026 |
| [Wisconsin Corn Foundation Scholarship](https://wicorn.org/about/wisconsin-corn-foundation/) | Wisconsin Corn Foundation | $1,000–$2,500 | Dec 4, 2026 |
| [Idaho FFA Foundation WLC Scholarships](https://www.growidahoffa.org/wlc-scholarships/) | Idaho FFA Foundation |  | Dec 4, 2026 |
| [UNCF Social Justice Scholarship](https://opportunities.uncf.org/s/program-landing-page?id=a2iiM000000dGXxQAM) | UNCF | $50,000 | Dec 4, 2026 |
| [Ray Stoesser Memorial Scholarship](https://usriceproducers.com/scholarship/) | US Rice Producers Association | $5,000 | Dec 4, 2026 |
| [Iowa Financial Know-How Challenge: Senior Scholarship](https://www.iowastudentloan.org/scholarships/high-school-senior-scholarship.aspx) | Iowa Student Loan | $250 | Dec 4, 2026 |
| [Charles L. Brewer Distinguished Teaching of Psychology Award](https://ampsychfdn.org/funding/brewer-award/) | American Psychological Foundation | $3,000 | Dec 4, 2026 |
| [Mark T. Banner Scholarship](https://www.accesslex.org/databank) | Accesslex Institute |  | Dec 5, 2026 |
| [TASL Library Information School Student Scholarship](https://txla.org/awards-scholarships-stipends/unit-awards-scholarships/tasl-library-information-school-scholarship/) | Texas Library Association Briscoe Library | $500 | Dec 5, 2026 |
| Betty I and Karl B Search Scholarship | Betty I and Karl B Search |  | Dec 6, 2026 |
| [Ccme Scholarships](https://www.ccmeonline.org/scholarships) | Council of College and Military Educators | $1,000 | Dec 6, 2026 |
| [Ottaway Fellowships](https://www.ire.org/training/ottaway-fellowships/) | Investigative Reporters & Editors Inc | $1,250 | Dec 6, 2026 |
| [Dedicated Volunteer Scholarship](https://www.accesslex.org/databank) | Accesslex Institute |  | Dec 7, 2026 |
| [CCCAT Community Service Scholarship](https://www.cccat.org/cccat-community-service-scholarship.html) | Cross Country Coaches Association of Texas |  | Dec 7, 2026 |
| The Sal Gargiulo Local 12 Scholarship Fund | The Sal Gargiulo Local 12 Scholarship Fund |  | Dec 7, 2026 |
| [Henley & Henley Law Scholarship](https://www.lsc.edu/foundation/scholarship-opportunities/external-scholarship-opportunities/) | Lake Superior College Foundation Inc |  | Dec 7, 2026 |
| [Horticultural Scholarship](https://plantwny.com/scholarships/) | Western New York Nurserymen'S Association Foundation Inc |  | Dec 7, 2026 |
| [LAFCA Ruth Batchelor Scholarship](https://www.moorparkcollege.edu/departments/student-services/scholarship-office/scholarship-search-databases) | Los Angeles Film Critics Association (LAFCA), with support from Rotten Tomatoes | $3,000 | Dec 7, 2026 |
| [Tx.Milesplit Scholarship](https://www.cccat.org/txmilesplit-scholarship.html) | Cross Country Coaches Association of Texas |  | Dec 7, 2026 |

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
| [Montana State University](directory/MT/montana-state-university-180461.md) | MT | 1,236 |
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
| [Florida State University](directory/FL/florida-state-university-134097.md) | FL | 663 |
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
| [University of Wisconsin-Madison](directory/WI/university-of-wisconsin-madison-240444.md) | WI | 423 |
| [Frostburg State University](directory/MD/frostburg-state-university-162584.md) | MD | 419 |
| [East Central University](directory/OK/east-central-university-207041.md) | OK | 417 |
| [State University of New York at Cortland](directory/NY/state-university-of-new-york-at-cortland-196149.md) | NY | 411 |
| [Minot State University](directory/ND/minot-state-university-200253.md) | ND | 402 |
| [Lander University](directory/SC/lander-university-218229.md) | SC | 397 |
| [University of Wisconsin-River Falls](directory/WI/university-of-wisconsin-river-falls-240471.md) | WI | 384 |
| [Cape Fear Community College](directory/NC/cape-fear-community-college-198154.md) | NC | 382 |
| [Colorado Mesa University](directory/CO/colorado-mesa-university-127556.md) | CO | 378 |
| [Minnesota State University-Mankato](directory/MN/minnesota-state-university-mankato-173920.md) | MN | 377 |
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
| [Salisbury University](directory/MD/salisbury-university-163851.md) | MD | 242 |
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
