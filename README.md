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
      <td align="center"><b>53,532</b><br /><sub>open right now</sub></td>
    </tr>
  </table>

  <sub>Listings updated Dec 6, 2026. This page, the directory and the spreadsheet are rebuilt from the database every day.</sub>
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
| [Miriam Williford Scholarship](https://umass.academicworks.com/opportunities/28387) | [University of Massachusetts-Amherst](directory/MA/university-of-massachusetts-amherst-166629.md) |  | Dec 7, 2026 |
| [John Bell Construction Scholarship](https://fiu.academicworks.com/opportunities/22722) | [Florida International University](directory/FL/florida-international-university-133951.md) |  | Dec 7, 2026 |
| [Tina Allen Developmental Education Memorial Scholarship](https://morainevalley.academicworks.com/opportunities/2972) | [Moraine Valley Community College](directory/IL/moraine-valley-community-college-147378.md) | $666 | Dec 7, 2026 |
| [Daniel and Gail Alexander Scholarships](https://buffalo.academicworks.com/opportunities/24199) | [University at Buffalo](directory/NY/university-at-buffalo-196088.md) |  | Dec 7, 2026 |
| [Panorama Travel Scholarship](https://fiu.academicworks.com/opportunities/22923) | [Florida International University](directory/FL/florida-international-university-133951.md) |  | Dec 7, 2026 |
| [Steven Kasin Operating Scholarship](https://www.towson.edu/chp/departments/kinesiology/scholarships.html) | [Towson University](directory/MD/towson-university-164076.md) |  | Dec 7, 2026 |
| [George Krambles Transportation Scholarship](https://utc.uic.edu/engage/scholarships-and-funding/krambles-award/) | [University of Illinois Chicago](directory/IL/university-of-illinois-chicago-145600.md) | $1,000 | Dec 7, 2026 |
| [David M. Rosenberg Scholarship for Jewish Studies Majors](https://liberalarts.utexas.edu/scjs/undergraduate-studies/scholarships/majors-minors.html) | [The University of Texas at Austin](directory/TX/university-of-texas-at-austin-228778.md) | $2,000 | Dec 7, 2026 |
| [David M. Rosenberg Scholarship for Jewish Studies Majors](https://liberalarts.utexas.edu/scjs/undergraduate-studies/scholarships/majors-minors.html) | [The University of Texas at Austin](directory/TX/university-of-texas-at-austin-228778.md) | $2,000 | Dec 7, 2026 |
| [Lifeguard Heroes Scholarship](https://www.cuw.edu/admissions/financial-aid/scholarships-grants.html) | [Concordia University-Wisconsin](directory/WI/concordia-university-wisconsin-238616.md) | $1,000 | Dec 7, 2026 |
| [Steve Kasin Scholarship](https://towson.academicworks.com/opportunities/10047) | [Towson University](directory/MD/towson-university-164076.md) | $1,000 | Dec 7, 2026 |
| [Palliative Medicine Excellence Fund for Medical Students](https://buffalo.academicworks.com/opportunities/24602) | [University at Buffalo](directory/NY/university-at-buffalo-196088.md) |  | Dec 7, 2026 |
| [Lifeguard Heroes Scholarship](https://www.cuaa.edu/admissions/financial-aid/scholarships-grants.html) | [Concordia University Ann Arbor](directory/MI/concordia-university-ann-arbor-169363.md) | $1,000 | Dec 7, 2026 |
| [Vazquez Family Medical Student Scholarship](https://buffalo.academicworks.com/opportunities/25277) | [University at Buffalo](directory/NY/university-at-buffalo-196088.md) |  | Dec 7, 2026 |
| [University+ Scholarship Application](https://umass.academicworks.com/opportunities/28368) | [University of Massachusetts-Amherst](directory/MA/university-of-massachusetts-amherst-166629.md) |  | Dec 7, 2026 |
| [David A. Cole Scholarship](https://umass.academicworks.com/opportunities/28389) | [University of Massachusetts-Amherst](directory/MA/university-of-massachusetts-amherst-166629.md) |  | Dec 7, 2026 |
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
| [William Randolph Hearst Foundation COPA Scholarship](https://ubalt.academicworks.com/opportunities/4073) | [University of Baltimore](directory/MD/university-of-baltimore-161873.md) |  | Dec 11, 2026 |
| [Rada Scholarship in AI and Healthcare](https://umbc.academicworks.com/opportunities/9218) | [University of Maryland-Baltimore County](directory/MD/university-of-maryland-baltimore-county-163268.md) | $1,000 | Dec 11, 2026 |
| [Schneider National Scholarship](https://wisc.academicworks.com/opportunities/114545) | [University of Wisconsin-Madison](directory/WI/university-of-wisconsin-madison-240444.md) | $2,500 | Dec 11, 2026 |
| [Epic Systems Scholarship](https://wisc.academicworks.com/opportunities/114542) | [University of Wisconsin-Madison](directory/WI/university-of-wisconsin-madison-240444.md) | $2,500 | Dec 11, 2026 |
| [Career & Technical Award Honoring John L. & Virginia S. Wandrisco](https://westmoreland.academicworks.com/opportunities/3161) | [Westmoreland County Community College](directory/PA/westmoreland-county-community-college-216825.md) |  | Dec 11, 2026 |
| [Edward & Diane Zore Honors College Scholarship](https://uwm.academicworks.com/opportunities/26604) | [University of Wisconsin-Milwaukee](directory/WI/university-of-wisconsin-milwaukee-240453.md) |  | Dec 11, 2026 |
| [D. Randall Beirne Undergraduate Scholarship](https://ubalt.academicworks.com/opportunities/3964) | [University of Baltimore](directory/MD/university-of-baltimore-161873.md) |  | Dec 11, 2026 |
| [Tabak Law Excellence Scholarship](https://uwm.academicworks.com/opportunities/25807) | [University of Wisconsin-Milwaukee](directory/WI/university-of-wisconsin-milwaukee-240453.md) |  | Dec 11, 2026 |
| [Realta Fusion Scholarship](https://wisc.academicworks.com/opportunities/114551) | [University of Wisconsin-Madison](directory/WI/university-of-wisconsin-madison-240444.md) | $5,000 | Dec 11, 2026 |
| [James Reed Scholarship](https://trinidadstate.academicworks.com/opportunities/2464) | [Trinidad State College](directory/CO/trinidad-state-college-128258.md) | $500 | Dec 11, 2026 |
| [Froedtert Memorial Hospital Scholarship](https://www.matc.edu/costs-scholarships-aid/scholarships.html) | [Milwaukee Area Technical College](directory/WI/milwaukee-area-technical-college-239248.md) |  | Dec 11, 2026 |
| [California College Promise Grant](https://www.mjc.edu/financialaid/ccpg.html) | [Modesto Junior College](directory/CA/modesto-junior-college-118976.md) | $8,250 | Dec 11, 2026 |
| [Missions Programs & Scholarships](https://www.liberty.edu/student-financial-services/scholarships/missionary-scholarships/) | [Liberty University](directory/VA/liberty-university-232557.md) |  | Dec 11, 2026 |
| [Froedtert Scholarships](https://www.matc.edu/costs-scholarships-aid/froedtert-scholarship.html) | [Milwaukee Area Technical College](directory/WI/milwaukee-area-technical-college-239248.md) | $500 | Dec 11, 2026 |
| [Spring 2027 Transfer Scholarships](https://uca.edu/scholarships/incoming-transfers/) | [University of Central Arkansas](directory/AR/university-of-central-arkansas-106704.md) | $4,000 | Dec 11, 2026 |
| [West Suburban Irish Horticulture Study Abroad Scholarship](https://cod.academicworks.com/opportunities/7336) | [College of DuPage](directory/IL/college-of-dupage-144865.md) | $2,500 | Dec 11, 2026 |
| [Chai Ho and F.Y. Chiu Scholarship](https://www.qcc.cuny.edu/scholarships/index.html) | [CUNY System Office](directory/NY/cuny-system-office-190035.md) |  | Dec 11, 2026 |
| [Gene Haas Foundation Scholarship](https://www.chapman.edu/engineering/engineering-scholarships/gene-haas-foundation-scholarship.aspx) | [Chapman University](directory/CA/chapman-university-111948.md) | $2,500 | Dec 11, 2026 |
| [Center for Photographic Art Scholarship](https://www.mpc.edu/admissions-financial-aid/paying-for-college/financial-aid/scholarships.html) | [Monterey Peninsula College](directory/CA/monterey-peninsula-college-119067.md) | $6,000 | Dec 12, 2026 |
| [A Bright Start Scholarship](https://www.csn.edu/csn-bright-star-scholarship) | [College of Southern Nevada](directory/NV/college-of-southern-nevada-182005.md) |  | Dec 13, 2026 |
| [Michella McMaster Endowed Scholarship](https://depaul.academicworks.com/opportunities/57499) | [DePaul University](directory/IL/depaul-university-144740.md) |  | Dec 13, 2026 |
| [CSN Bright Start Scholarship](https://www.csn.edu/csn-bright-star-scholarship) | [College of Southern Nevada](directory/NV/college-of-southern-nevada-182005.md) |  | Dec 13, 2026 |
| [Medill Local Travel Reimbursement](https://northwestern.academicworks.com/opportunities/2785) | [Northwestern University](directory/IL/northwestern-university-147767.md) | $150 | Dec 13, 2026 |
| [Vincent de Paul Ministry of Service Endowed Scholarship](https://depaul.academicworks.com/opportunities/57586) | [DePaul University](directory/IL/depaul-university-144740.md) |  | Dec 13, 2026 |
| [Jacob F. Opel Memorial Scholarship](https://www.grandview.edu/admissions/financial-aid/scholarships-grants) | [Grand View University](directory/IA/grand-view-university-153375.md) | $2,000 | Dec 13, 2026 |
| [Dr. H. Woods Bowman Endowed Award](https://depaul.academicworks.com/opportunities/56992) | [DePaul University](directory/IL/depaul-university-144740.md) |  | Dec 13, 2026 |
| [Iron Range Engineering S-STEM Scholarship](https://mnsu.academicworks.com/opportunities/26170) | [Minnesota State University-Mankato](directory/MN/minnesota-state-university-mankato-173920.md) | $10,000 | Dec 13, 2026 |
| [Gumpertz and Paumier Master's Scholarship](https://graduate.oregonstate.edu/awards/gumpertz-and-paumier-masters-scholarship) | [Oregon State University](directory/OR/oregon-state-university-209542.md) | $2,000 | Dec 14, 2026 |
| [Challenge Yourself Scholarship](https://financialaid.uoregon.edu/scholarship-bulletin-board) | [University of Oregon](directory/OR/university-of-oregon-209551.md) |  | Dec 14, 2026 |
| [Gold Law firm Scholarship](https://www.mckendree.edu/offices/financial-aid/undergraduate/first-year/additional-scholarships.php) | [McKendree University](directory/IL/mckendree-university-147013.md) | $1,000 | Dec 14, 2026 |
| [Evans & Dixon Diversity Scholarship Fund](https://slu.academicworks.com/opportunities/23301) | [Saint Louis University](directory/MO/saint-louis-university-179159.md) | $1,500 | Dec 14, 2026 |
| [Supporting Prisoners' Families Scholarship](https://www.cuaa.edu/admissions/financial-aid/scholarships-grants.html) | [Concordia University Ann Arbor](directory/MI/concordia-university-ann-arbor-169363.md) | $3,000 | Dec 14, 2026 |
| [Dissertation Fellowship](https://www.slu.edu/academics/graduate/graduate-scholarships-fellowships-assistantships-awards.php) | [Saint Louis University](directory/MO/saint-louis-university-179159.md) | $33,000 | Dec 14, 2026 |
| [Grace S. Hampel Scholarship - Entering Students](https://berkshirecc.academicworks.com/opportunities/6056) | [Berkshire Community College](directory/MA/berkshire-community-college-164775.md) |  | Dec 14, 2026 |
| [BCC Foundation Scholarship - Entering Students](https://berkshirecc.academicworks.com/opportunities/5977) | [Berkshire Community College](directory/MA/berkshire-community-college-164775.md) |  | Dec 14, 2026 |
| [Neighbor-to-Neighbor Grant](https://berkshirecc.academicworks.com/opportunities/6152) | [Berkshire Community College](directory/MA/berkshire-community-college-164775.md) | $1,000 | Dec 14, 2026 |
| [AC Foundation Diane Flatland Scholarship](https://alvincollege.academicworks.com/opportunities/2895) | [Alvin Community College](directory/TX/alvin-community-college-222567.md) | $3,500 | Dec 14, 2026 |
| [Alvin College Respiratory Care Program Scholarship](https://alvincollege.academicworks.com/opportunities/2693) | [Alvin Community College](directory/TX/alvin-community-college-222567.md) |  | Dec 14, 2026 |
| [The Simon Law Firm PC Endowed Diversity Scholarship](https://slu.academicworks.com/opportunities/23303) | [Saint Louis University](directory/MO/saint-louis-university-179159.md) | $1,875 | Dec 14, 2026 |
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
| [James Graham Brown Scholars Program](https://www.thomasmore.edu/admissions/scholarships-financial-aid/scholarships) | [Thomas More University](directory/KY/thomas-more-university-157809.md) |  | Dec 15, 2026 |
| [North American Van Lines Military Scholarship](https://equity.psu.edu/offices/veterans-programs/scholarships) | [Pennsylvania State University-Main Campus](directory/PA/pennsylvania-state-university-main-campus-214777.md) | $1,000 | Dec 15, 2026 |

</details>

<details>
<summary><b>Open to any school</b></summary>

| Scholarship | From | Amount | Deadline |
| --- | --- | --- | --- |
| [Dedicated Volunteer Scholarship](https://www.accesslex.org/databank) | Accesslex Institute |  | Dec 7, 2026 |
| [CCCAT Community Service Scholarship](https://www.cccat.org/cccat-community-service-scholarship.html) | Cross Country Coaches Association of Texas |  | Dec 7, 2026 |
| The Sal Gargiulo Local 12 Scholarship Fund | The Sal Gargiulo Local 12 Scholarship Fund |  | Dec 7, 2026 |
| [Henley & Henley Law Scholarship](https://www.lsc.edu/foundation/scholarship-opportunities/external-scholarship-opportunities/) | Lake Superior College Foundation Inc |  | Dec 7, 2026 |
| [Horticultural Scholarship](https://plantwny.com/scholarships/) | Western New York Nurserymen'S Association Foundation Inc |  | Dec 7, 2026 |
| [LAFCA Ruth Batchelor Scholarship](https://www.moorparkcollege.edu/departments/student-services/scholarship-office/scholarship-search-databases) | Los Angeles Film Critics Association (LAFCA), with support from Rotten Tomatoes | $3,000 | Dec 7, 2026 |
| [Tx.Milesplit Scholarship](https://www.cccat.org/txmilesplit-scholarship.html) | Cross Country Coaches Association of Texas |  | Dec 7, 2026 |
| [North Carolina State Elks Association Nursing Scholarship](https://www.ncelks.org/nursing-scholarship) | North Carolina State Elks Association | $1,000 | Dec 8, 2026 |
| [Thierry Rautureau Scholarship Fund](https://www.afseattle.org/learn-french/scholarships/) | Alliance Francaise De Seattle |  | Dec 8, 2026 |
| [TAAC Hailey King Memorial Scholarship](https://www.lccc.edu/paying-for-college/scholarships/transfer-scholarships/) | Lehigh Carbon Community College Foundation | $1,000 | Dec 9, 2026 |
| [Undergraduate Transfer Scholarship](https://www.jkcf.org/our-scholarships/undergraduate-transfer-scholarship/how-to-apply/) | Jack Kent Cooke Foundation | $55,000 | Dec 9, 2026 |
| [Burress Injury Law Scholarships](https://www.mytexasfirm.com/scholarship) | Burress Injury Law | $5,000 | Dec 9, 2026 |
| [Mescalero Apache Tribal Scholarship](https://mescaleroapachetribe.com/tribaledu/) | Mescalero Apache Tribe |  | Dec 10, 2026 |
| [Charles K. Mruk Scholarship](https://www.nestma.org/page-18138) | New England Sports Turf Managers Association | $1,500 | Dec 10, 2026 |
| [Ray Dale Memorial Scholarship](https://www.capanet.org/scholarships/ray-dale-award/) | California Academy of Physician Assistants |  | Dec 11, 2026 |
| [Nebraska Poultry Industries Scholarships](https://www.nepoultry.org/scholarships) | Nebraska Poultry Industries Inc |  | Dec 11, 2026 |
| [Educational Scholarships Applications Open](https://www.aotf.org/funding/funding-overview/) | AOTF |  | Dec 11, 2026 |
| [SECO Energy's Scholarship](https://secoenergy.com/youth-programs) | SECO Energy | $4,000 | Dec 11, 2026 |
| [Sief Khafagi Scholarship](https://www.accesslex.org/databank) | Accesslex Institute |  | Dec 11, 2026 |
| [MCC offers scholarships ranging between $1,000](https://mnconcretecouncil.com/scholarships-grants/) | Minnesota Concrete Council | $4,000 | Dec 11, 2026 |
| [Home > Educational Scholarships](https://www.aotf.org/educational-scholarships/) | AOTF | $250–$10,000 | Dec 11, 2026 |
| [Lois Britt Memorial Pork Industry Scholarship](https://nppc.org/britt-scholarship/) | National Pork Producers Council | $150 | Dec 11, 2026 |
| [Educational Scholarships](https://www.aotf.org/fund/educational-scholarships/) | American Occupational Therapy Foundation | $1,000 | Dec 11, 2026 |
| [#CaliforniansForAll College Corps Program](https://www.californiavolunteers.ca.gov/californiansforall-college-corps/) | State of California | $10,000 | Dec 11, 2026 |
| [Future Of The Law Scholarship](https://www.accesslex.org/databank) | Talkov Law Corp. |  | Dec 13, 2026 |
| [Delaware-District of Columbia-Maryland ASFAA Scholarship](https://www.dedcmdasfaa.org/Awards-&-Scholarships) | Delaware-District of Columbia-Maryland Association of Student Financial Aid Administrators | $1,000 | Dec 13, 2026 |
| [Beedie Luminaries Single Parent Award](https://beedieluminaries.ca/spark-program/) | Beedie Luminaries | $12,500 | Dec 14, 2026 |
| [Path2Success Scholarship](https://ncc-foundation.org/scholarships/) | Norwalk Community College Foundation Inc |  | Dec 14, 2026 |
| [Goldwater Scholarship](https://scholarships.berkeley.edu/goldwater/) | The Friends of the Bancroft Library | $7,500 | Dec 14, 2026 |
| [Switzer Environmental Fellowship](https://www.switzernetwork.org/become-fellow/how-apply) | Robert & Patricia Switzer Foundation | $60,000 | Dec 14, 2026 |
| [SHINE Scholarship](https://beedieluminaries.ca/shine-scholarship/) | Beedie Luminaries | $12,500 | Dec 14, 2026 |
| [Logistics Industry Scholarships](https://www.lancfound.org/grant/community-resources-and-scholarships-for-students/) | Lancaster County Community Foundation | $1,000 | Dec 15, 2026 |
| [James W. McLamore WHOPPER Scholarship](https://burgerking.scholarsapply.org/information.php) | Burger King McLamore Foundation | $60,000 | Dec 15, 2026 |
| [MdNect Medical Student Scholarship](https://www.mdnect.com/scholarship-information/) | MdNect |  | Dec 15, 2026 |
| [Golden Key Humanitarian/Service Response Award](https://scholarships.goldenkey.org/scholarship/golden-key-humanitarian-service-response-award/) | Golden Key International Honour Society Inc |  | Dec 15, 2026 |
| [AgoraPulse Social Media Management Scholarship](https://www.thencshp.org/scholarships-1) | North Carolina Society of Hispanic Professionals Inc | $1,000 | Dec 15, 2026 |
| [Legacy Scholarship](https://saafdn.org/legacy-scholarship/) | San Antonio Area Foundation | $10,000 | Dec 15, 2026 |
| Latin American Law Enforcement Association Laley Educational Foundation | Latin American Law Enforcement Association Laley Educational Foundation |  | Dec 15, 2026 |
| [Jenkins Memorial Scholarship for Teacher Education](https://www.nyspta.org/home/pta-leaders/awards-and-recognitions/jenkins-scholarship) | New York State PTA | $100 | Dec 15, 2026 |
| [belairdirect Community Service Scholarship](https://scholarships.goldenkey.org/scholarship/johnson-insurance-community-service-scholarship/) | Golden Key International Honour Society Inc |  | Dec 15, 2026 |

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
| [University of Wisconsin-Milwaukee](directory/WI/university-of-wisconsin-milwaukee-240453.md) | WI | 1,055 |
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
| [Montgomery College](directory/MD/montgomery-college-163426.md) | MD | 453 |
| [Wayne State College](directory/NE/wayne-state-college-181783.md) | NE | 453 |
| [Radford University](directory/VA/radford-university-233277.md) | VA | 453 |
| [Frostburg State University](directory/MD/frostburg-state-university-162584.md) | MD | 419 |
| [University of Wisconsin-Madison](directory/WI/university-of-wisconsin-madison-240444.md) | WI | 418 |
| [State University of New York at Cortland](directory/NY/state-university-of-new-york-at-cortland-196149.md) | NY | 411 |
| [Minot State University](directory/ND/minot-state-university-200253.md) | ND | 402 |
| [Lander University](directory/SC/lander-university-218229.md) | SC | 397 |
| [University of Wisconsin-River Falls](directory/WI/university-of-wisconsin-river-falls-240471.md) | WI | 383 |
| [Cape Fear Community College](directory/NC/cape-fear-community-college-198154.md) | NC | 382 |
| [Colorado Mesa University](directory/CO/colorado-mesa-university-127556.md) | CO | 378 |
| [Minnesota State University-Mankato](directory/MN/minnesota-state-university-mankato-173920.md) | MN | 376 |
| [SUNY Brockport](directory/NY/suny-brockport-196121.md) | NY | 360 |
| [Missouri Southern State University](directory/MO/missouri-southern-state-university-178341.md) | MO | 353 |
| [Glendale Community College](directory/CA/glendale-community-college-115001.md) | CA | 351 |
| [South Plains College](directory/TX/south-plains-college-228158.md) | TX | 347 |
| [Allegany College of Maryland](directory/MD/allegany-college-of-maryland-161688.md) | MD | 341 |
| [Saginaw Valley State University](directory/MI/saginaw-valley-state-university-172051.md) | MI | 341 |
| [University of Central Arkansas](directory/AR/university-of-central-arkansas-106704.md) | AR | 338 |
| [Vance-Granville Community College](directory/NC/vance-granville-community-college-199838.md) | NC | 338 |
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
