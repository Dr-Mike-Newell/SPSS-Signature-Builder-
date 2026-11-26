// Central content registry: all staff-facing institutional content lives here.
// Status fields describe permitted use; selection never implies individual or institutional accreditation.
window.SPSS_CONFIG = Object.freeze({
  version:"4.0",
  brand:{
    school:"School of Sport, Psychology and Social Science",
    faculty:"Faculty of Technologies, Education and Social Sciences",
    university:"University of Bedfordshire",
    colour:"#c8102e",
    logoPath:"assets/logos/university-of-bedfordshire-master.png",
    logoWidth:176,
    logoHeight:55,
    logoNote:"University-supplied transparent RGB logo master, cropped and optimised for high-density email display."
  },
  pagesBase:"https://spss-signature-studio.netlify.app/",
  // This public, stable Netlify domain hosts all images embedded in Outlook signatures.
  // Keep Netlify visitor access Public so recipients can download them without sign-in.
  emailImageBase:"https://spss-signature-studio.netlify.app/",
  orcidIcon:"https://info.orcid.org/wp-content/uploads/2020/12/ORCIDiD_icon16x16.png",
  supportIntro:"Students can contact these specialist support teams directly by email and request a telephone appointment where appropriate:",
  support:[
    {email:"student.engagement@beds.ac.uk",description:"complex issues, withdrawals and interruptions"},
    {email:"mitigation@beds.ac.uk",description:"extensions on assessment deadlines"},
    {email:"studentmoney@beds.ac.uk",description:"financial difficulties and budgeting advice"},
    {email:"mentalhealth@beds.ac.uk",description:"new or on-going mental health support"},
    {email:"counselling@beds.ac.uk",description:"professional one-to-one counselling support"},
    {email:"chaplaincy@beds.ac.uk",description:"pastoral and emotional support"},
    {email:"disability@beds.ac.uk",description:"support with a range of disabilities"},
    {email:"studyhub@beds.ac.uk",description:"Academic skills, referencing, library resources and Microsoft Office"},
    {email:"learningdevelopment@beds.ac.uk",description:"Academic skills, e.g. writing, critical thinking, research and maths/statistics"}
  ],
  disciplines:[
    {id:"sport",name:"Sports Science and Physical Activity"},
    {id:"psychology",name:"Psychology"},
    {id:"criminology",name:"Criminology"},
    {id:"head",name:"Head of School (all portfolios)"}
  ],
  // Fixed institutional promotional branding, shown only beside selected marketing claims.
  promotionalBrand:{
    name:"Career Powered Education",
    path:"assets/logos/career-powered-2026-hires.png",
    nativeWidth:640,
    nativeHeight:669,
    displayWidth:112,
    displayHeight:117
  },
  affiliations:[
    {id:"cases",name:"CASES",path:"assets/logos/cases.png",w:533,h:382,audience:["sport"],status:"review-required",note:"Chartered Association of Sport and Exercise Sciences. Relevant staff only."},
    {id:"nihr-rss",name:"NIHR Research Support Service - Specialist Centre for Public Health (Newcastle University and Partners)",path:"assets/logos/nihr-rss-public-health.png",w:320,h:107,audience:["all"],status:"approved",note:"Available as an optional signature logo for all School staff. Individuals are responsible for selecting logos relevant to their role or activities."},
    {id:"qaa",name:"QAA UK Quality Assured",path:"assets/logos/qaa.png",w:149,h:77,audience:["all"],status:"review-required",note:"Confirm institutional permission before school-wide use."},
    {id:"people",name:"People & Planet First Class Award (2025/26)",path:"assets/logos/people-and-planet-2025-26.png",w:225,h:132,audience:["all"],status:"approved",note:"Approved University of Bedfordshire First Class award artwork for the 2025/26 University League. Available school-wide; retain the award year."},
    {id:"psa",name:"Professional Standards Authority Accredited Register",path:"assets/logos/psa.png",w:348,h:158,audience:["sport"],status:"restricted",note:"Only where the accredited-register endorsement genuinely applies."},
    {id:"basrat",name:"BASRaT",path:"assets/logos/basrat.png",w:314,h:171,audience:["sport"],status:"restricted",note:"Relevant sport rehabilitation programme only."},
    {id:"cimspa",name:"CIMSPA Higher Education Partner",path:"assets/logos/cimspa.jpg",w:506,h:126,audience:["sport"],status:"restricted",note:"Only where partner status is applicable."},
    {id:"bps",name:"British Psychological Society (BPS) accreditation",path:"https://www.beds.ac.uk/media/j5nbse4p/bps-logo.png",w:1000,h:380,audience:["psychology"],status:"approved-restricted",note:"Approved for staff representing BPS-accredited Psychology programmes only. Official University of Bedfordshire course-page logo; course-level accreditation, not an individual credential. Asset is hosted by the University."},
    {id:"hcpc",name:"Health and Care Professions Council (HCPC)",path:"assets/logos/hcpc-psychology.png",w:240,h:82,audience:["psychology"],status:"approved-restricted",note:"For Psychology staff. Select only where appropriate to your role or programme; individuals are responsible for appropriate use."},
    {id:"ahcs",name:"AHCS (Academy for Healthcare Science)",path:"assets/logos/ahcs-approved.png",w:480,h:129,audience:["sport"],status:"approved-restricted",note:"Approved for relevant accredited Clinical Exercise Physiology programme staff; not an individual credential. Select only where applicable."}
  ],
  claims:[
    {id:"subject15",discipline:"sport",category:"Rankings",figure:"15th",headline:"in the UK for Sports Science",source:"Guardian University Guide 2027",year:2027,review:"2027 annual guide",status:"review-required",priority:1},
    {id:"graduate11",discipline:"sport",category:"Graduate outcomes",figure:"11th",headline:"in the UK for graduate prospects",source:"Complete University Guide 2027",year:2027,review:"2027 annual guide",status:"review-required",priority:2},
    {id:"career12",discipline:"sport",category:"Graduate outcomes",figure:"12th",headline:"in the UK for career prospects",source:"Guardian University Guide 2027",year:2027,review:"2027 annual guide",status:"review-required",priority:3},
    {id:"satisfaction13",discipline:"sport",category:"Student experience",figure:"13th",headline:"in the UK for student satisfaction",source:"Complete University Guide 2027",year:2027,review:"2027 annual guide",status:"review-required",priority:4},
    {id:"graduate6",discipline:"sport",category:"Graduate outcomes",figure:"6th",headline:"in the UK for graduate prospects",source:"The Times Good University Guide 2027",year:2027,review:"2027 annual guide",status:"review-required",priority:5},
    {id:"academic91",discipline:"sport",category:"Student experience",figure:"91%",headline:"for academic support in Sport and Exercise Sciences",source:"National Student Survey 2026",year:2026,review:"2026 annual survey",status:"review-required",priority:6},
    // Psychology subject-specific claims supplied in University marketing graphics, November 2026.
    {id:"psych-rise45",discipline:"psychology",category:"Rankings",figure:"+45",headline:"places climbed in the Psychology league table",source:"Guardian University Guide 2027",year:2027,review:"2027 annual guide",status:"review-required",priority:10,sourceAsset:"UoB_Psychology_plus-45-places-league-rise_Guardian-2027_Dark.png"},
    {id:"psych-support96",discipline:"psychology",category:"Student experience",figure:"96%",headline:"for academic support in Psychology",source:"National Student Survey 2026",year:2026,review:"2026 annual survey",status:"review-required",priority:11,sourceAsset:"UoB_Psychology_96-percent-for-academic-support_NSS-2026_Dark.png"},
    {id:"psych-teaching90",discipline:"psychology",category:"Student experience",figure:"90%",headline:"for teaching in Psychology",source:"National Student Survey 2026",year:2026,review:"2026 annual survey; secondary statistic in 96% academic support artwork",status:"review-required",priority:12,sourceAsset:"UoB_Psychology_96-percent-for-academic-support_NSS-2026_Dark.png"},
    {id:"psych-teach-top10",discipline:"psychology",category:"Teaching quality",figure:"Top 10",headline:"in the UK for teaching quality in Psychology",source:"The Times Good University Guide 2027",year:2027,review:"2027 annual guide",status:"review-required",priority:13,sourceAsset:"UoB_Psychology_top-10-in-the-uk-for-teaching-quality_Times-2027_Dark.png"},
    // Criminology claims are deliberately restricted to Criminology, not all Social Science staff.
    {id:"crim-satisf4",discipline:"criminology",category:"Student experience",figure:"4th",headline:"in the UK for student satisfaction in Criminology",source:"The Times Good University Guide 2027",year:2027,review:"2027 annual guide",status:"review-required",priority:20,sourceAsset:"UoB_Criminology_4th-in-the-uk-for-student-satisfaction_Times-2027_Dark.png"},
    {id:"crim-top20",discipline:"criminology",category:"Rankings",figure:"Top 20",headline:"in their subject field for Criminology",source:"Guardian University Guide 2027",year:2027,review:"2027 annual guide",status:"review-required",priority:21,sourceAsset:"UoB_Criminology_top-20-in-their-subject-field_Guardian-2027_Dark.png"},
    {id:"crim-teaching1",discipline:"criminology",category:"Teaching quality",figure:"1st",headline:"in the UK for teaching quality in Criminology",source:"The Times Good University Guide 2027",year:2027,review:"2027 annual guide",status:"review-required",priority:22,sourceAsset:"UoB_Criminology_1st-in-the-uk-for-teaching-quality_Times-2027_Dark.png"},
    {id:"crim-teach-satisf3",discipline:"criminology",category:"Student experience",figure:"3rd",headline:"in the UK for satisfaction with teaching in Criminology",source:"Guardian University Guide 2027",year:2027,review:"2027 annual guide",status:"review-required",priority:23,sourceAsset:"UoB_Criminology_3rd-in-the-uk-for-satisfaction-with-teaching_Guardian-2027_Dark.png"}
  ],
  maxClaims:3
});