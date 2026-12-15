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
      <td align="center"><b>53,277</b><br /><sub>open right now</sub></td>
    </tr>
  </table>

  <sub>Listings updated Dec 14, 2026. This page, the directory and the spreadsheet are rebuilt from the database every day.</sub>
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
| [Bliss First-Gen Scholarship](https://pascal.mines.edu/bliss-scholars/) | [Colorado School of Mines](directory/CO/colorado-school-of-mines-126775.md) | $6,000 | Dec 15, 2026 |
| [Dr. Albert Gibbins Music Scholarship](https://ocean.academicworks.com/opportunities/6655) | [Ocean County College](directory/NJ/ocean-county-college-185873.md) |  | Dec 15, 2026 |
| [PA Forward Scholarship Sweepstakes](https://allegheny.edu/cost-and-aid/scholarship-opportunities/) | [Allegheny College](directory/PA/allegheny-college-210669.md) | $10,000 | Dec 15, 2026 |
| [Art & Design Scholarship](https://www.houghton.edu/undergraduate/tuition-aid/types-of-aid/scholarships-grants/) | [Houghton University](directory/NY/houghton-university-191676.md) | $2,000 | Dec 15, 2026 |
| [BenGlassLaw Referee and Umpire Leadership Scholarship](https://financialaid.uoregon.edu/scholarship-bulletin-board) | [University of Oregon](directory/OR/university-of-oregon-209551.md) | $2,500 | Dec 15, 2026 |
| [Stephen & Mari Burg and Family Scholarship](https://ccsu.academicworks.com/opportunities/9033) | [Central Connecticut State University](directory/CT/central-connecticut-state-university-128771.md) |  | Dec 15, 2026 |
| [Fannie & Sam Constantino First-Generation Scholarship](https://www.sjf.edu/admissions-aid/first-year-admissions/scholarships/first-generation-scholarship/) | [St. John Fisher University](directory/NY/st-john-fisher-university-195720.md) |  | Dec 15, 2026 |
| [Carmela J. Saxton Memorial Scholarship](https://ocean.academicworks.com/opportunities/6659) | [Ocean County College](directory/NJ/ocean-county-college-185873.md) | $500 | Dec 15, 2026 |
| [Georgia Access Scholarship](https://osfa.uga.edu/types-of-aid/undergraduate/scholarships/georgia-access-scholarship/) | [University of Georgia](directory/GA/university-of-georgia-139959.md) |  | Dec 15, 2026 |
| [India Continental Award](https://www.coppin.edu/india-continental-scholarship) | [Coppin State University](directory/MD/coppin-state-university-162283.md) |  | Dec 15, 2026 |
| [Jeff Thomas and Jeff Monda Endowed Scholarship](https://ccsu.academicworks.com/opportunities/9211) | [Central Connecticut State University](directory/CT/central-connecticut-state-university-128771.md) |  | Dec 15, 2026 |
| [Margaret & John Paskavitch Scholarship](https://ccsu.academicworks.com/opportunities/9338) | [Central Connecticut State University](directory/CT/central-connecticut-state-university-128771.md) |  | Dec 15, 2026 |
| [Clara Luper Endowed Scholarship](https://okcu.academicworks.com/opportunities/1140) | [Oklahoma City University](directory/OK/oklahoma-city-university-207458.md) |  | Dec 15, 2026 |
| [McGilvra Music Scholars Program](https://www.nwciowa.edu/scholarships/music) | [Northwestern College](directory/IA/northwestern-college-154101.md) | $1,000 | Dec 15, 2026 |
| [James Caine Kellogg Scholarship](https://ocean.academicworks.com/opportunities/6687) | [Ocean County College](directory/NJ/ocean-county-college-185873.md) | $2,500 | Dec 15, 2026 |
| [To be eligible for the Green Terror Marching Band Scholarship, a student must:](https://www.mcdaniel.edu/admissions-cost/cost-financial-aid/types-financial-aid/mcdaniel-scholarships/green-terror-marching) | [McDaniel College](directory/MD/mcdaniel-college-164270.md) |  | Dec 15, 2026 |
| [AISES A.T. Anderson Scholarship](https://www.bolivarcollege.edu/scholarships/) | [Bolivar Technical College](directory/MO/bolivar-technical-college-490203.md) | $1,000 | Dec 15, 2026 |
| [Edgerley-Franklin Leadership Scholarship](https://www.k-state.edu/sfa/scholarships-aid/awards/additional-opportunities/freshman/competitive/edgerley-franklin-leadership-scholarship.html) | [Kansas State University](directory/KS/kansas-state-university-155399.md) | $20,000 | Dec 15, 2026 |
| [Dr. Helen Lees Biomedical Sciences Award for Veterans](https://buffalo.academicworks.com/opportunities/25788) | [University at Buffalo](directory/NY/university-at-buffalo-196088.md) |  | Dec 15, 2026 |
| [James Graham Brown Scholars Program](https://www.thomasmore.edu/admissions/scholarships-financial-aid/scholarships) | [Thomas More University](directory/KY/thomas-more-university-157809.md) |  | Dec 15, 2026 |
| [Excellence in Data Science](https://wisc.academicworks.com/opportunities/114673) | [University of Wisconsin-Madison](directory/WI/university-of-wisconsin-madison-240444.md) | $1,000 | Dec 15, 2026 |
| [School of Human Ecology Masters Professional Development Scholarship](https://wisc.academicworks.com/opportunities/114268) | [University of Wisconsin-Madison](directory/WI/university-of-wisconsin-madison-240444.md) | $800 | Dec 15, 2026 |
| [North American Van Lines Military Scholarship](https://equity.psu.edu/offices/veterans-programs/scholarships) | [Pennsylvania State University-Main Campus](directory/PA/pennsylvania-state-university-main-campus-214777.md) | $1,000 | Dec 15, 2026 |
| [Gordon Honors Institute Scholarships](https://www.gordon.edu/admissions/financial-aid/scholarships/honors) | [Gordon College](directory/MA/gordon-college-165936.md) | $1,000 | Dec 15, 2026 |
| [UT Provost Scholarship](https://onestop.utk.edu/scholarships-financial-aid/scholarships/provost-scholarship/) | [The University of Tennessee-Knoxville](directory/TN/university-of-tennessee-knoxville-221759.md) | $2,000 | Dec 15, 2026 |
| [American Indian Scholarship](https://www.okcu.edu/paying-for-ocu/scholarships-and-assistance/first-year-scholarships/competitive-scholarships/american-indian-scholarship) | [Oklahoma City University](directory/OK/oklahoma-city-university-207458.md) |  | Dec 15, 2026 |
| [LSCPA Scholarships](https://www.lamarpa.edu/paying-for-college/scholarships/index.html) | [Lamar State College-Port Arthur](directory/TX/lamar-state-college-port-arthur-226116.md) |  | Dec 15, 2026 |
| [Wilkes Honors College Scholarships](https://www.fau.edu/honors/resources/scholarships/index.php) | [Florida Atlantic University](directory/FL/florida-atlantic-university-133669.md) |  | Dec 15, 2026 |
| [Cochran Fund (Design Studies - Textiles & Clothing)](https://wisc.academicworks.com/opportunities/114461) | [University of Wisconsin-Madison](directory/WI/university-of-wisconsin-madison-240444.md) |  | Dec 15, 2026 |
| [Four-year award](https://www.k-state.edu/sfa/scholarships-aid/awards/additional-opportunities/freshman/competitive/robert-e-campbell-scholarship.html) | [Kansas State University](directory/KS/kansas-state-university-155399.md) | $6,000 | Dec 15, 2026 |
| [Hope's Enduring Flame Scholarship](https://pascal.mines.edu/hopes-enduring-flame/) | [Colorado School of Mines](directory/CO/colorado-school-of-mines-126775.md) | $10,000 | Dec 15, 2026 |
| Riggs-Conard Trust Fund 35h001014 | [Hagerstown Community College](directory/MD/hagerstown-community-college-162690.md) |  | Dec 15, 2026 |
| [Robert E. Campbell Scholarship](https://www.k-state.edu/sfa/scholarships-aid/awards/additional-opportunities/freshman/competitive/robert-e-campbell-scholarship.html) | [Kansas State University](directory/KS/kansas-state-university-155399.md) | $6,000 | Dec 15, 2026 |
| [North Star Promise Scholarship program](https://www.metrostate.edu/NorthStar) | [Metropolitan State University](directory/MN/metropolitan-state-university-174020.md) |  | Dec 15, 2026 |
| [Attorney Marketing Network Offering Opportunity to Win a $1,000 Scholarship](https://www.cuaa.edu/admissions/financial-aid/scholarships-grants.html) | [Concordia University Ann Arbor](directory/MI/concordia-university-ann-arbor-169363.md) | $1,000 | Dec 15, 2026 |
| [Music scholarships](https://www.nwciowa.edu/scholarships/music) | [Northwestern College](directory/IA/northwestern-college-154101.md) | $3,000 | Dec 15, 2026 |
| [Book Scholarship](https://cod.academicworks.com/opportunities/7347) | [College of DuPage](directory/IL/college-of-dupage-144865.md) | $1,000 | Dec 15, 2026 |
| [Coppin State University Athletic Scholarships](https://www.coppin.edu/athletic-scholarships) | [Coppin State University](directory/MD/coppin-state-university-162283.md) |  | Dec 15, 2026 |
| [Choose Ohio First STEM Scholarships](https://www.otterbein.edu/financial-aid/scholarships/choose-ohio-first-stem-scholarship/) | [Otterbein University](directory/OH/otterbein-university-204936.md) | $8,500 | Dec 15, 2026 |
| [A+ Scholarship](https://www.mcckc.edu/financial-aid/aplus.aspx) | [Metropolitan Community College-Kansas City](directory/MO/metropolitan-community-college-kansas-city-177995.md) | $240 | Dec 15, 2026 |
| [The Yarka Vendrinska Photojournalism Memorial Scholarship](https://cod.academicworks.com/opportunities/7310) | [College of DuPage](directory/IL/college-of-dupage-144865.md) | $3,000 | Dec 15, 2026 |
| [Visit award](https://www.bluffton.edu/admissions/financialaid/scholarships/index.aspx) | [Bluffton University](directory/OH/bluffton-university-201371.md) | $1,000 | Dec 15, 2026 |
| [Moreau Scholarship](https://www.stedwards.edu/cost-and-aid/scholarships) | [Saint Edward's University](directory/TX/saint-edward-s-university-227845.md) | $5,000 | Dec 15, 2026 |
| [Spencer Scholarship for Engineering](https://www.hanover.edu/admission/financialaid/) | [Hanover College](directory/IN/hanover-college-150756.md) |  | Dec 15, 2026 |
| [Combined Financial Need and Merit-Based Scholarships](https://osfa.uga.edu/types-of-aid/undergraduate/scholarships/academic-scholarships-2/) | [University of Georgia](directory/GA/university-of-georgia-139959.md) | $4,000 | Dec 15, 2026 |
| [SD Critical Teaching Needs Scholarship](https://northern.edu/academics/school-education/scholarships) | [Northern State University](directory/SD/northern-state-university-219259.md) |  | Dec 15, 2026 |
| [Wooster Visit Award](https://wooster.edu/scholarship-aid/merit-scholarships) | [The College of Wooster](directory/OH/college-of-wooster-206589.md) | $8,000 | Dec 15, 2026 |
| [American Indian Scholarship of Southern California](https://nasp.ucr.edu/programs/scholarships-and-internships) | [University of California-Riverside](directory/CA/university-of-california-riverside-110671.md) | $250–$1,000 | Dec 15, 2026 |
| [National Alumni Scholarship - NCAT](https://www.ncat.edu/admissions/financial-aid/types-of-aid/scholarships/chapter-scholarships.php) | [North Carolina A & T State University](directory/NC/north-carolina-a-and-t-state-university-199102.md) |  | Dec 15, 2026 |
| [Community of Scholars Competitive Scholarships](https://morris.umn.edu/costs-aid/scholarships) | [University of Minnesota-Morris](directory/MN/university-of-minnesota-morris-174251.md) |  | Dec 15, 2026 |
| [SAE Engineering Scholarships (opens in a new tab)](https://bmcc.scholarships.ngwebsolutions.com/Scholarships/Search) | [Bay Mills Community College](directory/MI/bay-mills-community-college-380359.md) |  | Dec 15, 2026 |
| [Herbert Kohler Merit Scholarship](https://my.clevelandclinic.org/departments/education/school-health-professions/programs/cardiac-ultrasound-program) | [Cleveland Clinic Health System-School of Diagnostic Imaging](directory/OH/cleveland-clinic-health-system-school-of-diagnostic-imaging-411754.md) | $5,000 | Dec 15, 2026 |
| [Education Access Endowment](https://cnm.academicworks.com/opportunities/454) | [Central New Mexico Community College](directory/NM/central-new-mexico-community-college-187532.md) | $500 | Dec 15, 2026 |
| [Muhammad Ali Center Scholarship](https://www.hanover.edu/admission/financialaid/) | [Hanover College](directory/IN/hanover-college-150756.md) |  | Dec 15, 2026 |
| [A New, First-Ever, Fully Funded Scholarship](https://www.gmercyu.edu/admissions-aid/financial-aid-tuition/types-aid/scholarships/) | [Gwynedd Mercy University](directory/PA/gwynedd-mercy-university-212832.md) |  | Dec 15, 2026 |
| [Speech And Debate Scholarships](https://www.okcu.edu/paying-for-ocu/scholarships-and-assistance/first-year-scholarships/competitive-scholarships/speech-and-debate-scholarships) | [Oklahoma City University](directory/OK/oklahoma-city-university-207458.md) | $3,000 | Dec 15, 2026 |
| [Robert Tieken and Cristina Acosta Madrid Study Abroad Scholarship](https://slu.academicworks.com/opportunities/23131) | [Saint Louis University](directory/MO/saint-louis-university-179159.md) | $300 | Dec 15, 2026 |
| [Bomberger Leadership Scholarship](https://www.ursinus.edu/offices/financial-aid-and-scholarships/scholarship-opportunities/specialty-scholarships/bomberger-leadership-scholarship/) | [Ursinus College](directory/PA/ursinus-college-216524.md) |  | Dec 15, 2026 |
| [Medical/Health Sciences Library School Scholarships](https://infosci.arizona.edu/admissions/scholarships) | [University of Arizona](directory/AZ/university-of-arizona-104179.md) | $1,500 | Dec 15, 2026 |
| [Presidential Scholars Scholarship](https://www.tntech.edu/scholarships/tntech-scholarships-grants/freshman-admissions-scholarships-grants.php) | [Tennessee Technological University](directory/TN/tennessee-technological-university-221847.md) | $7,500–$15,500 | Dec 15, 2026 |
| [The Theatre Program Endowed Scholarship Fund](https://cod.academicworks.com/opportunities/7325) | [College of DuPage](directory/IL/college-of-dupage-144865.md) | $1,000 | Dec 15, 2026 |
| [Amy King Scholarship](https://slu.academicworks.com/opportunities/23093) | [Saint Louis University](directory/MO/saint-louis-university-179159.md) | $300 | Dec 15, 2026 |
| [You Belong Scholars Program](https://buffalo.academicworks.com/opportunities/25868) | [University at Buffalo](directory/NY/university-at-buffalo-196088.md) | $500–$2,000 | Dec 15, 2026 |
| [School of Journalism and Mass Communications Incoming Student Scholarship Application](https://ku.academicworks.com/opportunities/49068) | [University of Kansas](directory/KS/university-of-kansas-155317.md) |  | Dec 15, 2026 |
| [Choose Ohio First Cardinal STEM Scholarship - up to $8,500](https://www.otterbein.edu/financial-aid/scholarships/choose-ohio-first-stem-scholarship/) | [Otterbein University](directory/OH/otterbein-university-204936.md) |  | Dec 15, 2026 |
| [Luther Scholar Guarantee Scholarship](https://www.cuw.edu/admissions/financial-aid/undergraduate/scholarships/luther-scholar-guarantee.html) | [Concordia University-Wisconsin](directory/WI/concordia-university-wisconsin-238616.md) |  | Dec 15, 2026 |
| [Charles Scholarship](https://www.davidson.edu/admission-and-financial-aid/financial-aid/types-financial-aid/scholarships/nomination-scholarships/charles-scholarship) | [Davidson College](directory/NC/davidson-college-198385.md) |  | Dec 15, 2026 |
| [Achieve a Promising Future with a Full Tuition Scholarship to Thomas College](https://www.thomas.edu/admissions-aid/financial-aid/scholarships/thomas-college-excellence-in-education-scholarship/) | [Thomas College](directory/ME/thomas-college-161563.md) |  | Dec 15, 2026 |
| [Hart School of Hospitality, Sport and Recreation Management Marrin and Pippert Scholarship Endowment for Study Abroad & Experiential Learning](https://jmu.academicworks.com/opportunities/17233) | [James Madison University](directory/VA/james-madison-university-232423.md) |  | Dec 15, 2026 |
| [Flight to Tech Transfer Scholarship*^](https://www.tntech.edu/scholarships/tntech-scholarships-grants/transfer-admissions-scholarships.php) | [Tennessee Technological University](directory/TN/tennessee-technological-university-221847.md) | $1,000–$3,000 | Dec 15, 2026 |
| [The Student Government Association Merit Scholarship Award](https://hostos.academicworks.com/opportunities/5564) | [CUNY Hostos Community College](directory/NY/cuny-hostos-community-college-190585.md) | $700 | Dec 15, 2026 |
| [Lenora McGregor Academic Scholarship](https://www.wichita.edu/admissions/undergraduate/scholarship-competitions/mcgregor.php) | [Wichita State University](directory/KS/wichita-state-university-156125.md) |  | Dec 15, 2026 |
| [Presidential Scholars Scholarship ($5,000)](https://tntech.scholarships.ngwebsolutions.com/Scholarships/Search) | [Tennessee Technological University](directory/TN/tennessee-technological-university-221847.md) | $10,000 | Dec 15, 2026 |
| [Jakers Education Appreciation Scholarship (One Time Only)](https://isu.academicworks.com/opportunities/9965) | [Idaho State University](directory/ID/idaho-state-university-142276.md) | $500 | Dec 15, 2026 |
| [Directions Scholarship](https://uwm.academicworks.com/opportunities/25635) | [University of Wisconsin-Milwaukee](directory/WI/university-of-wisconsin-milwaukee-240453.md) | $2,000 | Dec 15, 2026 |
| [First Year Engineering Scholarship - University of Oklahoma](https://www.ou.edu/coe/academics/scholarships) | [University of Oklahoma-Norman Campus](directory/OK/university-of-oklahoma-norman-campus-207500.md) |  | Dec 15, 2026 |
| [Sr. Mary Glennon '62 Scholarships](https://www.misericordia.edu/financial-aid/scholarship/sr-mary-glennon-scholarships) | [Misericordia University](directory/PA/misericordia-university-214069.md) |  | Dec 15, 2026 |
| [Foreclosure.com Scholarship Program](https://www.cerrocoso.edu/enrollment-aid/scholarships/) | [Cerro Coso Community College](directory/CA/cerro-coso-community-college-111896.md) | $4,000 | Dec 15, 2026 |
| [Special Scholarships](https://www.otterbein.edu/financial-aid/scholarships/) | [Otterbein University](directory/OH/otterbein-university-204936.md) | $500 | Dec 15, 2026 |
| [Annexstad Family Leaders for Tomorrow Scholarship Program](https://osfa.uga.edu/types-of-aid/undergraduate/scholarships/academic-scholarships-2/) | [University of Georgia](directory/GA/university-of-georgia-139959.md) | $5,000 | Dec 15, 2026 |
| [Sokol Internship Fund](https://umass.academicworks.com/opportunities/27416) | [University of Massachusetts-Amherst](directory/MA/university-of-massachusetts-amherst-166629.md) | $500 | Dec 15, 2026 |
| [Wolfpact unleashed scholarship](https://northern.edu/financial-aid/scholarships/freshmen) | [Northern State University](directory/SD/northern-state-university-219259.md) | $16,000 | Dec 15, 2026 |
| [North American Van Lines Military Scholarship](https://veterans.uiowa.edu/scholarships/scholarships-list) | [University of Iowa](directory/IA/university-of-iowa-153658.md) | $1,000 | Dec 15, 2026 |
| [SBS Senior Completion Scholarship](https://umass.academicworks.com/opportunities/27183) | [University of Massachusetts-Amherst](directory/MA/university-of-massachusetts-amherst-166629.md) |  | Dec 15, 2026 |
| [Moses Broyles Scholarship](https://www.hanover.edu/admission/financialaid/) | [Hanover College](directory/IN/hanover-college-150756.md) |  | Dec 15, 2026 |
| [Edna Berg Scholarship](https://montana.academicworks.com/opportunities/27207) | [Montana State University](directory/MT/montana-state-university-180461.md) |  | Dec 15, 2026 |
| [Provost Scholarship](https://onestop.utk.edu/scholarships-financial-aid/scholarships/provost-scholarship/) | [The University of Tennessee-Knoxville](directory/TN/university-of-tennessee-knoxville-221759.md) | $2,000 | Dec 15, 2026 |
| [North American Military Scholarship](https://und.edu/student-life/military/scholarship-opportunities.html) | [University of North Dakota](directory/ND/university-of-north-dakota-200280.md) |  | Dec 15, 2026 |
| Merrill I & Grace Hanks Charitable Trust | [University of Mobile](directory/AL/university-of-mobile-101693.md) |  | Dec 15, 2026 |
| [Music Scholarships](https://www.houghton.edu/undergraduate/tuition-aid/types-of-aid/scholarships-grants/) | [Houghton University](directory/NY/houghton-university-191676.md) | $2,000 | Dec 15, 2026 |
| [OU General Scholarships](https://www.ou.edu/admissions/affordability/scholarships) | [University of Oklahoma-Norman Campus](directory/OK/university-of-oklahoma-norman-campus-207500.md) | $70,000 | Dec 15, 2026 |
| [Non-resident Scholarship](https://www.ou.edu/admissions/honors/scholarships/national-merit-finalist-scholarship/non-resident) | [University of Oklahoma-Norman Campus](directory/OK/university-of-oklahoma-norman-campus-207500.md) | $5,532 | Dec 15, 2026 |
| [Presidential Scholarship](https://www.corban.edu/scholarships/presidential-scholarship/) | [Corban University](directory/OR/corban-university-210331.md) | $1,000 | Dec 15, 2026 |
| [Honors Book Scholarship](https://www.southalabama.edu/departments/financialaffairs/scholarships/freshscholarships/) | [University of South Alabama](directory/AL/university-of-south-alabama-102094.md) | $400 | Dec 15, 2026 |
| [Alma Scholarship](https://www.alma.edu/financial-aid/scholarships/) | [Alma College](directory/MI/alma-college-168591.md) | $28,000 | Dec 15, 2026 |
| [Vlahakis-Hanks Undergraduate Scholarship](https://ucla.academicworks.com/opportunities/132240) | [University of California-Los Angeles](directory/CA/university-of-california-los-angeles-110662.md) | $3,000 | Dec 15, 2026 |
| [Grewcock Presidential Scholars Program](https://pascal.mines.edu/grewcock-scholars/) | [Colorado School of Mines](directory/CO/colorado-school-of-mines-126775.md) |  | Dec 15, 2026 |
| [Goldwater Scholarship](https://uged.ucsb.edu/national-scholarships) | [University of California-Santa Barbara](directory/CA/university-of-california-santa-barbara-110705.md) | $7,500 | Dec 15, 2026 |
| [Attorney Marketing Network Offering Opportunity to Win a $1,000 Scholarship](https://www.cuw.edu/admissions/financial-aid/scholarships-grants.html) | [Concordia University-Wisconsin](directory/WI/concordia-university-wisconsin-238616.md) | $1,000 | Dec 15, 2026 |
| [Schmiedel Family Scholarship](https://www.mtu.edu/finaid/types/scholarships/) | [Michigan Technological University](directory/MI/michigan-technological-university-171128.md) | $15,000 | Dec 15, 2026 |

</details>

<details>
<summary><b>Open to any school</b></summary>

| Scholarship | From | Amount | Deadline |
| --- | --- | --- | --- |
| [Logistics Industry Scholarships](https://www.lancfound.org/grant/community-resources-and-scholarships-for-students/) | Lancaster County Community Foundation | $1,000 | Dec 15, 2026 |
| [James W. McLamore WHOPPER Scholarship](https://burgerking.scholarsapply.org/information.php) | Burger King McLamore Foundation | $60,000 | Dec 15, 2026 |
| [MdNect Medical Student Scholarship](https://www.mdnect.com/scholarship-information/) | MdNect |  | Dec 15, 2026 |
| [Golden Key Humanitarian/Service Response Award](https://scholarships.goldenkey.org/scholarship/golden-key-humanitarian-service-response-award/) | Golden Key International Honour Society Inc |  | Dec 15, 2026 |
| [AgoraPulse Social Media Management Scholarship](https://www.thencshp.org/scholarships-1) | North Carolina Society of Hispanic Professionals Inc | $1,000 | Dec 15, 2026 |
| [Legacy Scholarship](https://saafdn.org/legacy-scholarship/) | San Antonio Area Foundation | $10,000 | Dec 15, 2026 |
| Latin American Law Enforcement Association Laley Educational Foundation | Latin American Law Enforcement Association Laley Educational Foundation |  | Dec 15, 2026 |
| [Jenkins Memorial Scholarship for Teacher Education](https://www.nyspta.org/home/pta-leaders/awards-and-recognitions/jenkins-scholarship) | New York State PTA | $100 | Dec 15, 2026 |
| [belairdirect Community Service Scholarship](https://scholarships.goldenkey.org/scholarship/johnson-insurance-community-service-scholarship/) | Golden Key International Honour Society Inc |  | Dec 15, 2026 |
| [Salt Lake Mailing Scholarship](https://saltlakemailing.com/scholarship/) | Salt Lake Mailing and Printing | $1,000 | Dec 15, 2026 |
| Michael P Rossi Scholarship Fund | Michael P Rossi Scholarship Fund |  | Dec 15, 2026 |
| [Leadership in Building Safety Fellowship](https://www.iccsafe.org/membership/scholarships/emory-r-rodgers-leadership-in-building-safety-fellowship/) | International Code Council Inc | $20,000 | Dec 15, 2026 |
| Harold M Skeets Heritage Foundation | Harold M Skeets Heritage Foundation |  | Dec 15, 2026 |
| Marvin Boyer Memorial Scholarship Fund | Marvin Boyer Memorial Scholarship Fund | $10,000 | Dec 15, 2026 |
| [Sally Roberts Scholarship Award](https://oagc.com/resources/scholarships/) | Ohio Association for Gifted Children |  | Dec 15, 2026 |
| [The D Kim Foundation for the History of Science and Technology in East Asia Inc](https://dkimfoundation.org/) | The D Kim Foundation for the History of Science and Technology in East Asia Inc | $2,500–$60,000 | Dec 15, 2026 |
| [Ohio CattleWomen's Association Scholarship](https://www.ohiocattlewomen.com/our-impact) | Ohio CattleWomen's Assocation | $1,000 | Dec 15, 2026 |
| [Volunteer Service Scholarship](https://www.farmermorris.com/about/scholarship/) | Farmer & Morris Law, PLLC |  | Dec 15, 2026 |
| Judith Peale Strattan Memorial CO CNB Wealth & Asset Management | Judith Peale Strattan Memorial CO CNB Wealth & Asset Management |  | Dec 15, 2026 |
| [General Marketing Education Scholarship](https://sachsmarketinggroup.com/resources/general-marketing-education-scholarship-marketing-education/) | Sachs Marketing Group | $1,000 | Dec 15, 2026 |
| [Law School Scholarship - Volunteer Service](https://www.farmermorris.com/about/scholarship/volunteer-service-scholarship/) | Farmer & Morris Law PLLC | $2,500 | Dec 15, 2026 |
| [Avacare Medical Scholarship](https://avacaremedical.com/scholarship) | Avacare Medical | $1,000 | Dec 15, 2026 |
| [William "Bill" Moffit NCHFMA Scholarship](https://www.hfma.org/chapters/region-4/north-carolina/awards-and-scholarships/) | Healthcare Financial Management Association-North Carolina Chapter | $2,000 | Dec 15, 2026 |
| [STP/CTPVSS Student Award Procedures](https://www.toxpath.org/student_AwardInfo.asp) | Society of Toxicologic Pathology | $500 | Dec 15, 2026 |
| [GSNEO Susan Allen Memorial Travel Scholarship](https://www.gsneo.org/en/members/for-girl-scouts/scholarships.html) | Girl Scouts of North East Ohio | $1,000 | Dec 15, 2026 |
| [Dirk Derrick Car & Truck Accident Injury Scholarship](https://www.derricklawfirm.com/library/scholarship.cfm) | Derrick Law Firm | $1,000 | Dec 15, 2026 |
| [KEF Scholarships](https://koniageducation.org/find-scholarships/) | Koniag Education Foundation |  | Dec 15, 2026 |
| [North American Van Lines 2026 Logistics Scholarship Competition](https://www.northamerican.com/scholarship) | North American Van Lines | $3,000 | Dec 15, 2026 |
| [Minnesota Business Aviation Association Scholarships and Professional Development](https://www.lsc.edu/foundation/scholarship-opportunities/external-scholarship-opportunities/) | Minnesota Business Aviation Association | $2,000 | Dec 15, 2026 |
| [Raoul Teilhet Scholarships](https://www.cft.org/scholarships) | California Federation of Teachers | $3,000 | Dec 15, 2026 |
| [CSNO Scholarship](https://csno.memberclicks.net/csno-scholarship) | California School Nurses Organization | $1,000 | Dec 15, 2026 |
| Mickey Graziani Memorial Inc | Mickey Graziani Memorial Inc |  | Dec 15, 2026 |
| [First-Generation Student Scholarship](https://www.editorworld.com/scholarship) | Editor World | $500 | Dec 15, 2026 |
| [Avacare Medical Scholarship](https://www.bartlesvillescholars.org/scholarship-lookup) | Young Scholars of Bartlesville Inc | $1,000 | Dec 15, 2026 |
| [Details About the Scholarship](https://www.peointernational.org/educational-support/international-peace-scholarship-fund/eligibility-and-application-process/) | PEO Foundation | $12,500 | Dec 15, 2026 |
| [NHLA Scholarship](https://www.nhlaonline.org/nhla-scholarship) | New Hampshire Landscape Association |  | Dec 15, 2026 |
| [Golden Key Outstanding Member Award](https://scholarships.goldenkey.org/scholarship/golden-key-outstanding-member-award/) | Golden Key International Honour Society Inc |  | Dec 15, 2026 |
| [Criminal Defense Student Law School Scholarship](https://www.neymanlaw.com/scholarship.html) | The Law Offices of Stephen Neyman, P.C. | $2,500 | Dec 15, 2026 |
| [Rubincam Youth Award](https://www.ngsgenealogy.org/competitions/rubincam-youth-award/) | National Genealogical Society | $500 | Dec 15, 2026 |
| [Lynne Stype Empowerment Grant](https://maslonline.org/award/lynne-stype-empowerment-grant/) | Missouri Association of School Librarians | $1,000 | Dec 15, 2026 |

[All 32,984 open to any school →](directory/any-school.md)

</details>

<details>
<summary><b>Schools with the most open right now</b></summary>

| School | State | Open |
| --- | --- | ---: |
| [The University of Alabama](directory/AL/university-of-alabama-100751.md) | AL | 2,451 |
| [Colorado State University-Fort Collins](directory/CO/colorado-state-university-fort-collins-126818.md) | CO | 1,818 |
| [North Dakota State University-Main Campus](directory/ND/north-dakota-state-university-main-campus-200332.md) | ND | 1,500 |
| [University of North Dakota](directory/ND/university-of-north-dakota-200280.md) | ND | 1,385 |
| [Western Kentucky University](directory/KY/western-kentucky-university-157951.md) | KY | 1,258 |
| [Montana State University](directory/MT/montana-state-university-180461.md) | MT | 1,227 |
| [East Carolina University](directory/NC/east-carolina-university-198464.md) | NC | 1,165 |
| [University of Wisconsin-Milwaukee](directory/WI/university-of-wisconsin-milwaukee-240453.md) | WI | 1,050 |
| [Southern Illinois University-Carbondale](directory/IL/southern-illinois-university-carbondale-149222.md) | IL | 997 |
| [University of Missouri-Kansas City](directory/MO/university-of-missouri-kansas-city-178402.md) | MO | 910 |
| [Calvin University](directory/MI/calvin-university-169080.md) | MI | 885 |
| [California State University-Fresno](directory/CA/california-state-university-fresno-110556.md) | CA | 850 |
| [University of Arkansas](directory/AR/university-of-arkansas-106397.md) | AR | 745 |
| [Sam Houston State University](directory/TX/sam-houston-state-university-227881.md) | TX | 739 |
| [George Washington University](directory/DC/george-washington-university-131469.md) | DC | 729 |
| [University of Nebraska at Omaha](directory/NE/university-of-nebraska-at-omaha-181394.md) | NE | 710 |
| [California State University-Sacramento](directory/CA/california-state-university-sacramento-110617.md) | CA | 697 |
| [University of Northern Colorado](directory/CO/university-of-northern-colorado-127741.md) | CO | 688 |
| [Florida State University](directory/FL/florida-state-university-134097.md) | FL | 662 |
| [University of Central Missouri](directory/MO/university-of-central-missouri-176965.md) | MO | 660 |
| [Texas Woman's University](directory/TX/texas-woman-s-university-229179.md) | TX | 615 |
| [Eastern Illinois University](directory/IL/eastern-illinois-university-144892.md) | IL | 588 |
| [University of Colorado Boulder](directory/CO/university-of-colorado-boulder-126614.md) | CO | 571 |
| [University of Wisconsin-Platteville](directory/WI/university-of-wisconsin-platteville-240462.md) | WI | 561 |
| [University of Memphis](directory/TN/university-of-memphis-220862.md) | TN | 527 |
| [Xavier University](directory/OH/xavier-university-206622.md) | OH | 512 |
| [San Mateo County Community College District Office](directory/CA/san-mateo-county-community-college-district-office-122782.md) | CA | 495 |
| [North Carolina State University at Raleigh](directory/NC/north-carolina-state-university-at-raleigh-199193.md) | NC | 482 |
| [Arkansas State University](directory/AR/arkansas-state-university-106458.md) | AR | 456 |
| [Wayne State College](directory/NE/wayne-state-college-181783.md) | NE | 453 |
| [Radford University](directory/VA/radford-university-233277.md) | VA | 453 |
| [Montgomery College](directory/MD/montgomery-college-163426.md) | MD | 450 |
| [Frostburg State University](directory/MD/frostburg-state-university-162584.md) | MD | 419 |
| [University of Wisconsin-Madison](directory/WI/university-of-wisconsin-madison-240444.md) | WI | 412 |
| [State University of New York at Cortland](directory/NY/state-university-of-new-york-at-cortland-196149.md) | NY | 411 |
| [Minot State University](directory/ND/minot-state-university-200253.md) | ND | 402 |
| [Lander University](directory/SC/lander-university-218229.md) | SC | 397 |
| [University of Wisconsin-River Falls](directory/WI/university-of-wisconsin-river-falls-240471.md) | WI | 383 |
| [Cape Fear Community College](directory/NC/cape-fear-community-college-198154.md) | NC | 382 |
| [Colorado Mesa University](directory/CO/colorado-mesa-university-127556.md) | CO | 378 |
| [Minnesota State University-Mankato](directory/MN/minnesota-state-university-mankato-173920.md) | MN | 375 |
| [SUNY Brockport](directory/NY/suny-brockport-196121.md) | NY | 360 |
| [Missouri Southern State University](directory/MO/missouri-southern-state-university-178341.md) | MO | 353 |
| [Glendale Community College](directory/CA/glendale-community-college-115001.md) | CA | 351 |
| [South Plains College](directory/TX/south-plains-college-228158.md) | TX | 347 |
| [Allegany College of Maryland](directory/MD/allegany-college-of-maryland-161688.md) | MD | 341 |
| [Saginaw Valley State University](directory/MI/saginaw-valley-state-university-172051.md) | MI | 341 |
| [Vance-Granville Community College](directory/NC/vance-granville-community-college-199838.md) | NC | 338 |
| [University of Central Arkansas](directory/AR/university-of-central-arkansas-106704.md) | AR | 337 |
| [Tyler Junior College](directory/TX/tyler-junior-college-229355.md) | TX | 318 |
| [Bemidji State University](directory/MN/bemidji-state-university-173124.md) | MN | 317 |
| [Northern Illinois University](directory/IL/northern-illinois-university-147703.md) | IL | 309 |
| [North Carolina Central University](directory/NC/north-carolina-central-university-199157.md) | NC | 274 |
| [Montana State University Billings](directory/MT/montana-state-university-billings-180179.md) | MT | 266 |
| [Southeastern Oklahoma State University](directory/OK/southeastern-oklahoma-state-university-207847.md) | OK | 262 |
| [SUNY College of Technology at Canton](directory/NY/suny-college-of-technology-at-canton-196015.md) | NY | 259 |
| [Salisbury University](directory/MD/salisbury-university-163851.md) | MD | 238 |
| [Stockton University](directory/NJ/stockton-university-186876.md) | NJ | 237 |
| [Eastern Florida State College](directory/FL/eastern-florida-state-college-132693.md) | FL | 230 |
| [San Bernardino Community College District](directory/CA/san-bernardino-community-college-district-428426.md) | CA | 219 |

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
