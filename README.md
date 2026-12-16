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
      <td align="center"><b>53,257</b><br /><sub>open right now</sub></td>
    </tr>
  </table>

  <sub>Listings updated Dec 15, 2026. This page, the directory and the spreadsheet are rebuilt from the database every day.</sub>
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
| [John B. Ervin Scholars Program](https://admissions.washu.edu/john-b-ervin-scholars-program/) | [Washington University in St Louis](directory/MO/washington-university-in-st-louis-179867.md) | $2,500 | Dec 16, 2026 |
| [Danforth Scholars Program](https://admissions.washu.edu/danforth-scholars-program/) | [Washington University in St Louis](directory/MO/washington-university-in-st-louis-179867.md) | $2,500 | Dec 16, 2026 |
| [Ramona W. Cannon Award for Graduate Student Teaching](https://humanities.utah.edu/students/grad-scholarships.php) | [University of Utah](directory/UT/university-of-utah-230764.md) | $1,500 | Dec 16, 2026 |
| [Steffensen Cannon Scholarship](https://gradschool.utah.edu/funding/fellowships-scholarships-awards/grad-school-administered/steffensen-cannon/how-to-apply.php) | [University of Utah](directory/UT/university-of-utah-230764.md) | $28,500 | Dec 16, 2026 |
| [Ronald E. McNair Post-Baccalaureate Achievement Program (McNair Scholars Program) Student Application](https://uwm.academicworks.com/opportunities/25430) | [University of Wisconsin-Milwaukee](directory/WI/university-of-wisconsin-milwaukee-240453.md) | $2,800 | Dec 16, 2026 |
| [Marriner S. Eccles Graduate Fellowship in Political Economy](https://gradschool.utah.edu/funding/fellowships-scholarships-awards/grad-school-administered/marriner-eccles.php) | [University of Utah](directory/UT/university-of-utah-230764.md) | $12,000 | Dec 16, 2026 |
| [Children of Injured Workers Scholarship](https://financialaid.uoregon.edu/scholarship-bulletin-board) | [University of Oregon](directory/OR/university-of-oregon-209551.md) | $1,000 | Dec 16, 2026 |
| [Indiafest Scholarship](https://easternflorida.academicworks.com/opportunities/14222) | [Eastern Florida State College](directory/FL/eastern-florida-state-college-132693.md) | $1,000 | Dec 18, 2026 |
| [Graduate Student Travel Award (GSTA) Post Travel Application - Part B](https://uwm.academicworks.com/opportunities/24649) | [University of Wisconsin-Milwaukee](directory/WI/university-of-wisconsin-milwaukee-240453.md) |  | Dec 18, 2026 |
| [McDonnell-Douglas Scholarship](https://easternflorida.academicworks.com/opportunities/14332) | [Eastern Florida State College](directory/FL/eastern-florida-state-college-132693.md) |  | Dec 18, 2026 |
| [Bernie W. Simpkins Entrepreneurial Scholarship](https://easternflorida.academicworks.com/opportunities/14217) | [Eastern Florida State College](directory/FL/eastern-florida-state-college-132693.md) | $1,000 | Dec 18, 2026 |
| [Evelyn Rumsey Lord Travel Award - Part 1](https://buffalo.academicworks.com/opportunities/23623) | [University at Buffalo](directory/NY/university-at-buffalo-196088.md) |  | Dec 18, 2026 |
| [Graduate Student Emergency Fund](https://umbc.academicworks.com/opportunities/8815) | [University of Maryland-Baltimore County](directory/MD/university-of-maryland-baltimore-county-163268.md) | $100 | Dec 18, 2026 |
| [James L. Franken Servant Leadership Scholarship](https://www.nwciowa.edu/financial-aid/scholarships) | [Northwestern College](directory/IA/northwestern-college-154101.md) |  | Dec 18, 2026 |
| [Thaddeus Stevens Foundation Scholarship](https://www.stevenscollege.edu/admissions/financial-aid/grants-scholarships/) | [Thaddeus Stevens College of Technology](directory/PA/thaddeus-stevens-college-of-technology-216296.md) |  | Dec 18, 2026 |
| [Section 702 Veterans Access, Choice, & Accountability Act for Non-Resident G.I.Bill¬Æ Students](https://isu.academicworks.com/opportunities/25748) | [Idaho State University](directory/ID/idaho-state-university-142276.md) |  | Dec 18, 2026 |
| [Travel Abroad Scholarships](https://www.evergreen.edu/admissions-and-aid/financial-aid/scholarships) | [The Evergreen State College](directory/WA/evergreen-state-college-235167.md) |  | Dec 18, 2026 |
| [Graduate Student Travel Award (GSTA) Application - Part A](https://uwm.academicworks.com/opportunities/24523) | [University of Wisconsin-Milwaukee](directory/WI/university-of-wisconsin-milwaukee-240453.md) |  | Dec 18, 2026 |
| [National Science Foundation (NSF) STEM Scholarship (TRANSFER)](https://clcillinois.academicworks.com/opportunities/9257) | [College of Lake County](directory/IL/college-of-lake-county-146472.md) | $5,000 | Dec 18, 2026 |
| [Charles & Dianna Colman Scholarship](https://www.rockford.edu/admission/financialaid/programs/) | [Rockford University](directory/IL/rockford-university-148405.md) |  | Dec 18, 2026 |
| [Spring Beginnings Scholarship](https://www.njc.edu/scholarships/spring-beginnings-scholarship-0) | [Northeastern Junior College](directory/CO/northeastern-junior-college-127732.md) | $1,770 | Dec 18, 2026 |
| [Trustee Scholarship](https://www.rockford.edu/admission/financialaid/programs/) | [Rockford University](directory/IL/rockford-university-148405.md) |  | Dec 18, 2026 |
| [VA Education Benefits - Yellow Ribbon Non-Resident Tuition Grant](https://isu.academicworks.com/opportunities/25326) | [Idaho State University](directory/ID/idaho-state-university-142276.md) |  | Dec 18, 2026 |
| [Undergraduate Ronald E. McNair Achievement Program](https://fiu.academicworks.com/opportunities/22786) | [Florida International University](directory/FL/florida-international-university-133951.md) |  | Dec 19, 2026 |
| [Polly E. Sweyer Endowed Scholarship](https://cfcc.academicworks.com/opportunities/24158) | [Cape Fear Community College](directory/NC/cape-fear-community-college-198154.md) |  | Dec 20, 2026 |
| [Richard Palmer Reagan Construction Management Endowed Scholarship](https://cfcc.academicworks.com/opportunities/24319) | [Cape Fear Community College](directory/NC/cape-fear-community-college-198154.md) |  | Dec 20, 2026 |
| [General Electric Hitachi Nuclear Maintenance Technician Scholarship](https://cfcc.academicworks.com/opportunities/24337) | [Cape Fear Community College](directory/NC/cape-fear-community-college-198154.md) |  | Dec 20, 2026 |
| [The Florida Executive Forum "All in" Graduate Business Scholarship](https://fiu.academicworks.com/opportunities/22931) | [Florida International University](directory/FL/florida-international-university-133951.md) |  | Dec 20, 2026 |
| [Yang Innovation Award](https://uri.academicworks.com/opportunities/20232) | [University of Rhode Island](directory/RI/university-of-rhode-island-217484.md) | $1,000 | Dec 20, 2026 |
| [BMCC Completion Grant](https://www.bmcc.cuny.edu/students/scholarships-awards-other-opportunities/scholarship-award-programs-administered-by-bmcc/bmcc-completion-grant/) | [CUNY System Office](directory/NY/cuny-system-office-190035.md) |  | Dec 20, 2026 |
| [TKDA/Cedar Street Architects](https://cod.academicworks.com/opportunities/7294) | [College of DuPage](directory/IL/college-of-dupage-144865.md) | $1,000 | Dec 20, 2026 |
| [BMCC Foundation, Inc. College Xpress Scholarship](https://www.bmcc.cuny.edu/students/scholarships-awards-other-opportunities/bmcc-foundation-inc-college-xpress-scholarship/) | [CUNY System Office](directory/NY/cuny-system-office-190035.md) | $10,000 | Dec 20, 2026 |
| [BMCC Foundation, Inc. Full-Time Scholarship](https://www.bmcc.cuny.edu/students/scholarships-awards-other-opportunities/scholarship-award-programs-administered-by-bmcc/bmcc-foundation-inc-full-time-scholarship/) | [CUNY System Office](directory/NY/cuny-system-office-190035.md) | $10,000 | Dec 20, 2026 |
| [Joseph W. and Kenneth P. Kogut Brothers of New York Mills Economic Development Award](https://buffalo.academicworks.com/opportunities/25359) | [University at Buffalo](directory/NY/university-at-buffalo-196088.md) | $7,340 | Dec 21, 2026 |
| [Hutchison & Foreman Committing to Justice Scholarship](https://www.cuw.edu/admissions/financial-aid/scholarships-grants.html) | [Concordia University-Wisconsin](directory/WI/concordia-university-wisconsin-238616.md) |  | Dec 21, 2026 |
| [Admission Transfer Scholarships](https://www.cmich.edu/academics/honors-program/current-students/admission-current-transfer-students) | [Central Michigan University](directory/MI/central-michigan-university-169248.md) | $2,500 | Dec 21, 2026 |
| [Business Connect Scholarship](https://online.uwa.edu/tuition/scholarships-partnerships/business-connect/) | [University of West Alabama](directory/AL/university-of-west-alabama-101587.md) | $50 | Dec 21, 2026 |
| [Renewed Horizons Scholarship](https://law.mc.edu/admissions/tuition-financial-aid/scholarships) | [Mississippi College](directory/MS/mississippi-college-176053.md) |  | Dec 21, 2026 |
| [Renewed Horizons Scholarship](https://financialaid.uoregon.edu/scholarship-bulletin-board) | [University of Oregon](directory/OR/university-of-oregon-209551.md) | $1,000 | Dec 21, 2026 |
| [Renewed Horizons Scholarship](https://www.zidelawgroup.com/scholarship) | [Midland College](directory/TX/midland-college-226806.md) | $1,000 | Dec 21, 2026 |
| [Matthew Scarpati Scholarship Fund](https://buffalo.academicworks.com/opportunities/26378) | [University at Buffalo](directory/NY/university-at-buffalo-196088.md) | $3,240 | Dec 21, 2026 |
| [Hutchison & Foreman Committing to Justice Scholarship](https://www.cuaa.edu/admissions/financial-aid/scholarships-grants.html) | [Concordia University Ann Arbor](directory/MI/concordia-university-ann-arbor-169363.md) |  | Dec 21, 2026 |
| [ACES Student Scholarships](https://aces.illinois.edu/student-opportunities/financial-aid-scholarships) | [University of Illinois Urbana-Champaign](directory/IL/university-of-illinois-urbana-champaign-145637.md) |  | Dec 22, 2026 |
| [Sherry Wagner-Henry Scholarship in the Creative Arts and Entrepreneurship](https://wisc.academicworks.com/opportunities/109124) | [University of Wisconsin-Madison](directory/WI/university-of-wisconsin-madison-240444.md) | $100–$1,000 | Dec 22, 2026 |
| [The Lyceum Scholars Program](https://www.clemson.edu/centers-institutes/capitalism/lyceum/scholars.html) | [Clemson University](directory/SC/clemson-university-217882.md) | $60,000 | Dec 22, 2026 |
| [Department of English General Scholarship](https://towson.academicworks.com/opportunities/9708) | [Towson University](directory/MD/towson-university-164076.md) | $500 | Dec 23, 2026 |
| [Stanley S Cissell Scholarship](https://ubalt.academicworks.com/opportunities/3926) | [University of Baltimore](directory/MD/university-of-baltimore-161873.md) |  | Dec 23, 2026 |
| [ValueCPR Scholarship Program](https://www.midwifery.edu/scholarship-resources/) | [Midwives College of Utah](directory/UT/midwives-college-of-utah-480985.md) |  | Dec 27, 2026 |
| [Value CPR Foundation Scholarship](https://www.cuaa.edu/admissions/financial-aid/scholarships-grants.html) | [Concordia University Ann Arbor](directory/MI/concordia-university-ann-arbor-169363.md) |  | Dec 27, 2026 |
| [Value CPR Foundation Scholarship](https://www.cuw.edu/admissions/financial-aid/scholarships-grants.html) | [Concordia University-Wisconsin](directory/WI/concordia-university-wisconsin-238616.md) |  | Dec 27, 2026 |
| [Lawyers of Tomorrow Scholarship](https://www.cuw.edu/admissions/financial-aid/scholarships-grants.html) | [Concordia University-Wisconsin](directory/WI/concordia-university-wisconsin-238616.md) | $1,000 | Dec 28, 2026 |
| [Lawyers of Tomorrow Scholarship](https://financialaid.uoregon.edu/scholarship-bulletin-board) | [University of Oregon](directory/OR/university-of-oregon-209551.md) | $1,000 | Dec 28, 2026 |
| [Lawyers of Tomorrow Scholarship](https://www.cuaa.edu/admissions/financial-aid/scholarships-grants.html) | [Concordia University Ann Arbor](directory/MI/concordia-university-ann-arbor-169363.md) | $1,000 | Dec 28, 2026 |
| [Baptist Health Foundation Scholarships](https://www.bhclr.edu/admissions/financial-aid/financial-aid-overview/) | [Baptist Health College Little Rock](directory/AR/baptist-health-college-little-rock-106546.md) |  | Dec 28, 2026 |
| [Single Parent Scholarship](https://law.mc.edu/admissions/tuition-financial-aid/scholarships) | [Mississippi College](directory/MS/mississippi-college-176053.md) |  | Dec 28, 2026 |
| [Kathleen G. Arthur Scholarship Endowment for International Study in Art History in Florence, Italy](https://jmu.academicworks.com/opportunities/16449) | [James Madison University](directory/VA/james-madison-university-232423.md) |  | Dec 29, 2026 |
| [Yap State Scholarship](https://www.uog.edu/financial-aid/scholarships) | [University of Guam](directory/GU/university-of-guam-240754.md) |  | Dec 29, 2026 |
| [International Programs Scholarship - Summer Application](https://fsu.academicworks.com/opportunities/43621) | [Florida State University](directory/FL/florida-state-university-134097.md) |  | Dec 30, 2026 |
| [Chatelain Endowment for Experiential Opportunities](https://lsu.academicworks.com/opportunities/46194) | [Louisiana State University and Agricultural & Mechanical College](directory/LA/louisiana-state-university-and-agricultural-and-mechanical-college-159391.md) |  | Dec 30, 2026 |
| [SoHE Career & Leadership Development](https://wisc.academicworks.com/opportunities/106630) | [University of Wisconsin-Madison](directory/WI/university-of-wisconsin-madison-240444.md) | $1,000 | Dec 30, 2026 |
| [The Aspira Capital Management and Wright Foundation Scholarship for Students Pursuing Degrees In STEM](https://hostos.academicworks.com/opportunities/5557) | [CUNY Hostos Community College](directory/NY/cuny-hostos-community-college-190585.md) | $6,000 | Dec 30, 2026 |
| [RMD Law 2026 Scholarship Opportunity](https://law.mc.edu/admissions/tuition-financial-aid/scholarships) | [Mississippi College](directory/MS/mississippi-college-176053.md) |  | Dec 30, 2026 |
| [SMECO Future Engineers Endowed Scholarship](https://csmd.academicworks.com/opportunities/7413) | [College of Southern Maryland](directory/MD/college-of-southern-maryland-162122.md) | $1,000 | Dec 31, 2026 |
| [The Joseph E. Schechter Scholarship Fund](https://xavier.academicworks.com/opportunities/15532) | [Xavier University](directory/OH/xavier-university-206622.md) |  | Dec 31, 2026 |
| [Robert H. McDonald Jr. Scholarship](https://xavier.academicworks.com/opportunities/15502) | [Xavier University](directory/OH/xavier-university-206622.md) |  | Dec 31, 2026 |
| [Dr. Martin B. Gerowitz Memorial MHSA Scholarship](https://xavier.academicworks.com/opportunities/15788) | [Xavier University](directory/OH/xavier-university-206622.md) |  | Dec 31, 2026 |
| [Dr. Barton A. Cohen Scholarship](https://evms.academicworks.com/opportunities/2522) | [Eastern Virginia Medical School](directory/VA/eastern-virginia-medical-school-231970.md) | $7,950 | Dec 31, 2026 |
| [The Warsof Family Scholarship](https://evms.academicworks.com/opportunities/2635) | [Eastern Virginia Medical School](directory/VA/eastern-virginia-medical-school-231970.md) | $2,400 | Dec 31, 2026 |
| [Virginia Oncology Associates Scholarship](https://evms.academicworks.com/opportunities/2646) | [Eastern Virginia Medical School](directory/VA/eastern-virginia-medical-school-231970.md) | $6,400 | Dec 31, 2026 |
| [Frank Poole Memorial Cybersecurity Scholarship](https://csmd.academicworks.com/opportunities/7630) | [College of Southern Maryland](directory/MD/college-of-southern-maryland-162122.md) | $666 | Dec 31, 2026 |
| [SFS Cybercorps + AI](https://umbc.academicworks.com/opportunities/8229) | [University of Maryland-Baltimore County](directory/MD/university-of-maryland-baltimore-county-163268.md) | $27,000–$37,000 | Dec 31, 2026 |
| [Tri-County (MD) Alumnae Chapter of Delta Sigma Theta Sorority Inc. Scholarship](https://csmd.academicworks.com/opportunities/7450) | [College of Southern Maryland](directory/MD/college-of-southern-maryland-162122.md) | $500 | Dec 31, 2026 |
| [Supplemental Awards](https://www.wku.edu/financialaid/scholarships/awards/supplemental.php) | [Western Kentucky University](directory/KY/western-kentucky-university-157951.md) | $1,500 | Dec 31, 2026 |
| [Dominguez Firm Scholarships](https://dominguezfirm.com/scholarships/) | [Midland College](directory/TX/midland-college-226806.md) |  | Dec 31, 2026 |
| [Lyn R. Briggs, LPN Memorial Scholarship](https://tompkinscortland.academicworks.com/opportunities/588) | [Tompkins Cortland Community College](directory/NY/tompkins-cortland-community-college-196565.md) | $200 | Dec 31, 2026 |
| [JWU Visit Award/Grant](https://catalog.jwu.edu/financingyourdegree/financialaid/institutionalaid/) | [Johnson & Wales University-Providence](directory/RI/johnson-and-wales-university-providence-217235.md) | $3,000 | Dec 31, 2026 |
| [Homefront Scholars: Military Spouse Scholarship](https://nwswb.edu/programs/scholarships/) | [Northwest School of Wooden Boat Building](directory/WA/northwest-school-of-wooden-boat-building-458140.md) | $1,000 | Dec 31, 2026 |
| Walter J & Ada Kraeger Memorial Scholarship | [Lamar University](directory/TX/lamar-university-226091.md) |  | Dec 31, 2026 |
| [Baltimore City Fire Department Fire and Future Scholarship:](https://waldorf.edu/tuition-financing/scholarships/online-scholarships/baltimore-city-fire-department-fire-and-future-scholarship/) | [Waldorf University](directory/IA/waldorf-university-154518.md) |  | Dec 31, 2026 |
| [Life Reimagined First-Gen Scholarship](https://allegheny.edu/cost-and-aid/scholarship-opportunities/) | [Allegheny College](directory/PA/allegheny-college-210669.md) |  | Dec 31, 2026 |
| [William H. and Marianne E. Browning Memorial Scholarship](https://frederick.academicworks.com/opportunities/9761) | [Frederick Community College](directory/MD/frederick-community-college-162557.md) |  | Dec 31, 2026 |
| [Congratulations for being selected as a First-time Freshman to receive a scholarship](https://www.wku.edu/financialaid/scholarships/award.php) | [Western Kentucky University](directory/KY/western-kentucky-university-157951.md) |  | Dec 31, 2026 |
| [VFW Military Scholarships](https://www.kean.edu/offices/veteran-student-services/veteran-student-scholarships) | [Kean University](directory/NJ/kean-university-185262.md) | $3,000 | Dec 31, 2026 |
| [E. Lynn and Betty M. Follin Scholarship](https://frederick.academicworks.com/opportunities/9606) | [Frederick Community College](directory/MD/frederick-community-college-162557.md) |  | Dec 31, 2026 |
| [Church Related Grants](https://www.covenant.edu/admissions/costs/aid.html) | [Covenant College](directory/GA/covenant-college-139393.md) | $1,000–$5,000 | Dec 31, 2026 |
| [Passport Initiative](https://northwestern.academicworks.com/opportunities/2805) | [Northwestern University](directory/IL/northwestern-university-147767.md) | $185 | Dec 31, 2026 |
| [NYC Injury Attorneys P.C. Essay Competition $500 Scholarship](https://www.cuchicago.edu/admission-aid/undergraduate-admission-aid/grants-scholarships-and-awards/) | [Concordia University-Chicago](directory/IL/concordia-university-chicago-144351.md) | $500 | Dec 31, 2026 |
| [Rise Above Scholarship](https://www.lasell.edu/tuition-and-aid/types-of-financial-aid/scholarships-and-grants.html) | [Lasell University](directory/MA/lasell-university-166391.md) | $1,000 | Dec 31, 2026 |
| [Automatic Scholarships](https://www.wku.edu/financialaid/scholarships/) | [Western Kentucky University](directory/KY/western-kentucky-university-157951.md) |  | Dec 31, 2026 |
| [Julia Cook Scholarship](https://tompkinscortland.academicworks.com/opportunities/598) | [Tompkins Cortland Community College](directory/NY/tompkins-cortland-community-college-196565.md) | $500 | Dec 31, 2026 |
| [President Leonard Savignano Endowed Scholarship](https://westfield.academicworks.com/opportunities/3167) | [Westfield State University](directory/MA/westfield-state-university-168263.md) |  | Dec 31, 2026 |
| [Blankstyle Scholarship Fund](https://www.blankstyle.com/blankstyle-scholarship-fund) | [Capitol Technology University](directory/MD/capitol-technology-university-162061.md) | $1,000 | Dec 31, 2026 |
| [Wampner-Hoffmyer Scholarship Fund](https://www.ctsfw.edu/admission/financial-aid/scholarships/) | [Concordia Theological Seminary](directory/IN/concordia-theological-seminary-150288.md) | $16,000 | Dec 31, 2026 |
| [Take the Lead Scholarship ($8,000)](https://home.norwich.edu/on/admissions-aid/scholarships-awards-military-benefits) | [Norwich University](directory/VT/norwich-university-230995.md) | $8,000 | Dec 31, 2026 |
| [Guardian Scholars](https://coloradomesa.academicworks.com/opportunities/13701) | [Colorado Mesa University](directory/CO/colorado-mesa-university-127556.md) |  | Dec 31, 2026 |
| [Michigan Fellowship](https://rcu.edu/admissions/first-year-and-transfer/paying-for-college/) | [Rochester University](directory/MI/rochester-university-170967.md) | $10,000 | Dec 31, 2026 |
| [Excel Scholarship](https://www.southeastern.edu/admin/lead_dev/excel_scholarships/) | [Southeastern Louisiana University](directory/LA/southeastern-louisiana-university-160612.md) | $4,000 | Dec 31, 2026 |
| [Dr. Robert and Elaine Martin Study Abroad Travel Scholarship](https://westfield.academicworks.com/opportunities/3210) | [Westfield State University](directory/MA/westfield-state-university-168263.md) |  | Dec 31, 2026 |
| [CSA Scholarship](https://tompkinscortland.academicworks.com/opportunities/631) | [Tompkins Cortland Community College](directory/NY/tompkins-cortland-community-college-196565.md) | $50–$150 | Dec 31, 2026 |
| [The Virginia Tech Tribal Match Scholarship](https://vt.academicworks.com/opportunities/60463) | [Virginia Polytechnic Institute and State University](directory/VA/virginia-polytechnic-institute-and-state-university-233921.md) | $2,500 | Dec 31, 2026 |

</details>

<details>
<summary><b>Open to any school</b></summary>

| Scholarship | From | Amount | Deadline |
| --- | --- | --- | --- |
| [Truman Scholarship](https://scholarships.berkeley.edu/truman/) | Truman Foundation | $30,000 | Dec 16, 2026 |
| [ARIEF Scholarship](https://personalizationpros.org/the-foundation/scholarship-program/) | Awards and Recognition Industry Education Foundation |  | Dec 16, 2026 |
| [Wellroot Family Services Scholarship Program](https://learnmore.scholarsapply.org/wellrootscholarship/) | Wellroot | $3,000 | Dec 16, 2026 |
| [Flight Training Scholarships](https://www.eaa.org/eaa/learn-to-fly/scholarships/eaa-flight-training-scholarships) | Experimental Aircraft Association (EAA) |  | Dec 16, 2026 |
| [Post-Secondary Scholarships](https://www.eaa.org/eaa/learn-to-fly/scholarships/post-secondary-scholarships) | Experimental Aircraft Association (EAA) |  | Dec 16, 2026 |
| [Children of Injured Workers Scholarship](https://www.miracosta.edu/student-services/financial-aid/types-of-aid/scholarships/outside-scholarship-resources.html) | Miracosta College Foundation | $1,000 | Dec 16, 2026 |
| The Christina and John Anagnos Educational Foundation | The Christina and John Anagnos Educational Foundation |  | Dec 16, 2026 |
| [Muriel T. Yang Surgical Education Award](https://wtsnet.org/trainee-resources/scholarships/yang-scholarship/) | Women in Thoracic Surgery | $4,000 | Dec 16, 2026 |
| [ARIEF Scholarship Program](https://personalizationpros.org/the-foundation/scholarship-program/) | Awards and Recognition Industry Education Foundation |  | Dec 16, 2026 |
| [Children of Injured Workers Scholarship](https://www.hoggattlaw.com/children-of-injured-workers-scholarship) | Hoggatt Injury Law | $1,000 | Dec 16, 2026 |
| [Equitable Excellence Scholarship](https://www.bartlesvillescholars.org/scholarship-lookup) | Young Scholars of Bartlesville Inc | $2,500–$5,000 | Dec 17, 2026 |
| [Yoseloff Scholarship-SABR Analytics Conference](https://sabr.org/scholarships) | Society for American Baseball Research Inc |  | Dec 18, 2026 |
| [GFOA Scholarships](https://www.gfoa.org/gfoa-scholarships) | Government Finance Officers Association (GFOA) | $5,000–$30,000 | Dec 18, 2026 |
| [HSVMA Compassionate Care Veterinary Student Scholarships](https://www.hsvma.org/index.php?option=com_content&view=article&id=1020:hsvma-compassionate-care-veterinary-student-scholarships&catid=23:students&Itemid=203) | Humane Society Veterinary Medical Association | $5,000 | Dec 18, 2026 |
| [Autism Scholarship Contest](https://www.jkphoenixpersonalinjuryattorney.com/autism-scholarship-contest/) | Kelly Law Team |  | Dec 18, 2026 |
| [AIERF PAREA Scholarship](https://aierf.org/scholarships/) | Appraisal Institute Education and Relief Foundation | $4,500 | Dec 18, 2026 |
| [Angela Award](https://www.nsta.org/awards-and-recognition-program#angela) | National Science Teachers Association | $20,000 | Dec 18, 2026 |
| [Michigan Council for Exceptional Children Scholarship](https://michigancec.org/michigan-cec-awards) | Michigan Council for Exceptional Children | $1,500 | Dec 18, 2026 |
| [Jeffrey L. Esser Career Development Scholarship](https://www.gfoa.org/academic-scholarships) | Government Finance Officers Association | $5,000–$30,000 | Dec 18, 2026 |
| [US Hydro 2027 Undergraduate Mentorship Program Scholarship](https://www.thsoa.org/scholarships) | The Hydrographic Society of America |  | Dec 18, 2026 |
| [Sarah Langs Women in Baseball Analytics Scholarship](https://sabr.org/scholarships) | Society for American Baseball Research Inc |  | Dec 18, 2026 |
| [Negro Leagues Committee High School Essay Contest](https://sabr.org/scholarships) | Negro Leagues Committee of the Society for American Baseball Research | $1,000 | Dec 18, 2026 |
| [Neil Dierks Scholarship](https://nppc.org/get-involved/education-programs/) | National Pork Producers Council |  | Dec 18, 2026 |
| [SoCal Filipinos Next Generation Leaders Scholarship](https://socalfilipinos.org/scholarship) | SoCal Filipinos | $2,500 | Dec 18, 2026 |
| [Frank L. Greathouse Government Accounting Scholarship](https://www.gfoa.org/scholarships) | Government Finance Officers Association | $5,000–$30,000 | Dec 18, 2026 |
| Pchs Volleyball Booster Club Scholarship | Pchs Volleyball Booster Club |  | Dec 19, 2026 |
| [SOMOS Scholarship](https://www.somosfoundation.org/scholarship) | Utah Somos Foundation |  | Dec 19, 2026 |
| [William Woods Scholarship](https://www.midamericahorseshow.com/williamwoodsscholarship) | William Woods University |  | Dec 19, 2026 |
| [TAPCO Scholarships](https://www.tapcocu.org/Scholarships) | TAPCO Credit Union (Washington) | $2,500 | Dec 20, 2026 |
| [ECC Scholarships](https://www.elcamino.edu/admissions/finances/financial-aid/scholarships.php) | EL CAMINO COMMUNITY COLLEGE District Foundation |  | Dec 20, 2026 |
| [Committing to Justice Scholarship](https://www.fightsforright.com/news/fort-worth-tx-law-firm-announces-newest-1-500-winner-of-committing-to-justice-scholarship) | Hutchison & Foreman | $1,500 | Dec 21, 2026 |
| [Fort Worth, TX Law Firm Announces Newest $1,500 Winner of Committing to Justice Scholarship](https://www.fightsforright.com/news/fort-worth-tx-law-firm-announces-newest-1-500-winner-of-committing-to-justice-scholarship) | Hutchison & Foreman | $1,500 | Dec 21, 2026 |
| [Equitable Excellence Scholarship® Program](https://scholarshipamerica.org/scholarship/equitableexcellence/) | Equitable Foundation | $5,000 | Dec 22, 2026 |
| [Equitable Excellence Scholarship](https://scholarshipamerica.org/scholarship/equitableexcellence/) | Equitable Foundation |  | Dec 22, 2026 |
| Richard W Murdoch Scholarship Fund | Richard W Murdoch Scholarship Fund |  | Dec 25, 2026 |
| [ValueCPR Scholarship Program](https://www.cei.edu/scholarships) | College of Eastern Idaho Foundation Inc | $1,500 | Dec 27, 2026 |
| [ValueCPR Scholarship](https://www.miracosta.edu/student-services/financial-aid/types-of-aid/scholarships/outside-scholarship-resources.html) | Miracosta College Foundation | $1,500 | Dec 27, 2026 |
| [Value CPR Foundation Scholarship](https://www.valuecpr.com/value-cpr-scholarship-program/) | Value CPR Foundation | $1,500 | Dec 27, 2026 |
| [Dreams Without Borders Scholarship](https://www.immigrationabogado.com/scholarship) | Immigration Legal Advisors | $1,000 | Dec 28, 2026 |
| [Lawyers of Tomorrow Scholarship](https://www.diquattrolawoffices.com/scholarship) | The Law Offices of James F. DiQuattro | $1,000 | Dec 28, 2026 |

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
| [University of Wisconsin-Milwaukee](directory/WI/university-of-wisconsin-milwaukee-240453.md) | WI | 1,049 |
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
