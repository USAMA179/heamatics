export type Article = {
  slug: string;
  title: string;
  summary: string;
  details: string[];
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "iron-deficiency-anemia",
    title: "Iron deficiency anemia: when to worry and how blood helps",
    summary:
      "Understand common symptoms of iron deficiency anemia, which blood tests confirm the diagnosis and when a transfusion or iron infusion may be needed.",
    details: [
      "Key symptoms such as tiredness, shortness of breath, pale skin and hair loss.",
      "Which iron studies and blood counts confirm the diagnosis.",
      "Benefits of oral iron, intravenous iron and when red cell transfusion becomes necessary.",
    ],
    body: [
      "Iron deficiency anemia happens when your body does not have enough iron to make a healthy amount of hemoglobin. Patients often complain of low energy, headaches, feeling cold and difficulty concentrating.",
      "Doctors usually confirm the diagnosis with a complete blood count (CBC), serum ferritin and iron studies. These tests show the level of anemia as well as stored iron in the body.",
      "Most people improve with diet changes and iron tablets. In more severe cases, intravenous iron or a carefully monitored blood transfusion may be needed to quickly restore hemoglobin and prevent strain on the heart.",
    ],
  },
  {
    slug: "thalassemia-regular-transfusions",
    title: "Thalassemia patients: why regular transfusions are life saving",
    summary:
      "Learn how scheduled red cell transfusions improve growth, energy levels and organ protection in children and adults living with thalassemia.",
    details: [
      "How regular transfusion programmes prevent severe anemia and bone deformities.",
      "Benefits on school performance, exercise tolerance and quality of life.",
      "Why iron chelation is needed to protect the heart and liver in long-term donors.",
    ],
    body: [
      "Thalassemia major is a genetic condition where the body cannot make normal hemoglobin. Without treatment, children develop severe anemia, poor growth and bone changes.",
      "Regularly scheduled red cell transfusions keep hemoglobin in a safe range. This protects the heart, brain and other organs, allowing children to attend school and take part in daily activities.",
      "Because each unit of blood adds iron, iron chelation medicines are essential. They remove excess iron and protect the heart and liver from long-term damage.",
    ],
  },
  {
    slug: "who-should-not-donate",
    title: "Safe blood donation: who should not donate and why",
    summary:
      "A clear checklist of medical conditions, recent procedures and medications where donation is unsafe for you or the recipient.",
    details: [
      "Situations where donation could harm the donor, such as severe anemia or heart disease.",
      "Risk factors that increase the chance of transmitting infection through blood.",
      "Simple pre-donation questions that protect both donor and recipient at heamatics camps.",
    ],
    body: [
      "Blood donation is very safe when basic rules are followed. Some people, however, should avoid donating because it could harm them or the patient who receives their blood.",
      "Examples include people with very low hemoglobin, uncontrolled heart or lung disease, severe infections, or those who recently had major surgery.",
      "Careful pre-donation screening questions used at heamatics centres make sure donation stays safe for everyone involved.",
    ],
  },
  {
    slug: "dengue-low-platelets",
    title: "Dengue and low platelets: when is platelet transfusion needed?",
    summary:
      "Step-by-step explanation of platelet counts, warning signs of bleeding and how platelet transfusions reduce the risk of serious complications.",
    details: [
      "Understanding platelet count ranges and what they usually mean in dengue.",
      "Red flag symptoms where hospital admission and monitoring are essential.",
      "How timely platelet transfusions can lower the risk of internal bleeding.",
    ],
    body: [
      "Many patients with dengue see their platelet count drop, which can be frightening. In most mild cases, platelets recover on their own without transfusion.",
      "Doctors look not just at the number but also at symptoms such as nosebleeds, gum bleeding, vomiting blood or passing black stools. These signs show a higher risk of dangerous bleeding.",
      "In high-risk situations, platelet transfusions can stabilise the patient while the infection settles, preventing life-threatening internal bleeding.",
    ],
  },
  {
    slug: "heart-disease-and-donation",
    title: "Heart disease and blood donation: benefits and precautions",
    summary:
      "Find out how donating blood may reduce iron overload and cardiovascular strain, and which heart patients must get individual clearance first.",
    details: [
      "Possible benefits of controlled blood donation on iron stores and blood thickness.",
      "Which cardiac conditions are unsafe for donation without cardiology advice.",
      "Questions every heart patient should ask before registering as a donor.",
    ],
    body: [
      "For some people, donating blood at regular intervals can slightly reduce iron stores and blood thickness, which may offer small cardiovascular benefits.",
      "However, patients with a history of heart attack, severe valve disease or heart failure should never donate without written advice from their cardiologist.",
      "A short consultation with your doctor can determine whether donation is safe for you and how often you should give blood.",
    ],
  },
  {
    slug: "understanding-cbc-report",
    title: "Understanding your CBC report: hemoglobin, WBCs and platelets",
    summary:
      "A simple guide to the complete blood count explaining what each parameter means and how results guide doctors in choosing treatment.",
    details: [
      "Normal reference ranges for major CBC parameters in adults.",
      "Patterns that suggest infection, allergy, anemia or bone marrow problems.",
      "How monitoring CBC trends helps doctors judge response to treatment.",
    ],
    body: [
      "The complete blood count is one of the most commonly ordered tests. It measures red cells, white cells and platelets in a small sample of blood.",
      "High or low values can point toward infections, nutritional deficiencies, bleeding, allergies or more serious bone marrow conditions.",
      "Understanding the basics of your CBC helps you discuss results more confidently with your doctor and follow treatment plans.",
    ],
  },
  {
    slug: "blood-groups-compatibility",
    title: "Blood groups and compatibility: who can receive your blood?",
    summary:
      "Visual tables and easy rules so you can quickly see which blood groups match in emergency and planned transfusions.",
    details: [
      "Simple compatibility rules for the ABO and Rh systems.",
      "Why group O negative is called the universal donor and when that matters most.",
      "Benefits of carrying a donor card and knowing your own group in advance.",
    ],
    body: [
      "Safe transfusion starts with matching the donor and recipient blood groups. The ABO and Rh systems are the most important.",
      "Group O negative is often called the universal donor in emergencies, but long-term patients should always receive their best-matched group when possible.",
      "Knowing your own group and carrying a donor card can save valuable minutes during an emergency.",
    ],
  },
  {
    slug: "transfusion-reactions-safety",
    title: "Transfusion reactions: early signs, prevention and safety checks",
    summary:
      "Recognize fever, rash or breathing difficulty after transfusion and learn what hospitals do to minimise these risks before every unit is issued.",
    details: [
      "Mild versus severe reaction symptoms and when to alert staff immediately.",
      "How pre-transfusion cross-matching and identity checks lower risk.",
      "Benefits of continuous monitoring during and after each transfusion.",
    ],
    body: [
      "Modern blood banking has made serious transfusion reactions rare, but they can still occur.",
      "Early warning signs include fever, chills, itching, chest tightness or difficulty breathing during or shortly after the transfusion.",
      "Strict matching procedures and careful monitoring in hospital greatly reduce these risks and allow rapid treatment if a reaction occurs.",
    ],
  },
  {
    slug: "cancer-chemotherapy-transfusions",
    title: "Cancer and chemotherapy: how transfusions support treatment",
    summary:
      "See how red cell and platelet transfusions help patients continue chemotherapy safely by improving strength and reducing bleeding risk.",
    details: [
      "Why chemotherapy often lowers hemoglobin and platelets.",
      "Benefits of transfusions in maintaining dose intensity and treatment schedules.",
      "How careful screening keeps donated blood safe for immunocompromised patients.",
    ],
    body: [
      "Many chemotherapy drugs temporarily slow the bone marrow, reducing production of red cells and platelets.",
      "Transfusions relieve extreme tiredness from anemia and lower the chance of dangerous bleeding, allowing treatment to continue on schedule.",
      "Because cancer patients are vulnerable to infection, heamatics follows strict screening protocols for every donation used in oncology wards.",
    ],
  },
  {
    slug: "preparing-for-major-surgery",
    title: "Preparing for major surgery: essential blood and clotting tests",
    summary:
      "Checklist of pre-operative blood tests, how results predict bleeding risk and why blood must be cross-matched in advance.",
    details: [
      "Key investigations before major operations, including CBC and coagulation profile.",
      "Benefits of cross-matching blood well before the planned surgery time.",
      "How organised planning reduces delays and emergency complications in theatre.",
    ],
    body: [
      "Before major surgery, doctors order blood and clotting tests to understand the patient’s baseline risk of bleeding.",
      "Abnormal results can often be corrected in advance with medicines, vitamin K, plasma or platelets.",
      "Having fully cross-matched blood available in the operating theatre means the team is ready for any unexpected bleeding.",
    ],
  },
  {
    slug: "plasma-platelets-whole-blood",
    title: "Plasma vs platelets vs whole blood: choosing the right product",
    summary:
      "Understand which blood component is used for liver failure, clotting problems, severe anemia and low platelet counts.",
    details: [
      "Clinical situations where fresh frozen plasma is preferred.",
      "When concentrated platelets or packed red cells give the best result.",
      "How using the correct component makes transfusion safer and more efficient.",
    ],
    body: [
      "Modern transfusion medicine rarely uses whole blood. Instead, donations are separated into red cells, platelets and plasma.",
      "This allows one unit to help several patients and lets doctors target exactly what each person needs.",
      "Choosing the right component improves outcomes, reduces side effects and avoids wasting valuable donations.",
    ],
  },
  {
    slug: "benefits-regular-heamatics-donor",
    title: "Long-term benefits of becoming a regular heamatics donor",
    summary:
      "Explore how regular donation supports patients in your city, builds emergency stock and may improve your own health monitoring and wellbeing.",
    details: [
      "How consistent donors help maintain a stable emergency blood inventory.",
      "Personal health checks you receive with each donation at heamatics.",
      "Emotional and community benefits of being part of a regular donor network.",
    ],
    body: [
      "Regular donors form the backbone of every safe blood system. Their contributions keep hospitals ready for accidents, surgeries and long-term patients.",
      "Each visit to a heamatics centre includes a brief health screen and blood pressure check, which can sometimes pick up problems early.",
      "Many donors report a strong sense of purpose and connection to their community, knowing that each visit may save several lives.",
    ],
  },
];
