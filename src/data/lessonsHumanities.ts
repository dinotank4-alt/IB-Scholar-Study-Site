import type { SubtopicLesson } from './lessonTypes';
import { buildSubtopicLessonMap, type CompactSectionSpec } from './syllabusBuilder';

// IBDP Group 3: History (48 SL / 66 HL) & Psychology (48 SL / 64 HL)
const HUMANITIES_SPECS: CompactSectionSpec[] = [
  // ═══════════════════════════════════════════════════════════════
  // HISTORY (15 sections · 48 SL / 66 HL)
  // ═══════════════════════════════════════════════════════════════
  {
    topicId: 'hist-1',
    subIndex: 0,
    title: '1.1 Paper 1 source skills: comprehension, OPCVL & synthesis',
    summary: 'Mastering all four IB History Paper 1 source-analysis questions under 60-minute exam conditions.',
    concepts: [
      {
        heading: '1.1.1 Question 1a & 1b: Explicit comprehension & visual cartoon decoding',
        detail:
          'Question 1a (3 marks) requires three distinct paraphrased points directly supported by the text source, while Question 1b (2 marks) requires two clear messages conveyed by a visual cartoon or photograph anchored in concrete visual details (captions, labels, posture, scale).',
      },
      {
        heading: '1.1.2 Question 2: OPCVL evaluation (Origin, Purpose, Content)',
        detail:
          'With reference to Origin, Purpose, and Content, evaluate both the Values AND Limitations of one specified source for a historian. Never dismiss a source merely as "biased"—explain how its exact authorship, date, audience, and aim create both insight and blind spots.',
      },
      {
        heading: '1.1.3 Question 3: Running compare & contrast across two sources',
        detail:
          'Structure Question 3 (6 marks) in two tight paragraphs—one for similarities and one for differences—explicitly linking Source A and Source B in every comparison point rather than summarizing each source separately.',
      },
      {
        heading: '1.1.4 Question 4: Source + own-knowledge mini-essay (9 marks)',
        detail:
          'Allocate 25 minutes to Question 4, integrating ALL four sources smoothly alongside specific own historical knowledge into a balanced, thesis-driven mini-essay answering the exact prompt.',
      },
    ],
    workedExample: {
      scenario: 'Evaluate a 1938 British government speech defending the Munich Agreement using OPCVL.',
      analysis:
        'Value (Origin/Purpose): As Prime Minister speaking directly after negotiations, it gives authentic insight into official British strategic rationales and fear of another world war. Limitation (Purpose/Content): Aimed at persuading Parliament and voters, it omits private military intelligence doubts and Czech perspectives.',
    },
    markschemeChecklist: [
      'Budget Paper 1 strictly: Q1 (10m), Q2 (12m), Q3 (13m), Q4 (25m).',
      'In Q2, explicitly reference Origin, Purpose, AND Content across at least 2 values and 2 limitations.',
      'In Q4, cite all four sources by letter (Source A–D) and weave in accurate own knowledge.',
    ],
    quickCheck: {
      question: 'Why does writing "Source B is limited because it is biased" earn zero marks on Paper 1 Question 2?',
      options: [
        'Examiners require explaining HOW the specific origin, purpose, or content restricts reliability or omits key perspectives.',
        'Primary sources can never be biased.',
        'Question 2 only asks for values, never limitations.',
      ],
      correctIndex: 0,
      explanation: 'Specific OPCVL reasoning—not generic buzzwords like "biased"—unlocks full 4/4 marks.',
    },
  },
  {
    topicId: 'hist-1',
    subIndex: 1,
    title: '1.2 Japanese expansion in East Asia (1931–1941)',
    summary: 'Causes, key campaigns, and international responses from Manchuria to Pearl Harbor.',
    concepts: [
      {
        heading: '1.2.1 Ultranationalism, military ascendancy & economic crisis',
        detail:
          'Following the 1929 Great Depression, collapse of silk exports, and resentment of Western racial exclusion and naval treaties (Washington/London), Japanese ultranationalists and the Kwantung Army argued that mainland empire was essential for raw materials and security.',
      },
      {
        heading: '1.2.2 Manchurian Crisis (1931) & the Lytton Report',
        detail:
          'Kwantung officers staged the Mukden Incident (Sept 1931) to seize Manchuria and establish the puppet state of Manchukuo. The League of Nations’ Lytton Report condemned Japanese aggression without imposing military or oil sanctions, prompting Japan’s 1933 exit from the League.',
      },
      {
        heading: '1.2.3 Second Sino-Japanese War (1937) & the Nanjing Massacre',
        detail:
          'Clashes at the Marco Polo Bridge (July 1937) escalated into full-scale war across China, marked by brutal atrocities in Nanjing and stiff Chinese Nationalist/Communist resistance that bogged Japan down in a costly war of attrition.',
      },
      {
        heading: '1.2.4 Tripartite Pact, US embargoes & Pearl Harbor (1940–1941)',
        detail:
          'Japan’s southward advance into French Indochina triggered US freezes on Japanese assets and a critical oil embargo (July 1941). Facing dwindling fuel reserves, Tokyo launched the surprise strike on Pearl Harbor (Dec 7, 1941) to neutralize the US Pacific Fleet.',
      },
    ],
    workedExample: {
      scenario: 'Assess why the League of Nations failed to halt Japanese aggression in Manchuria in 1931–33.',
      analysis:
        'Economic depression deterred Britain and France from costly sanctions, Japan was a permanent League Council member, the USA and USSR were outside the League, and Britain feared retaliation against Asian colonies like Hong Kong and Singapore.',
    },
    markschemeChecklist: [
      'Distinguish civilian Tokyo governments from autonomous Kwantung Army actions in 1931.',
      'Connect economic scarcity (oil, steel, rubber) directly to Japan’s 1941 southward strategy.',
      'Cite key turning points accurately: Mukden (1931), Lytton Report (1932), Marco Polo Bridge (1937), Oil Embargo & Pearl Harbor (1941).',
    ],
    quickCheck: {
      question: 'Which international response most directly pushed Japan toward launching the December 1941 attack on Pearl Harbor?',
      options: [
        'The US asset freeze and oil embargo following Japan’s occupation of southern French Indochina.',
        'A League of Nations naval blockade in 1931.',
        'The signing of the Kellogg-Briand Pact in 1928.',
      ],
      correctIndex: 0,
      explanation: 'Japan imported ~80% of its oil from the US, making the 1941 embargo an acute strategic turning point.',
    },
  },
  {
    topicId: 'hist-1',
    subIndex: 2,
    title: '1.3 Italian expansion & Abyssinia (1933–1940)',
    summary: 'Mussolini’s fascist foreign policy, the Abyssinian Crisis, and alignment with Nazi Germany.',
    concepts: [
      {
        heading: '1.3.1 Fascist ideology, "mutilated victory" & Mare Nostrum',
        detail:
          'Mussolini exploited resentment over Italy’s limited 1919 Paris Peace gains, promising to revive Roman imperial prestige across the Mediterranean ("Mare Nostrum") and divert public attention from Great Depression hardships.',
      },
      {
        heading: '1.3.2 From the Stresa Front (1935) to the Abyssinian Invasion',
        detail:
          'Initially wary of Hitler’s aims on Austria (joining Britain and France in the April 1935 Stresa Front), Mussolini invaded independent Abyssinia in October 1935 using the Wal Wal clash as pretext and deploying aerial bombardment and chemical weapons.',
      },
      {
        heading: '1.3.3 Hoare-Laval Pact & collapse of collective security',
        detail:
          'League sanctions omitted oil and left the Suez Canal open; the leaked Anglo-French Hoare-Laval Pact proposing to partition Abyssinia discredited collective security fatally and drove Mussolini closer to Hitler.',
      },
      {
        heading: '1.3.4 Spanish Civil War, Rome–Berlin Axis & Pact of Steel (1936–1940)',
        detail:
          'Italian intervention for Franco drained military resources while solidifying ties with Germany through the Rome–Berlin Axis (1936), Pact of Steel (1939), and belated entry into WWII in June 1940 after France collapsed.',
      },
    ],
    workedExample: {
      scenario: 'Why was the 1935–36 Abyssinian Crisis a fatal blow to the League of Nations?',
      analysis:
        'Unlike distant Manchuria, Britain and France held direct Mediterranean power yet prioritized keeping Mussolini as an anti-Hitler ally over enforcing meaningful oil sanctions, proving great powers subordinated League principles to self-interest.',
    },
    markschemeChecklist: [
      'Contrast Mussolini’s cautious pre-1935 diplomacy (Stresa Front) with post-1935 alignment with Hitler.',
      'Explain clearly why the Hoare-Laval Pact destroyed credibility in collective security.',
      'Note Italy’s military unpreparedness when signing the 1939 Pact of Steel.',
    ],
    quickCheck: {
      question: 'Why did League of Nations sanctions fail to stop Italy’s conquest of Abyssinia?',
      options: [
        'They excluded vital war materials like oil, coal, and steel, and Britain did not close the Suez Canal.',
        'Italy was landlocked and had no overseas trade.',
        'The United States deployed troops to support Italy.',
      ],
      correctIndex: 0,
      explanation: 'Half-hearted sanctions alienated Mussolini without hindering Italian military logistics.',
    },
  },
  {
    topicId: 'hist-1',
    subIndex: 3,
    title: '1.4 German expansion & international responses (1933–1940)',
    summary: 'Hitler’s dismantling of Versailles, appeasement, Nazi-Soviet Pact, and the outbreak of WWII.',
    concepts: [
      {
        heading: '1.4.1 Nazi foreign-policy aims: Versailles revision & Lebensraum',
        detail:
          'Hitler combined revision of the Treaty of Versailles, racial unification of German-speakers (Grossdeutschland), and eventual conquest of Eastern European living space (Lebensraum) with tactical opportunism.',
      },
      {
        heading: '1.4.2 Rearmament (1935), Rhineland (1936) & Anschluss (1938)',
        detail:
          'Withdrawing from the League (1933), announcing conscription (1935), remilitarizing the Rhineland (1936), and annexing Austria (March 1938) met minimal resistance due to Anglo-French military unreadiness, pacifist opinion, and division.',
      },
      {
        heading: '1.4.3 Sudetenland, Munich Agreement (1938) & Prague (1939)',
        detail:
          'Chamberlain’s appeasement policy ceded the Sudetenland at Munich (Sept 1938) without Czech or Soviet participation. Hitler’s March 1939 occupation of non-German Bohemia-Moravia proved his ambitions exceeded ethnic revision, ending appeasement.',
      },
      {
        heading: '1.4.4 Nazi–Soviet Pact (Aug 1939) & invasion of Poland',
        detail:
          'Stalin’s distrust of Western guarantees and Hitler’s need to avoid a two-front war produced the Molotov–Ribbentrop Pact with a secret protocol partitioning Poland. Germany invaded Poland on Sept 1, 1939, triggering Anglo-French declarations of war.',
      },
    ],
    workedExample: {
      scenario: 'Evaluate Chamberlain’s policy of appeasement between 1937 and 1939.',
      analysis:
        'Orthodox critics condemn appeasement as naive cowardice that emboldened Hitler and sacrificed Czechoslovakia’s defenses; revisionist historians note it bought Britain crucial radar/RAF rearmament time amid imperial overstretch and public war-weariness.',
    },
    markschemeChecklist: [
      'Distinguish orthodox ("guilty men") vs. revisionist (strategic delay) historiography of appeasement.',
      'Identify March 1939 (occupation of Prague) as the decisive end of appeasement.',
      'Explain why both Hitler and Stalin gained short-term tactical advantages from the Aug 1939 Pact.',
    ],
    quickCheck: {
      question: 'Which event finally convinced Britain and France that Hitler could not be satisfied through appeasement?',
      options: [
        'Germany’s March 1939 invasion of the remaining Czech lands (Bohemia and Moravia).',
        'The 1935 Saar plebiscite.',
        'The 1935 Anglo-German Naval Agreement.',
      ],
      correctIndex: 0,
      explanation: 'Seizing non-German Czech territory shattered the claim that Hitler only sought ethnic self-determination.',
    },
  },
  {
    topicId: 'hist-2',
    subIndex: 0,
    title: '2.1 Conditions of emergence: crisis, war & division',
    summary: 'Analyzing economic collapse, war trauma, and weak institutions enabling authoritarian leaders.',
    concepts: [
      {
        heading: '2.1.1 Economic collapse & social dislocation',
        detail:
          'Hyperinflation, Great Depression unemployment (6 million in Germany by 1932), rural famine in warlord China, or post-WWI fiscal crisis in Italy eroded faith in parliamentary or traditional governments and radicalized voters.',
      },
      {
        heading: '2.1.2 Impact of war & national humiliation',
        detail:
          'Defeat in WWI, the "stab-in-the-back" myth in Weimar Germany, the Japanese invasion in China (1937–45), or Cuban neo-colonial resentment under Batista shattered state legitimacy and empowered militant movements promising renewal.',
      },
      {
        heading: '2.1.3 Institutional weakness & elite miscalculation',
        detail:
          'Proportional representation deadlock, Article 48 presidential decrees in Weimar Germany, or corrupt KMT governance in China crippled moderate coalitions—while conservative elites mistakenly believed they could "tame" radicals like Hitler.',
      },
      {
        heading: '2.1.4 Deep ideological & class polarization',
        detail:
          'Fierce fear of communism among industrialists and middle classes in Europe—or peasant land hunger in China and Cuba—divided moderates and prevented united democratic resistance.',
      },
    ],
    workedExample: {
      scenario: 'Compare conditions enabling the rise of Hitler (Europe) and Mao Zedong (Asia).',
      analysis:
        'Both exploited catastrophic state breakdown and war—Weimar’s Great Depression and Versailles humiliation versus China’s Warlord Era and Japanese invasion—yet Hitler leveraged industrial middle-class fears through elections, whereas Mao mobilized rural peasants through protracted civil war.',
    },
    markschemeChecklist: [
      'Always choose two states from DIFFERENT IB regions (e.g., Europe + Asia, or Europe + Americas).',
      'Weigh long-term structural weaknesses against short-term trigger crises.',
      'Compare causes thematically rather than writing two separate mini-biographies.',
    ],
    quickCheck: {
      question: 'In IB History Paper 2, what happens if a student compares Hitler and Mussolini when asked for "two authoritarian states, each from a different region"?',
      options: [
        'Maximum marks are heavily capped because both Germany and Italy belong to the same IB region (Europe).',
        'No penalty—both countries are valid for cross-regional comparison.',
        'Examiners award bonus points for European depth.',
      ],
      correctIndex: 0,
      explanation: 'Paper 2 cross-regional prompts strictly require two distinct IB regions (e.g., Germany + China or Cuba).',
    },
  },
  {
    topicId: 'hist-2',
    subIndex: 1,
    title: '2.2 Methods of rising to power: legality, force & propaganda',
    summary: 'Comparing persuasion, coercion, leadership charisma, and ideology in securing state power.',
    concepts: [
      {
        heading: '2.2.1 Persuasion, propaganda & mass mobilization',
        detail:
          'Authoritarian movements combined emotional slogans, modern rallies/radio (Goebbels in Germany), peasant land-reform promises (CCP in Yan’an), or Radio Rebelde broadcasts (Castro in Cuba) to tailor messages to specific aggrieved classes.',
      },
      {
        heading: '2.2.2 Use of force, paramilitaries & guerrilla warfare',
        detail:
          'While Hitler paired street intimidation by the SA with electoral legality, Mao’s Red Army and Castro’s 26th of July Movement used disciplined rural guerrilla warfare to erode regime armies and win peasant support.',
      },
      {
        heading: '2.2.3 Role of individual leaders & strategic opportunism',
        detail:
          'Charismatic leadership unified fractious movements, yet leaders succeeded by adapting pragmatically—such as Hitler pivoting to legal politics after the 1923 Munich Putsch or Mao adapting Marxism from urban workers to rural peasants.',
      },
      {
        heading: '2.2.4 Ideological flexibility vs. rigid doctrine',
        detail:
          'Successful contenders framed flexible, broad-tent appeals during their rise (national restoration, anti-corruption, bread and work) before imposing narrower ideological orthodoxy once firmly in power.',
      },
    ],
    workedExample: {
      scenario: 'Evaluate the relative importance of force versus persuasion in Castro’s rise to power (1953–1959).',
      analysis:
        'Guerrilla victories in the Sierra Maestra undermined Batista’s demoralized army, yet persuasion—Herbert Matthews’ New York Times interview, Radio Rebelde, and strict fair payment to peasants—won vital urban middle-class legitimacy and US arms-embargo leverage.',
    },
    markschemeChecklist: [
      'Weigh the interaction of force AND persuasion rather than crediting only one factor.',
      'Support every claim with specific dates, organizations, and concrete historical evidence.',
      'Maintain explicit comparative links between both regions in every body paragraph.',
    ],
    quickCheck: {
      question: 'How did Hitler’s strategy change after the failure of the 1923 Munich Beer Hall Putsch?',
      options: [
        'He shifted to pursuing power through legal electoral politics and mass propaganda alongside street intimidation.',
        'He abandoned the Nazi Party permanently.',
        'He launched a rural peasant guerrilla war in Bavaria.',
      ],
      correctIndex: 0,
      explanation: 'Realizing the army would crush a coup, Hitler adopted the "path of legality" to dismantle democracy from within.',
    },
  },
  {
    topicId: 'hist-2',
    subIndex: 2,
    title: '2.3 Consolidation & maintenance of authoritarian power',
    summary: 'How regimes eliminate opposition, control media, and build police states and consent.',
    concepts: [
      {
        heading: '2.3.1 Legal dismantling of opposition & one-party control',
        detail:
          'Regimes rapidly neutralize rivals via emergency decrees and legal facades—such as the 1933 Reichstag Fire Decree and Enabling Act (Gleichschaltung) in Germany, or banning rival parties and controlling unions in Mao’s China and Castro’s Cuba.',
      },
      {
        heading: '2.3.2 Terror, secret police & purges',
        detail:
          'Coercive apparatuses (Gestapo/SS, Night of the Long Knives, China’s Three-Anti/Five-Anti campaigns and Cultural Revolution, Cuba’s CDRs and UMAP camps) deterred dissent through surveillance, detention, and periodic internal purges.',
      },
      {
        heading: '2.3.3 Cult of personality, censorship & youth indoctrination',
        detail:
          'Control of press, radio, cinema, school curricula, and youth leagues (Hitler Youth, Red Guards, Pioneers) reshaped public norms and built generational loyalty alongside fear.',
      },
      {
        heading: '2.3.4 Co-optation, welfare & limits of totalitarian control',
        detail:
          'Historians debate whether regimes relied mainly on terror or popular consent: economic recovery, literacy campaigns, or nationalist prestige generated genuine support, while subtle everyday non-conformity revealed limits to absolute control.',
      },
    ],
    workedExample: {
      scenario: 'Compare how Hitler and Mao dealt with internal rivals during consolidation.',
      analysis:
        'Hitler swiftly purged SA leadership in the 1934 Night of the Long Knives to secure German Army loyalty; Mao initially used party Rectification campaigns and later unleashed mass youth mobilization in the 1966 Cultural Revolution to purge pragmatists like Liu Shaoqi.',
    },
    markschemeChecklist: [
      'Distinguish legal/institutional consolidation from violent coercion and ideological consent.',
      'Evaluate the extent of control—acknowledge pockets of resistance or structural rivalry (e.g., polycracy in Nazi Germany).',
      'Integrate named historical perspectives (e.g., Kershaw’s "working towards the Führer", Dikötter/Meisner on Mao).',
    ],
    quickCheck: {
      question: 'Which 1933 measure legally allowed Hitler’s cabinet to pass laws without Reichstag approval?',
      options: [
        'The Enabling Act (March 1933).',
        'The Locarno Treaties.',
        'The Nuremberg Race Laws (1935).',
      ],
      correctIndex: 0,
      explanation: 'Passed amid SA intimidation and Communist arrests, the Enabling Act formalized Nazi dictatorship.',
    },
  },
  {
    topicId: 'hist-2',
    subIndex: 3,
    title: '2.4 Aims & impact of domestic economic & social policies',
    summary: 'Assessing economic plans, gender policies, education, and treatment of minorities.',
    concepts: [
      {
        heading: '2.4.1 Economic modernization, autarky & central planning',
        detail:
          'Compare Nazi rearmament and Schacht/Göring Four-Year Plans (cutting unemployment while building a war economy), Mao’s First Five-Year Plan and catastrophic Great Leap Forward (1958–62), and Castro’s land reform and Soviet-backed sugar economy.',
      },
      {
        heading: '2.4.2 Policies toward women: traditionalism vs. emancipation',
        detail:
          'Nazi policy promoted Kinder, Küche, Kirche (reversed partially by wartime labor shortages), whereas Mao’s 1950 Marriage Law ("women hold up half the sky") and Castro’s FMC expanded legal equality and literacy while leaving top leadership largely male.',
      },
      {
        heading: '2.4.3 Education, arts & cultural control',
        detail:
          'Regimes invested heavily in literacy and mass schooling (e.g., Cuba’s 1961 Literacy Campaign) while censoring independent arts, enforcing ideological conformity ("Degenerate Art" bans or Jiang Qing’s revolutionary operas).',
      },
      {
        heading: '2.4.4 Treatment of minorities & social exclusion',
        detail:
          'Authoritarian inclusion of favored groups frequently rested on brutal exclusion—most lethally in Nazi racial persecution culminating in the Holocaust, or class-enemy labeling and ethnic assimilation campaigns elsewhere.',
      },
    ],
    workedExample: {
      scenario: 'Evaluate the success of Mao’s and Hitler’s economic policies against their stated aims.',
      analysis:
        'Hitler slashed unemployment from 6M to near zero by 1938 but failed to achieve true autarky without conquest; Mao’s First Five-Year Plan boosted heavy industry sharply, yet the Great Leap Forward triggered catastrophic famine killing tens of millions.',
    },
    markschemeChecklist: [
      'Always evaluate policies against BOTH regime aims AND actual lived impact on ordinary citizens.',
      'Differentiate short-term gains from long-term structural failures.',
      'Include concrete statistics (e.g., literacy rates, unemployment, grain output) to substantiate arguments.',
    ],
    quickCheck: {
      question: 'How did Nazi and Maoist policies toward women differ most sharply in stated ideology?',
      options: [
        'Nazi ideology idealized domestic motherhood ("Kinder, Küche, Kirche"), while Mao’s 1950 Marriage Law formally promoted legal equality and workplace participation.',
        'Both regimes banned women from education completely.',
        'Nazi Germany abolished marriage while Mao banned women from industrial work.',
      ],
      correctIndex: 0,
      explanation: 'Comparing ideological intent against real-world outcomes reveals sharp contrasts and subtle ironies.',
    },
  },
  {
    topicId: 'hist-3',
    subIndex: 0,
    title: '3.1 Origins of the Cold War & historiography',
    summary: 'Wartime conferences, ideological rivalry, and Orthodox, Revisionist & Post-Revisionist debates.',
    concepts: [
      {
        heading: '3.1.1 Ideological clash & Grand Alliance tensions (1941–1945)',
        detail:
          'Capitalist liberal democracy and Marxist-Leninist communism allied temporarily against Axis fascism, yet deep mistrust persisted over the delayed Western Second Front, nuclear secrecy, and post-war Eastern European borders.',
      },
      {
        heading: '3.1.2 Yalta & Potsdam Conferences (1945)',
        detail:
          'At Yalta (Feb 1945), the Big Three agreed on German occupation zones and the UN, but Polish elections stayed ambiguous. By Potsdam (July 1945), Truman replaced Roosevelt, the US tested the atomic bomb, and disputes over German reparations hardened.',
      },
      {
        heading: '3.1.3 Kennan’s Long Telegram, Iron Curtain & Truman Doctrine (1946–1947)',
        detail:
          'Kennan framed Soviet behavior as expansionist; Churchill’s Iron Curtain speech highlighted Europe’s division; the Truman Doctrine (1947) pledged US containment aid to Greece and Turkey, followed by the $13B Marshall Plan (1947) rejected by Stalin as "dollar imperialism."',
      },
      {
        heading: '3.1.4 Cold War historiography: Orthodox, Revisionist & Post-Revisionist',
        detail:
          'Orthodox scholars blame Stalinist expansionism; Revisionists (Williams, Alperovitz) highlight US economic hegemony and atomic diplomacy; Post-Revisionists (Gaddis) emphasize mutual security dilemmas and misperception shaped by archival evidence.',
      },
    ],
    workedExample: {
      scenario: 'Assess to what extent ideology caused the breakdown of the Grand Alliance by 1949.',
      analysis:
        'Ideology shaped incompatible visions of democracy and security, yet concrete geopolitical security fears—Stalin’s demand for a friendly Polish buffer after 27M Soviet war deaths and US fear of European economic collapse—acted as the decisive catalyst.',
    },
    markschemeChecklist: [
      'Use historiography analytically to weigh interpretations, never as a memorized laundry list.',
      'Connect economic tools (Marshall Plan vs. Comecon) directly to political polarization.',
      'Trace chronology accurately from Yalta/Potsdam (1945) to NATO/divided Germany (1949).',
    ],
    quickCheck: {
      question: 'Which historiographical school argues that US economic expansionism and atomic diplomacy primarily provoked the Cold War?',
      options: [
        'Revisionist historians (emerging prominently in the 1960s).',
        'Orthodox historians.',
        'Mercantilist historians.',
      ],
      correctIndex: 0,
      explanation: 'Revisionists challenged the early Orthodox consensus blaming Soviet aggression alone.',
    },
  },
  {
    topicId: 'hist-3',
    subIndex: 1,
    title: '3.2 European crises & containment (Berlin, NATO, Warsaw Pact)',
    summary: 'Division of Germany, the Berlin Blockade, military alliances, and Eastern Bloc uprisings.',
    concepts: [
      {
        heading: '3.2.1 Berlin Blockade & Airlift (1948–1949)',
        detail:
          'After Western allies introduced the Deutschmark in Bizonia/Trizonia, Stalin cut land access to West Berlin. The 11-month Anglo-American Airlift sustained the city peacefully, accelerating the creation of two German states (FRG & GDR) and NATO (April 1949).',
      },
      {
        heading: '3.2.2 NATO, West German rearmament & the Warsaw Pact (1949–1955)',
        detail:
          'West Germany’s entry into NATO in 1955 triggered the Soviet formation of the Warsaw Pact, cementing Europe into two heavily armed, nuclear-backed military blocs.',
      },
      {
        heading: '3.2.3 Crises inside the Eastern Bloc: Hungary (1956) & Prague Spring (1968)',
        detail:
          'When Imre Nagy moved to withdraw Hungary from the Warsaw Pact (1956) and Alexander Dubček promoted "socialism with a human face" (1968), Soviet tanks intervened—formalized in the Brezhnev Doctrine restricting satellite sovereignty while NATO avoided military interference.',
      },
      {
        heading: '3.2.4 The Berlin Wall (1961) & stabilization of European spheres',
        detail:
          'To halt the brain drain of ~3.5 million East Germans fleeing through West Berlin, Ulbricht and Khrushchev erected the Berlin Wall in August 1961—a propaganda defeat for communism that paradoxically stabilized the Central European flashpoint.',
      },
    ],
    workedExample: {
      scenario: 'Why did the Berlin Wall (1961) paradoxically reduce the immediate risk of nuclear war in Europe?',
      analysis:
        'By sealing East Germany’s demographic hemorrhage without seizing West Berlin, Khrushchev defused his own ultimatum threats while Kennedy accepted de facto division ("a wall is a hell of a lot better than a war").',
    },
    markschemeChecklist: [
      'Explain how Western currency reform directly triggered the 1948 Berlin Blockade.',
      'Contrast US rhetoric of "rollback" with cautious non-intervention during Hungary 1956 and Czechoslovakia 1968.',
      'Link the Brezhnev Doctrine accurately to the 1968 Prague Spring.',
    ],
    quickCheck: {
      question: 'What immediate event prompted the USSR to establish the Warsaw Pact in May 1955?',
      options: [
        'West Germany’s admission into NATO and rearmament.',
        'The signing of the Marshall Plan in 1947.',
        'The fall of the Berlin Wall.',
      ],
      correctIndex: 0,
      explanation: 'Soviet security fears over a rearmed West Germany inside NATO precipitated the Warsaw Pact.',
    },
  },
  {
    topicId: 'hist-3',
    subIndex: 2,
    title: '3.3 Global proxy conflicts (Korea, Cuba, Vietnam, Afghanistan)',
    summary: 'How superpower rivalry globalized across Asia, Latin America, and the Middle East.',
    concepts: [
      {
        heading: '3.3.1 Korean War (1950–1953) & NSC-68 globalization',
        detail:
          'North Korea’s invasion of the South (with Stalin’s cautious backing) triggered UN/US intervention, Chinese entry after MacArthur crossed the 38th parallel, and NSC-68’s massive US rearmament—turning containment into a global military commitment.',
      },
      {
        heading: '3.3.2 Cuban Missile Crisis (1962) & nuclear brinkmanship',
        detail:
          'Following the failed Bay of Pigs invasion, Khrushchev placed nuclear missiles in Cuba to defend Castro and offset US Jupiter missiles in Turkey. Thirteen days of crisis ended via a US naval quarantine, secret Turkish-missile trade, and the Moscow–Washington Hotline.',
      },
      {
        heading: '3.3.3 Vietnam War & limits of superpower military force',
        detail:
          'Driven by Domino Theory, US escalation in Vietnam failed to defeat North Vietnamese/Viet Cong nationalism and guerrilla endurance, sparking domestic anti-war backlash, Nixon’s Vietnamization, and Saigon’s 1975 collapse.',
      },
      {
        heading: '3.3.4 Soviet–Afghan War (1979–1989) & collapse of Detente',
        detail:
          'The December 1979 Soviet intervention to prop up Kabul’s Marxist regime ended Detente, drew US/Pakistani-backed Mujahideen resistance, and bled Soviet finances and morale—mirroring America’s Vietnam quagmire.',
      },
    ],
    workedExample: {
      scenario: 'Compare the global impact of the Korean War (1950–53) and the Cuban Missile Crisis (1962).',
      analysis:
        'Korea expanded and militarized the Cold War globally (NSC-68, Sino-American hostility), whereas the terrifying brinkmanship of Cuba pushed both superpowers toward nuclear arms management (Partial Test Ban Treaty 1963) and eventual Detente.',
    },
    markschemeChecklist: [
      'Highlight local nationalist agency (Kim, Castro, Ho Chi Minh) rather than treating regional leaders as mere puppets.',
      'Include the secret US agreement to remove Jupiter missiles from Turkey when analyzing Cuba 1962.',
      'Connect Vietnam and Afghanistan to economic overstretch and shifting domestic politics.',
    ],
    quickCheck: {
      question: 'Which major arms-control step followed directly from the near-catastrophe of the 1962 Cuban Missile Crisis?',
      options: [
        'Installation of the Moscow–Washington Hotline and the 1963 Partial Nuclear Test Ban Treaty.',
        'Immediate dissolution of NATO and the Warsaw Pact.',
        'The signing of the Treaty of Versailles.',
      ],
      correctIndex: 0,
      explanation: 'Brinkmanship convinced Kennedy and Khrushchev that direct communication and nuclear limits were urgent.',
    },
  },
  {
    topicId: 'hist-3',
    subIndex: 3,
    title: '3.4 Detente, Second Cold War & collapse of the USSR',
    summary: 'Arms control, Ostpolitik, Sino-US rapprochement, Reagan, Gorbachev, and 1989–1991.',
    concepts: [
      {
        heading: '3.4.1 Detente, SALT I, Ostpolitik & Helsinki Accords (1969–1975)',
        detail:
          'Nuclear parity, Vietnam fatigue, and the Sino-Soviet Split pushed Nixon, Brezhnev, and Willy Brandt toward SALT I (1972), US–China rapprochement, Ostpolitik recognizing European borders, and the 1975 Helsinki Accords (whose Basket Three empowered Eastern European human-rights dissidents).',
      },
      {
        heading: '3.4.2 Second Cold War: Reagan, SDI & renewed tension (1979–1985)',
        detail:
          'Following the Soviet invasion of Afghanistan and SS-20 deployments, President Reagan rejected Detente, ramped up defense spending, launched the Strategic Defense Initiative ("Star Wars"), and supported anti-communist movements worldwide.',
      },
      {
        heading: '3.4.3 Gorbachev’s Perestroika, Glasnost & Sinatra Doctrine',
        detail:
          'Confronting severe Soviet economic stagnation, Mikhail Gorbachev introduced Perestroika (economic restructuring), Glasnost (political openness), summit diplomacy (INF Treaty 1987), and abandoned the Brezhnev Doctrine in favor of non-intervention ("Sinatra Doctrine").',
      },
      {
        heading: '3.4.4 Revolutions of 1989 & dissolution of the USSR (1991)',
        detail:
          'Without Soviet military backing, communist regimes fell peacefully across Poland (Solidarity), Hungary, Czechoslovakia, and East Germany (Berlin Wall opened Nov 1989). Nationalist secession and the failed Aug 1991 coup ended the USSR in December 1991.',
      },
    ],
    workedExample: {
      scenario: 'Evaluate the role of Gorbachev versus Reagan in ending the Cold War.',
      analysis:
        'Reagan’s military pressure (SDI) raised Soviet defense costs, yet structural Soviet economic stagnation and Gorbachev’s deliberate refusal to deploy tanks in Eastern Europe in 1989—paired with reciprocal summit diplomacy—proved decisive in ending the conflict peacefully.',
    },
    markschemeChecklist: [
      'Weigh long-term Soviet economic decay against individual leadership (Gorbachev/Reagan) and grassroots movements (Solidarity).',
      'Explain how Helsinki Basket Three (1975) unintentionally strengthened dissidents like Charter 77.',
      'Distinguish 1989 (collapse of Eastern Bloc) from Dec 1991 (dissolution of the USSR itself).',
    ],
    quickCheck: {
      question: 'What was the significance of Gorbachev’s "Sinatra Doctrine" in 1989?',
      options: [
        'It signaled that the USSR would no longer intervene militarily to prop up Eastern European communist regimes, replacing the Brezhnev Doctrine.',
        'It doubled Soviet troops stationed in Berlin.',
        'It created a new economic trade bloc with China.',
      ],
      correctIndex: 0,
      explanation: 'Allowing Warsaw Pact states to "do it their way" enabled the largely peaceful 1989 revolutions.',
    },
  },
  {
    topicId: 'hist-4',
    subIndex: 0,
    title: '4.1 Interwar Europe & Versailles settlement diplomacy (HL)',
    summary: 'Deep Paper 3 analysis of the Paris Peace treaties, Weimar survival, Locarno, and interwar crises.',
    concepts: [
      {
        heading: '4.1.1 Competing peacemaker aims at Paris (1919) (HL)',
        detail:
          'Wilson’s idealistic Fourteen Points (self-determination, League of Nations) clashed with Clemenceau’s demand for French security and reparations and Lloyd George’s balance between penalizing Germany and preserving European trade.',
        hlOnly: true,
      },
      {
        heading: '4.1.2 Terms & controversies of Versailles and the minor treaties (HL)',
        detail:
          'Article 231 (War Guilt), £6.6B reparations, military limits, and territorial losses (plus Saint-Germain, Trianon, Neuilly, and Sèvres/Lausanne) left millions of ethnic minorities inside new Central European successor states.',
        hlOnly: true,
      },
      {
        heading: '4.1.3 Ruhr Crisis (1923), Dawes Plan & "Locarno Spirit" (1924–1929) (HL)',
        detail:
          'Franco-Belgian occupation of the Ruhr triggered German passive resistance and hyperinflation, resolved through US-backed Dawes loans, Stresemann’s fulfillment policy, and the 1925 Locarno Treaties guaranteeing Western (though not Eastern) borders.',
        hlOnly: true,
      },
      {
        heading: '4.1.4 Impact of the Great Depression on European democracies (HL)',
        detail:
          'Recall of US short-term loans after 1929 shattered Weimar stability, weakened French Third Republic coalitions, and encouraged protectionist tariffs that eroded collective European diplomacy.',
        hlOnly: true,
      },
      {
        heading: '4.1.5 Spanish Civil War (1936–1939) as European ideological crucible (HL)',
        detail:
          'Polarization between the Second Republic and Franco’s Nationalists escalated via German/Italian military aid and Soviet backing while Anglo-French Non-Intervention starved the Republic of arms.',
        hlOnly: true,
      },
      {
        heading: '4.1.6 Historiographical debate: Was Versailles a "20-year truce"? (HL)',
        detail:
          'Keynes’ early critique of harsh economic terms contrasts with modern historians (Margaret MacMillan, Zara Steiner) who argue Versailles was flawed yet workable had enforcement and Great Depression recovery not collapsed.',
        hlOnly: true,
      },
    ],
    workedExample: {
      scenario: 'Paper 3 essay: "To what extent did the Locarno Treaties (1925) achieve genuine European security?"',
      analysis:
        'Locarno reconciled France and Germany over the Rhineland and brought Germany into the League (1926), yet its failure to guarantee Eastern borders (Poland/Czechoslovakia) and reliance on fragile US Dawes loans left peace structurally vulnerable.',
    },
    markschemeChecklist: [
      'Cite specific treaty clauses, dates, and diplomats (Stresemann, Briand, Chamberlain) in Paper 3.',
      'Differentiate Western vs. Eastern European security arrangements in the 1920s.',
      'Integrate named historiographical debates smoothly into analytical evaluation.',
    ],
    quickCheck: {
      question: 'What major diplomatic omission weakened the 1925 Locarno Treaties as a long-term European peace framework?',
      options: [
        'Germany accepted its western borders with France and Belgium but refused to guarantee its eastern borders with Poland and Czechoslovakia.',
        'France refused to attend the conference.',
        'Locarno abolished the League of Nations.',
      ],
      correctIndex: 0,
      explanation: 'Leaving eastern borders open for future revision exposed Locarno’s limits once Hitler took power.',
    },
  },
  {
    topicId: 'hist-4',
    subIndex: 1,
    title: '4.2 Post-1945 regional reconstruction & decolonization (HL)',
    summary: 'Economic recovery, European integration, welfare states, and imperial withdrawal after 1945.',
    concepts: [
      {
        heading: '4.2.1 Post-1945 economic miracles & Western welfare states (HL)',
        detail:
          'Marshall Aid, currency reform (Erhard’s social market economy in West Germany), Keynesian demand management, and welfare expansion (UK NHS, French Les Trente Glorieuses) drove rapid Western European recovery and democratic stability.',
        hlOnly: true,
      },
      {
        heading: '4.2.2 Early European integration: ECSC (1951) to Treaty of Rome (1957) (HL)',
        detail:
          'Pooling French and German coal and steel (Schuman Plan/ECSC) aimed to make future European war materially impossible, expanding into the EEC common market via the 1957 Treaty of Rome.',
        hlOnly: true,
      },
      {
        heading: '4.2.3 Post-war Stalinization & Eastern Bloc economic models (HL)',
        detail:
          'Command economies prioritized heavy industry and collectivization, delivering initial industrial growth and basic social provision yet suffering chronic consumer shortages, low productivity, and political repression.',
        hlOnly: true,
      },
      {
        heading: '4.2.4 Causes of post-1945 European decolonization (HL)',
        detail:
          'Imperial exhaustion after WWII, anti-colonial nationalist movements, shifting UN norms, and Cold War superpower skepticism accelerated British, French, and Dutch withdrawal across Asia and Africa.',
        hlOnly: true,
      },
      {
        heading: '4.2.5 Negotiated withdrawal vs. violent colonial wars (HL)',
        detail:
          'Contrast negotiated (yet tragic) British partition in India (1947) and gradual African transitions against protracted French wars in Indochina (Dien Bien Phu 1954) and Algeria (1954–62) that collapsed France’s Fourth Republic.',
        hlOnly: true,
      },
      {
        heading: '4.2.6 Post-1973 oil shocks, stagflation & neo-liberal shift (HL)',
        detail:
          'OPEC oil embargoes ended the post-war boom, sparking stagflation that challenged Keynesian consensus and paved the way for Thatcherite privatization in Britain and market reforms across Western Europe.',
        hlOnly: true,
      },
    ],
    workedExample: {
      scenario: 'Paper 3 essay: "Examine the reasons for the rapid economic recovery of West Germany between 1948 and 1963."',
      analysis:
        'Weigh Erhard’s 1948 currency reform and social market policies alongside Marshall Plan capital, skilled refugee labor inflows, Korean War export demand, and cooperative union-management codetermination.',
    },
    markschemeChecklist: [
      'Link economic policies explicitly to political stability and regional alliances.',
      'Check exact date boundaries in Paper 3 prompts before outlining.',
      'Compare multiple explanatory factors rather than relying on one single cause.',
    ],
    quickCheck: {
      question: 'What was the core political goal of the 1951 European Coal and Steel Community (ECSC)?',
      options: [
        'Integrating French and German war-making industries under supranational oversight to make future European conflict impossible.',
        'Creating a unified European military command outside NATO.',
        'Expanding colonial empires in Southeast Asia.',
      ],
      correctIndex: 0,
      explanation: 'Jean Monnet and Robert Schuman used economic interdependence to anchor lasting peace.',
    },
  },
  {
    topicId: 'hist-4',
    subIndex: 2,
    title: '4.3 Historiographical synthesis & Paper 3 essay technique (HL)',
    summary: 'Writing three 50-minute Paper 3 essays with depth, command-term precision, and critical judgment.',
    concepts: [
      {
        heading: '4.3.1 Command-term calibration: "To what extent", "Discuss", "Examine" (HL)',
        detail:
          'Each IB command term signals a specific evaluative posture: "To what extent" requires weighing a named factor against alternatives; "Compare and contrast" demands sustained similarities and differences; "Examine" unpacks underlying assumptions and interconnections.',
        hlOnly: true,
      },
      {
        heading: '4.3.2 Respecting strict chronological & geographic boundaries (HL)',
        detail:
          'Examiners award zero credit for material outside a prompt’s stated years or region. Always underline start/end dates during your 5-minute essay plan so every paragraph stays inside scope.',
        hlOnly: true,
      },
      {
        heading: '4.3.3 Thematic argument architecture under 50-minute timing (HL)',
        detail:
          'Organize Paper 3 essays into 3–4 analytical themes (e.g., Political, Economic, Diplomatic, Ideological) with a sharp thesis, clear topic sentences, dense primary facts, and explicit mini-judgments linking back to the question.',
        hlOnly: true,
      },
      {
        heading: '4.3.4 Integrating historiography organically (HL)',
        detail:
          'Embed contrasting historical schools or named historians directly inside relevant paragraphs to substantiate counterarguments—evaluating WHY historians disagree (new archives, ideological lens, emphasis on structure vs. agency).',
        hlOnly: true,
      },
      {
        heading: '4.3.5 Weighing relative significance in conclusions (HL)',
        detail:
          'Top-band (13–15/15) essays avoid neutral "both sides mattered" endings; they deliver a decisive, nuanced hierarchy of causes showing how primary and secondary factors interacted.',
        hlOnly: true,
      },
      {
        heading: '4.3.6 Avoiding narrative drift across three consecutive essays (HL)',
        detail:
          'Paper 3 requires three essays in 2h 30m (50 minutes each). Spending 5 minutes planning each thesis and evidence grid prevents storytelling drift and preserves consistent quality on Essay 3.',
        hlOnly: true,
      },
    ],
    workedExample: {
      scenario: 'Plan a 50-minute Paper 3 essay: "To what extent was economic crisis the main cause of political instability in Germany (1919–1933)?"',
      analysis:
        'Thesis: Economic shocks (1923 hyperinflation, 1929 Depression) acted as decisive triggers, yet pre-existing constitutional flaws (Article 48), Versailles resentment, and conservative elite hostility were necessary structural preconditions.',
    },
    markschemeChecklist: [
      'Stick strictly to 50 minutes per essay (5m plan, 42m write, 3m check) across all three Paper 3 questions.',
      'Ensure every paragraph opens with an analytical claim, not a date-led narrative.',
      'Deliver an explicit evaluative judgment answering the exact command term.',
    ],
    quickCheck: {
      question: 'What is the single most common reason strong HL History students drop from the 13–15 band to the 7–9 band on Paper 3?',
      options: [
        'Slipping into chronological storytelling instead of analytical argument, or drifting outside the prompt’s stated date range.',
        'Including specific dates and names.',
        'Writing a 5-minute outline before drafting.',
      ],
      correctIndex: 0,
      explanation: 'Sustained analytical focus inside exact chronological boundaries separates Band 7 Paper 3 essays.',
    },
  },

  // ═══════════════════════════════════════════════════════════════
  // PSYCHOLOGY (15 sections · 48 SL / 64 HL)
  // ═══════════════════════════════════════════════════════════════
  {
    topicId: 'psych-1',
    subIndex: 0,
    title: '1.1 The brain, localization & neuroplasticity',
    summary: 'Brain imaging, localization of function, synaptic plasticity, and neural networks.',
    concepts: [
      {
        heading: '1.1.1 Techniques used to study the brain (MRI, fMRI, PET)',
        detail:
          'Structural MRI maps anatomical brain tissue using magnetic fields, whereas functional MRI (fMRI) tracks blood-oxygen-level-dependent (BOLD) changes to infer active brain regions during tasks—offering high spatial resolution without radiation, though correlational.',
      },
      {
        heading: '1.1.2 Localization of brain function (strict vs. relative)',
        detail:
          'Classic case studies (Broca’s area in speech production, HM’s hippocampus in explicit memory consolidation) support localization, while modern neuroscience favors relative localization across distributed interacting neural networks.',
      },
      {
        heading: '1.1.3 Neuroplasticity & dendritic branching',
        detail:
          'The brain reorganizes synaptic connections in response to experience, learning, or injury through dendritic branching and long-term potentiation (LTP), illustrated by Maguire et al. (2000) showing larger posterior hippocampi in London taxi drivers.',
      },
      {
        heading: '1.1.4 Neural pruning & synaptic efficiency',
        detail:
          'Unused synaptic connections are selectively eliminated ("use it or lose it") during development and skill acquisition, streamlining neural efficiency and demonstrating that structural plasticity involves both growth and pruning.',
      },
      {
        heading: '1.1.5 Brain lateralization & split-brain research',
        detail:
          'Sperry and Gazzaniga’s split-brain studies (severed corpus callosum) revealed hemispheric specialization—typically left-hemisphere language production and right-hemisphere visuospatial processing—working seamlessly together in intact brains.',
      },
    ],
    workedExample: {
      scenario: 'SAQ (9 marks): Explain one study investigating neuroplasticity.',
      analysis:
        'Define neuroplasticity (brain’s ability to alter neural structure through experience), detail Maguire et al. (2000) MRI comparison of 16 London taxi drivers vs. 50 controls (larger posterior hippocampus correlating positively with years driving), and link findings explicitly to spatial-memory demand.',
    },
    markschemeChecklist: [
      'On SAQs (9 marks), give zero study evaluation—focus on clear theory, mechanism, 1 detailed study, and explicit prompt link.',
      'Always clarify that correlational MRI studies cannot prove causation alone without longitudinal designs.',
      'Specify exact brain regions (posterior hippocampus, amygdala, prefrontal cortex) rather than saying "the brain."',
    ],
    quickCheck: {
      question: 'What was a key methodological limitation of Maguire et al.’s (2000) study on London taxi drivers?',
      options: [
        'It was correlational/quasi-experimental, so it could not definitively prove driving caused larger hippocampi without longitudinal before-and-after scans.',
        'It used an animal sample of rats.',
        'It failed to include any control group.',
      ],
      correctIndex: 0,
      explanation: 'Quasi-experiments lack random allocation; Woollett & Maguire (2011) later added longitudinal evidence.',
    },
  },
  {
    topicId: 'psych-1',
    subIndex: 1,
    title: '1.2 Neurotransmitters, hormones & pheromones',
    summary: 'Synaptic transmission, agonists/antagonists, endocrine hormones, and pheromone evidence.',
    concepts: [
      {
        heading: '1.2.1 Neurotransmission & synaptic signaling',
        detail:
          'An action potential triggers neurotransmitter release from presynaptic vesicles across the synaptic cleft to bind postsynaptic receptors (generating excitatory EPSPs or inhibitory IPSPs), before reuptake or enzymatic breakdown terminates the signal.',
      },
      {
        heading: '1.2.2 Excitatory vs. inhibitory neurotransmitters & agonists/antagonists',
        detail:
          'Acetylcholine supports memory consolidation (Martinez & Kesner’s scopolamine antagonist study impaired maze recall), whereas serotonin regulates mood and inhibition. Agonists mimic/enhance neurotransmitter binding; antagonists block receptor sites.',
      },
      {
        heading: '1.2.3 Hormones & behavior (adrenaline, cortisol, oxytocin)',
        detail:
          'Secreted by endocrine glands into the bloodstream, hormones act slower and more broadly than neurotransmitters—for example, adrenaline enhances emotional memory consolidation via amygdala activation (Cahill & McGaugh 1995) and oxytocin modulates social trust.',
      },
      {
        heading: '1.2.4 Pheromones & human behavioral evidence',
        detail:
          'While chemical pheromones clearly guide insect and mammal mating/territory behaviors, human evidence (such as Wedekind’s MHC sweaty T-shirt study or Zhou et al.’s androstadienone research) remains debated due to tiny effect sizes and cultural confounds.',
      },
    ],
    workedExample: {
      scenario: 'ERQ (22 marks): Discuss the effect of one neurotransmitter on human or animal behavior.',
      analysis:
        'Explain acetylcholine’s role in hippocampal memory consolidation, contrast Martinez & Kesner (1991) rat scopolamine/physostigmine experiment with Antonova et al. (2011) human fMRI virtual-maze scopolamine study, and critically evaluate animal extrapolation and ecological validity.',
    },
    markschemeChecklist: [
      'Clearly distinguish neurotransmitters (fast, synaptic) from hormones (slower, bloodstream).',
      'Name whether a chemical agent in a study acts as an agonist or an antagonist.',
      'For pheromones, critically evaluate the gap between clear animal evidence and inconclusive human findings.',
    ],
    quickCheck: {
      question: 'In Martinez & Kesner (1991), why did rats injected with scopolamine take longer to solve the maze?',
      options: [
        'Scopolamine acted as an acetylcholine antagonist, blocking cholinergic receptors needed for memory retrieval.',
        'Scopolamine acted as a dopamine agonist speeding up movement.',
        'Scopolamine destroyed the rats’ eyesight.',
      ],
      correctIndex: 0,
      explanation: 'Blocking acetylcholine receptors impaired spatial memory performance compared to controls.',
    },
  },
  {
    topicId: 'psych-1',
    subIndex: 2,
    title: '1.3 Genetics, evolution & animal research (HL)',
    summary: 'Twin/adoption genetics, evolutionary explanations, and HL animal-model evaluation.',
    concepts: [
      {
        heading: '1.3.1 Twin, family & adoption studies in behavioral genetics',
        detail:
          'Comparing concordance rates between monozygotic twins (100% shared DNA) and dizygotic twins (~50%) estimates heritability—as in Kendler et al. (2006) on major depression—while adoption designs separate inherited predisposition from shared upbringing.',
      },
      {
        heading: '1.3.2 Gene–environment interaction & epigenetics',
        detail:
          'Genes rarely dictate behavior deterministically; environmental stressors activate or silence genetic vulnerability (e.g., Caspi et al. 2003 examining 5-HTT serotonin transporter variants and severe life stress in depression).',
      },
      {
        heading: '1.3.3 Evolutionary explanations of behavior',
        detail:
          'Natural selection favors traits enhancing survival and reproductive fitness—such as disgust avoiding pathogens (Curtis et al. 2004) or fear responses—though evolutionary hypotheses risk post-hoc storytelling that is hard to falsify experimentally.',
      },
      {
        heading: '1.3.4 Value of animal models in biological psychology (HL)',
        detail:
          'Animal research allows invasive brain lesions, pharmacological manipulation, and controlled genetic breeding impossible in humans (e.g., Rosenzweig & Bennett’s enriched-environment plasticity rats or Weaver et al.’s maternal-care epigenetics).',
        hlOnly: true,
      },
      {
        heading: '1.3.5 Limitations of generalizing animal findings to humans (HL)',
        detail:
          'Despite shared mammalian neurochemistry, human prefrontal complexity, language, and cultural mediation limit direct extrapolation from rodent stress or maze behavior to complex human psychological disorders.',
        hlOnly: true,
      },
      {
        heading: '1.3.6 Ethical guidelines for animal research: The Three Rs (HL)',
        detail:
          'Psychological ethics require Replacement (non-animal alternatives), Reduction (minimum sample size), and Refinement (minimizing pain and distress), weighed via cost–benefit scrutiny of potential human medical gains.',
        hlOnly: true,
      },
    ],
    workedExample: {
      scenario: 'HL Paper 1 ERQ: Discuss the value of animal models in research into human behavior.',
      analysis:
        'Present neuroplasticity (Rosenzweig & Bennett) and memory/ACh (Martinez & Kesner) studies showing causal control impossible in humans, then evaluate biological differences, artificial lab environments, and the Three Rs ethical framework.',
    },
    markschemeChecklist: [
      'Always distinguish genetic predisposition (vulnerability) from genetic determinism.',
      'Critique twin studies using the "equal environments assumption" (MZ twins are often treated more similarly than DZ twins).',
      'For HL animal-research ERQs, balance scientific control against extrapolation limits and ethical Three Rs.',
    ],
    quickCheck: {
      question: 'What does a 40% MZ twin concordance rate (compared to 20% DZ) for a disorder imply?',
      options: [
        'Both genetic predisposition AND non-shared environmental factors contribute, since concordance is well below 100%.',
        'The disorder is 100% genetically determined.',
        'Genetics plays zero role in the disorder.',
      ],
      correctIndex: 0,
      explanation: 'MZ concordance higher than DZ indicates heritability, while less than 100% proves environment matters.',
    },
  },
  {
    topicId: 'psych-2',
    subIndex: 0,
    title: '2.1 Models of memory & working memory',
    summary: 'Multi-Store Model (Atkinson & Shiffrin) versus Working Memory Model (Baddeley & Hitch).',
    concepts: [
      {
        heading: '2.1.1 Multi-Store Model (MSM): sensory, short-term & long-term memory',
        detail:
          'Atkinson & Shiffrin (1968) modeled memory as three linear stores differing in capacity, duration, and coding, with attention transferring input to STM and maintenance rehearsal transferring items to LTM—supported by Glanzer & Cunitz’s (1966) serial position effect.',
      },
      {
        heading: '2.1.2 Evaluating the Multi-Store Model',
        detail:
          'Case studies like HM (intact STM, impaired LTM transfer) and KF (impaired verbal STM, intact visual STM) confirmed separate stores yet exposed MSM’s flaw: STM is not a single unitary box and simple rehearsal is not the only route to LTM.',
      },
      {
        heading: '2.1.3 Working Memory Model (WMM): Central Executive & slave systems',
        detail:
          'Baddeley & Hitch (1974; updated 2000) replaced passive STM with an active Central Executive directing the Phonological Loop (verbal/auditory), Visuospatial Sketchpad (visual/spatial), and Episodic Buffer (integrating multimodal episodes with LTM).',
      },
      {
        heading: '2.1.4 Dual-task evidence & evaluating WMM',
        detail:
          'Baddeley & Hitch’s dual-task experiments showed participants perform simultaneous verbal + visual tasks smoothly but experience interference on two verbal tasks—confirming specialized subsystems, though the Central Executive remains vague and hard to localize.',
      },
    ],
    workedExample: {
      scenario: 'Compare how MSM and WMM explain dual-task interference.',
      analysis:
        'MSM struggles to explain why reciting numbers impairs reading comprehension yet barely impairs tracking a moving dot; WMM explains this cleanly because verbal tasks compete for the Phonological Loop while tracking uses the separate Visuospatial Sketchpad.',
    },
    markschemeChecklist: [
      'Specify capacity, duration, and primary coding for each MSM store.',
      'Name all four updated WMM components (Central Executive, Phonological Loop, Visuospatial Sketchpad, Episodic Buffer).',
      'Link neuropsychology case studies (HM, KF) precisely to model strengths and limitations.',
    ],
    quickCheck: {
      question: 'Which WMM component explains why reading a silent sentence while repeating "the-the-the" aloud impairs comprehension?',
      options: [
        'Both tasks compete simultaneously for the limited capacity of the Phonological Loop.',
        'Both tasks overload the Visuospatial Sketchpad.',
        'Long-term memory cannot store words.',
      ],
      correctIndex: 0,
      explanation: 'Articulatory suppression occupies the Phonological Loop’s articulatory control process.',
    },
  },
  {
    topicId: 'psych-2',
    subIndex: 1,
    title: '2.2 Schema theory & reconstructive memory',
    summary: 'How mental frameworks organize perception and distort eyewitness recall.',
    concepts: [
      {
        heading: '2.2.1 Schema theory: organization, assimilation & accommodation',
        detail:
          'Schemas are cognitive mental frameworks derived from prior experience that organize knowledge, guide attention, and generate expectations—speeding up processing while introducing systematic memory distortions.',
      },
      {
        heading: '2.2.2 Cultural schemas & Bartlett’s "War of the Ghosts" (1932)',
        detail:
          'British participants recalling an unfamiliar Native American folk tale shortened the story and rationalized unfamiliar elements ("canoes" became "boats"), demonstrating that recall is reconstructive rather than a literal video recording.',
      },
      {
        heading: '2.2.3 Context schemas: Brewer & Treyens (1981) office study',
        detail:
          'Participants waiting in a staged office accurately recalled schema-consistent items (desk, typewriter) and falsely "remembered" books that were absent, showing schemas fill memory gaps with expected details.',
      },
      {
        heading: '2.2.4 Reconstructive eyewitness memory & post-event misinformation',
        detail:
          'Loftus & Palmer (1974) demonstrated that changing a single leading verb ("smashed" vs. "hit") raised estimated car speeds and planted false memories of broken glass—proving post-event information alters memory traces.',
      },
    ],
    workedExample: {
      scenario: 'Evaluate Loftus & Palmer (1974) as evidence for reconstructive memory.',
      analysis:
        'High internal validity from controlled lab video and standardized manipulation of verb intensity; however, student participants viewing short video clips lack the emotional arousal and real stakes of genuine crime witnesses (Yuille & Cutshall 1986).',
    },
    markschemeChecklist: [
      'Define schema clearly before describing Bartlett (1932) or Brewer & Treyens (1981).',
      'Critique schema theory itself: it is difficult to observe directly or predict precisely when schema-inconsistent details stand out.',
      'Compare laboratory eyewitness findings against real-world field studies (e.g., Yuille & Cutshall).',
    ],
    quickCheck: {
      question: 'In Brewer & Treyens (1981), why did nearly one-third of participants falsely recall seeing books in the office?',
      options: [
        'Their pre-existing "academic office" schema filled in expected items that were not actually present.',
        'The researcher told them books were on the shelf.',
        'They had damaged hippocampi.',
      ],
      correctIndex: 0,
      explanation: 'Schema-driven reconstruction inserts culturally expected details during recall.',
    },
  },
  {
    topicId: 'psych-2',
    subIndex: 2,
    title: '2.3 Thinking, decision-making & cognitive biases',
    summary: 'Dual-process theory (System 1 vs. System 2), heuristics, and framing/anchoring biases.',
    concepts: [
      {
        heading: '2.3.1 Dual-Process Model: System 1 vs. System 2 (Kahneman)',
        detail:
          'Kahneman & Tversky distinguish fast, automatic, intuitive System 1 thinking (relying on heuristics) from slow, effortful, analytical System 2 reasoning—explaining why rational humans still make predictable judgment errors.',
      },
      {
        heading: '2.3.2 Availability & representativeness heuristics',
        detail:
          'The availability heuristic judges probability by how easily vivid examples come to mind (overestimating plane crashes after news coverage), while the representativeness heuristic judges by stereotype similarity while neglecting base rates.',
      },
      {
        heading: '2.3.3 Framing effect & loss aversion (Tversky & Kahneman 1981)',
        detail:
          'In the Asian Disease Problem, participants chose a sure option when framed as "200 lives saved" yet gambled when the identical outcome was framed as "400 people will die"—revealing that losses loom larger than equivalent gains.',
      },
      {
        heading: '2.3.4 Anchoring & confirmation bias',
        detail:
          'Initial arbitrary numbers ("anchors") bias subsequent numerical estimates (Englich et al. 2006 showed even experienced judges’ sentences shifted after rolling loaded dice), while confirmation bias favors evidence supporting existing beliefs.',
      },
    ],
    workedExample: {
      scenario: 'Explain how Tversky & Kahneman (1981) supports the Dual-Process Model of decision-making.',
      analysis:
        'Identical survival probabilities yielded opposite choices depending solely on gain vs. loss wording, showing intuitive System 1 emotional reactions ("lives saved" vs. "deaths") override deliberate System 2 mathematical equivalence checks.',
    },
    markschemeChecklist: [
      'Define both System 1 and System 2 accurately before analyzing a specific bias.',
      'Cite exact study results (e.g., 72% sure choice in gain frame vs. 78% gamble in loss frame).',
      'Evaluate ecological validity of hypothetical paper-and-pencil dilemmas versus real-world decisions (like Englich et al.’s judges).',
    ],
    quickCheck: {
      question: 'In Kahneman & Tversky’s Asian Disease Problem, what did changing wording from "lives saved" to "people will die" demonstrate?',
      options: [
        'The framing effect: people are risk-averse for gains but risk-seeking to avoid losses.',
        'People always calculate expected value strictly via System 2.',
        'Heuristics only affect children.',
      ],
      correctIndex: 0,
      explanation: 'Prospect theory and framing reveal asymmetric human sensitivity to gains versus losses.',
    },
  },
  {
    topicId: 'psych-2',
    subIndex: 3,
    title: '2.4 Emotion, cognition & digital technology (HL)',
    summary: 'Flashbulb memories, emotion–memory links, and HL cognitive effects of digital technology.',
    concepts: [
      {
        heading: '2.4.1 Flashbulb memory theory (Brown & Kulik 1977)',
        detail:
          'Brown & Kulik proposed that shocking, personally consequential events trigger a special neural encoding mechanism producing vivid, durable "photographic" memories of where you were and how you felt.',
      },
      {
        heading: '2.4.2 Longitudinal challenges to flashbulb accuracy (Neisser & Harsch 1992)',
        detail:
          'Testing students’ memories of the 1986 Challenger explosion one day and 2.5 years later revealed dramatic factual errors despite sky-high confidence—showing emotional arousal boosts subjective confidence more than literal accuracy.',
      },
      {
        heading: '2.4.3 Digital technology & transactive memory ("Google Effect") (HL)',
        detail:
          'Sparrow et al. (2011) found that expecting information to be saved digitally reduces recall of facts themselves while strengthening recall of WHERE to locate them—shifting cognition toward external digital transactive memory.',
        hlOnly: true,
      },
      {
        heading: '2.4.4 Media multitasking, attention & working memory load (HL)',
        detail:
          'Ophir et al. (2009) observed that heavy media multitaskers were more susceptible to irrelevant distractors and slower at task-switching, suggesting chronic digital switching can strain executive attention filtering.',
        hlOnly: true,
      },
      {
        heading: '2.4.5 Positive cognitive impacts of digital tools & balanced evaluation (HL)',
        detail:
          'Action video games and interactive simulations can improve visuospatial tracking and cognitive flexibility (Bavelier et al.); evaluating digital-tech studies requires noting fast-changing platforms and correlational screen-time designs.',
        hlOnly: true,
      },
    ],
    workedExample: {
      scenario: 'HL ERQ: Evaluate the effect of digital technology on cognitive processes.',
      analysis:
        'Contrast Sparrow et al. (2011) on externalized transactive memory and Ophir et al. (2009) on multitasking distraction against Bavelier’s visuospatial gains, critiquing correlational self-reports and rapidly evolving technology.',
    },
    markschemeChecklist: [
      'Highlight the confidence-versus-accuracy gap in flashbulb memory studies (Neisser & Harsch; Talarico & Rubin).',
      'For HL digital-technology ERQs, evaluate BOTH negative and positive cognitive effects rather than moralizing.',
      'Critique methodological limits (self-reported screen hours, cohort effects, short lab tasks).',
    ],
    quickCheck: {
      question: 'What did Neisser & Harsch’s (1992) longitudinal study of the Challenger explosion reveal about flashbulb memories?',
      options: [
        'Participants remained highly confident in their memories even when their accounts had become significantly inaccurate over time.',
        'Flashbulb memories remained 100% photographically accurate forever.',
        'Participants forgot the Challenger explosion occurred at all.',
      ],
      correctIndex: 0,
      explanation: 'High confidence—not infallible accuracy—is the defining feature of flashbulb memory.',
    },
  },
  {
    topicId: 'psych-3',
    subIndex: 0,
    title: '3.1 Social Identity Theory & social cognitive learning',
    summary: 'In-group/out-group categorization (Tajfel) and observational learning (Bandura).',
    concepts: [
      {
        heading: '3.1.1 Social Identity Theory (SIT): categorization, identification & comparison',
        detail:
          'Tajfel & Turner (1979) argued individuals derive self-esteem from group memberships through social categorization, social identification, and social comparison—seeking positive distinctiveness for the in-group over out-groups.',
      },
      {
        heading: '3.1.2 Minimal group paradigm & in-group favoritism (Tajfel 1970)',
        detail:
          'Even assigning schoolboys arbitrarily to "Klee" or "Kandinsky" groups prompted them to maximize relative in-group advantage over maximum joint profit—showing mere categorization can spark bias without prior conflict.',
      },
      {
        heading: '3.1.3 Social Cognitive Theory (SCT): modeling & four mediational steps',
        detail:
          'Bandura proposed that people learn behaviors observationally by watching models—mediated by Attention, Retention, Motor Reproduction, and Motivation (shaped by vicarious reinforcement and self-efficacy).',
      },
      {
        heading: '3.1.4 Empirical evidence & evaluation of SCT (Bandura 1961 Bobo doll)',
        detail:
          'Children who watched aggressive adult models imitated novel physical and verbal aggression toward a Bobo doll, especially with same-sex models; critics note artificial novelty of a Bobo doll and short-term lab measurement.',
      },
    ],
    workedExample: {
      scenario: 'SAQ (9 marks): Explain Social Identity Theory with reference to one study.',
      analysis:
        'Outline social categorization, identification, and comparison for positive distinctiveness; detail Tajfel et al. (1970) Klee/Kandinsky reward-matrix study showing boys sacrificed maximum absolute profit to widen the in-group margin over the out-group.',
    },
    markschemeChecklist: [
      'Name all three SIT cognitive stages and explain "positive distinctiveness."',
      'List all four SCT mediational processes (Attention, Retention, Reproduction, Motivation) accurately.',
      'Critique lab demand characteristics in both Tajfel’s matrices and Bandura’s Bobo doll setup.',
    ],
    quickCheck: {
      question: 'In Tajfel’s (1970) minimal group study, what allocation strategy did boys most consistently prefer?',
      options: [
        'Maximizing the difference in favor of their own in-group, even when it reduced total points earned.',
        'Maximizing total joint profit for both groups equally.',
        'Giving all points to the out-group.',
      ],
      correctIndex: 0,
      explanation: 'Prioritizing relative in-group advantage demonstrates the drive for positive distinctiveness.',
    },
  },
  {
    topicId: 'psych-3',
    subIndex: 1,
    title: '3.2 Cultural norms, dimensions & enculturation',
    summary: 'Hofstede’s cultural dimensions, enculturation processes, and conformity across cultures.',
    concepts: [
      {
        heading: '3.2.1 Cultural norms & Hofstede’s individualism vs. collectivism',
        detail:
          'Cultural norms are shared rules guiding appropriate behavior. Individualist cultures emphasize personal autonomy and uniqueness, whereas collectivist cultures prioritize group harmony, interdependence, and duty—influencing conformity and attribution.',
      },
      {
        heading: '3.2.2 Conformity across cultures (Asch 1951; Bond & Smith 1996)',
        detail:
          'Bond & Smith’s (1996) meta-analysis of 133 Asch-style line-judgment replications across 17 countries found significantly higher conformity in collectivist societies, where harmony is valued positively rather than viewed as weakness.',
      },
      {
        heading: '3.2.3 Enculturation: acquiring one’s native culture',
        detail:
          'Enculturation occurs throughout childhood via direct tuition, observational learning, and participatory social practices—illustrated by Odden & Rochat (2004) showing Samoan children acquired fishing and social-rank norms mostly through quiet observation.',
      },
      {
        heading: '3.2.4 Evaluating cultural dimension models (ecological fallacy)',
        detail:
          'Treating national averages (such as Hofstede’s IBM scores) as rigid individual labels commits the ecological fallacy; cultures evolve rapidly and contain wide within-country regional, generational, and socioeconomic variation.',
      },
    ],
    workedExample: {
      scenario: 'Evaluate Hofstede’s Individualism–Collectivism dimension as an explanation of human behavior.',
      analysis:
        'Useful macro-framework predicting broad patterns (Bond & Smith 1996 conformity meta-analysis), yet Hofstede’s original 1970s IBM corporate sample lacked gender/class diversity, treats dynamic cultures statically, and risks stereotyping individuals.',
    },
    markschemeChecklist: [
      'Distinguish clearly between enculturation (learning native culture) and acculturation (adapting to a second culture).',
      'Always warn against the ecological fallacy when discussing cultural dimensions.',
      'Use emic (culture-specific) vs. etic (universal) terminology cleanly.',
    ],
    quickCheck: {
      question: 'What is the "ecological fallacy" in cross-cultural psychology?',
      options: [
        'Assuming every individual in a country automatically matches that country’s average cultural dimension score.',
        'Conducting a study outdoors instead of in a lab.',
        'Comparing two cultures using translated questionnaires.',
      ],
      correctIndex: 0,
      explanation: 'Group-level cultural averages cannot reliably predict any single individual’s traits.',
    },
  },
  {
    topicId: 'psych-3',
    subIndex: 2,
    title: '3.3 Acculturation, globalization & stereotypes (HL)',
    summary: 'Berry’s acculturation strategies, stereotype threat, and HL globalization effects on identity.',
    concepts: [
      {
        heading: '3.3.1 Stereotype formation & stereotype threat (Steele & Aronson 1995)',
        detail:
          'Stereotypes act as social schemas that simplify perception yet distort judgment. Steele & Aronson (1995) showed that framing a verbal test as diagnostic of intelligence triggered stereotype threat anxiety, impairing Black students’ performance—eliminated when framed non-diagnostically.',
      },
      {
        heading: '3.3.2 Berry’s Acculturation Model & acculturative stress',
        detail:
          'Berry identified four strategies when individuals enter a new culture: Integration (maintaining heritage + engaging host culture, typically linked to lowest acculturative stress), Assimilation, Separation, and Marginalization.',
      },
      {
        heading: '3.3.3 Globalization & bicultural identity integration (HL)',
        detail:
          'Arnett (2002) argued global media fosters a bicultural identity blending local heritage with global youth culture—though rapid cultural change can also produce identity confusion or defensive traditionalism.',
        hlOnly: true,
      },
      {
        heading: '3.3.4 Empirical impact of global media on cultural norms (Becker 2002) (HL)',
        detail:
          'Becker et al. (2002) tracked Fijian adolescent girls before and three years after Western television arrived in 1995, documenting sharp rises in body-image dissatisfaction and disordered eating—illustrating global media’s power to reshape local beauty norms.',
        hlOnly: true,
      },
    ],
    workedExample: {
      scenario: 'HL ERQ: Discuss the influence of globalization on individual behavior and identity.',
      analysis:
        'Link Arnett’s bicultural identity framework to Becker et al. (2002) natural experiment in Fiji and Norasakkunkit & Uchida’s research on Japanese youth adapting to globalized work norms, evaluating methodological strengths of natural designs and cultural resilience.',
    },
    markschemeChecklist: [
      'Define all four of Berry’s acculturation outcomes clearly and note host-society attitudes also matter.',
      'Explain the working-memory anxiety mechanism behind stereotype threat.',
      'For HL globalization ERQs, highlight both assimilation pressures and creative local hybridization.',
    ],
    quickCheck: {
      question: 'According to Berry’s acculturation model, which strategy is generally associated with the lowest acculturative stress?',
      options: [
        'Integration (maintaining heritage identity while participating actively in the host society).',
        'Marginalization (rejecting both heritage and host cultures).',
        'Complete social isolation.',
      ],
      correctIndex: 0,
      explanation: 'Integration provides dual cultural support networks when the host society is welcoming.',
    },
  },
  {
    topicId: 'psych-4',
    subIndex: 0,
    title: '4.1 Health & well-being: diagnosis, etiology & treatment',
    summary: 'Reliability/validity of diagnosis, biopsychosocial etiology, and comparative treatment efficacy.',
    concepts: [
      {
        heading: '4.1.1 Reliability, validity & biases in clinical diagnosis',
        detail:
          'Diagnostic manuals (DSM-5, ICD-11) aim for inter-rater reliability and diagnostic validity, yet face challenges from symptom overlap (comorbidity), cultural idioms of distress, and confirmation/labeling biases (Rosenhan 1973).',
      },
      {
        heading: '4.1.2 Biopsychosocial etiology of major depressive disorder',
        detail:
          'Depression emerges from interacting biological vulnerabilities (5-HTT gene-stress interaction, neurotransmitter/HPA-axis dysregulation), cognitive distortions (Beck’s negative triad), and sociocultural stressors (poverty, bereavement, Brown & Harris 1978).',
      },
      {
        heading: '4.1.3 Biological vs. psychological treatments (SSRIs vs. CBT)',
        detail:
          'SSRIs alter synaptic serotonin availability rapidly but carry side effects and relapse risks upon discontinuation; Cognitive Behavioral Therapy (CBT) restructures maladaptive thoughts and builds durable coping skills, with combined therapy often optimal for severe depression (March et al. 2004).',
      },
      {
        heading: '4.1.4 Cultural considerations in treatment & help-seeking',
        detail:
          'Culturally adapted therapies respect family systems, somatic symptom expression, and stigma barriers—improving adherence compared to strictly Western individualistic clinical protocols.',
      },
    ],
    workedExample: {
      scenario: 'Paper 2 ERQ: Evaluate two approaches to the treatment of one psychological disorder.',
      analysis:
        'Compare SSRI pharmacotherapy and CBT for major depressive disorder using Kirsch et al. (2008) placebo meta-analysis and March et al. (2004) TADS adolescent trial—weighing symptom severity, relapse rates, cost, and cultural acceptability.',
    },
    markschemeChecklist: [
      'Always synthesize biological, cognitive, and sociocultural factors in Paper 2 etiology essays.',
      'Evaluate treatment studies for placebo effects, attrition, and follow-up duration.',
      'Address ethical issues in diagnosis (stigma, self-fulfilling prophecy, cultural bias).',
    ],
    quickCheck: {
      question: 'What did the TADS trial (March et al. 2004) conclude about treating adolescent major depression?',
      options: [
        'Combining fluoxetine (SSRI) with CBT achieved the highest improvement rate (71%) and reduced suicidal risk better than medication alone.',
        'Placebo outperformed both CBT and medication.',
        'CBT was completely ineffective.',
      ],
      correctIndex: 0,
      explanation: 'Multimodal biopsychosocial treatment often outperforms single-modality interventions in severe cases.',
    },
  },
  {
    topicId: 'psych-4',
    subIndex: 1,
    title: '4.2 Human development: attachment & cognitive growth',
    summary: 'Attachment theory (Bowlby/Ainsworth), Piaget vs. Vygotsky, and resilience.',
    concepts: [
      {
        heading: '4.2.1 Attachment theory & internal working models (Bowlby & Ainsworth)',
        detail:
          'Bowlby argued early caregiver bonds form an internal working model shaping future relationships. Ainsworth’s Strange Situation classified infant attachment into Secure, Insecure-Avoidant, and Insecure-Resistant (later Disorganized).',
      },
      {
        heading: '4.2.2 Cultural variation in attachment (van IJzendoorn & Kroonenberg 1988)',
        detail:
          'Meta-analysis across 8 countries confirmed Secure attachment was the modal pattern globally, yet avoidant rates were higher in Germany (valuing early independence) and resistant rates higher in Japan (rare caregiver separation)—revealing Western bias in the Strange Situation.',
      },
      {
        heading: '4.2.3 Cognitive development: Piaget’s stages vs. Vygotsky’s social scaffolding',
        detail:
          'Piaget emphasized universal maturational stages (sensorimotor to formal operational) driven by schema equilibration, whereas Vygotsky highlighted language, culture, and guided learning inside the Zone of Proximal Development (ZPD).',
      },
      {
        heading: '4.2.4 Poverty, deprivation & developmental resilience',
        detail:
          'Longitudinal studies of Romanian orphanage adoptees (Rutter et al. 2007) demonstrated sensitive windows for early institutional deprivation alongside remarkable catch-up plasticity when placed early in supportive adoptive homes.',
      },
    ],
    workedExample: {
      scenario: 'Compare Piaget and Vygotsky on how children acquire cognitive skills.',
      analysis:
        'Piaget views the child as a solitary scientist progressing through fixed biological stages (underestimating social language and early competence); Vygotsky treats cognition as socially co-constructed through scaffolding, explaining cross-cultural skill variation better.',
    },
    markschemeChecklist: [
      'Evaluate Ainsworth’s Strange Situation for cultural validity and laboratory artificiality.',
      'Contrast Piaget’s stage universality against Vygotsky’s ZPD and cultural tools.',
      'Highlight protective factors (warm mentor, stable schooling) when discussing developmental resilience.',
    ],
    quickCheck: {
      question: 'In Vygotsky’s theory, what is the Zone of Proximal Development (ZPD)?',
      options: [
        'The gap between what a learner can achieve independently and what they can accomplish with skilled social guidance (scaffolding).',
        'A fixed biological age when abstract logic begins automatically.',
        'The sensory motor reflex period in infancy.',
      ],
      correctIndex: 0,
      explanation: 'ZPD emphasizes the active role of teachers, peers, and cultural tools in driving cognitive growth.',
    },
  },
  {
    topicId: 'psych-4',
    subIndex: 2,
    title: '4.3 Human relationships: attraction, prosociality & conflict',
    summary: 'Personal attraction, bystanderism, altruism, and resolving intergroup conflict.',
    concepts: [
      {
        heading: '4.3.1 Biological, cognitive & sociocultural factors in attraction',
        detail:
          'Attraction combines biological cues (symmetry, MHC dissimilarity), cognitive proximity/similarity effects (Festinger; Morry’s attraction-similarity), and cultural norms governing mate selection and relationship commitment.',
      },
      {
        heading: '4.3.2 Communication & maintaining relationships (Gottman’s Four Horsemen)',
        detail:
          'Gottman’s longitudinal marital observations identified four destructive communication patterns—Criticism, Contempt, Defensiveness, and Stonewalling—predicting breakdown far more reliably than mere frequency of disagreement.',
      },
      {
        heading: '4.3.3 Bystanderism vs. prosocial altruism (Latané & Darley; Batson)',
        detail:
          'Diffusion of responsibility and pluralistic ignorance explain bystander inaction in emergencies (Latané & Darley 1968), whereas Batson’s Empathy–Altruism model argues genuine empathic concern motivates helping even when escape is easy.',
      },
      {
        heading: '4.3.4 Intergroup conflict & cooperation (Sherif’s Robbers Cave 1961)',
        detail:
          'Sherif showed competition over scarce resources rapidly bred hostility between boys’ camp groups (Realistic Conflict Theory), and mere contact failed to heal division until shared superordinate goals required genuine cooperation.',
      },
    ],
    workedExample: {
      scenario: 'Evaluate two explanations of prosocial behavior (kin selection vs. empathy–altruism).',
      analysis:
        'Kin selection (Hamilton’s rule; Madsen et al. 2007) explains genetic bias toward helping relatives across cultures but struggles with costly stranger altruism; Batson’s empathy–altruism (Toi & Batson 1982) accounts for stranger helping yet faces difficulty proving purely selfless motives.',
    },
    markschemeChecklist: [
      'Distinguish diffusion of responsibility from informational social influence in bystanderism.',
      'Cite Sherif’s superordinate goals alongside Allport’s Contact Hypothesis conditions (equal status, institutional support).',
      'Balance laboratory elegance against field realism (e.g., Piliavin’s subway study vs. Latané & Darley’s intercom study).',
    ],
    quickCheck: {
      question: 'In Sherif’s Robbers Cave (1961) field experiment, what finally reduced hostility between the Eagles and Rattlers?',
      options: [
        'Introducing shared superordinate goals (like fixing the camp water supply) that neither group could achieve alone.',
        'Placing both groups in the same dining hall without shared tasks.',
        'Giving prizes only to the winning team.',
      ],
      correctIndex: 0,
      explanation: 'Mere contact escalated food fights; cooperative interdependence toward superordinate goals built unity.',
    },
  },
  {
    topicId: 'psych-5',
    subIndex: 0,
    title: '5.1 Quantitative & qualitative designs, sampling & bias (HL)',
    summary: 'Mastering Paper 3 research design analysis: experiments, interviews, observations, and sampling.',
    concepts: [
      {
        heading: '5.1.1 True, quasi & natural experiments vs. correlational studies (HL)',
        detail:
          'Only true experiments manipulate an IV with random allocation to establish cause-and-effect; quasi-experiments rely on pre-existing groups, natural experiments exploit real-world events, and correlations quantify relationships without proving causation.',
        hlOnly: true,
      },
      {
        heading: '5.1.2 Qualitative methods: semi-structured interviews, focus groups & observations (HL)',
        detail:
          'Semi-structured interviews blend prepared open questions with flexible probing for rich subjective meaning; observations vary along participant/non-participant and covert/overt dimensions, trading natural authenticity against ethical consent.',
        hlOnly: true,
      },
      {
        heading: '5.1.3 Sampling techniques & representativeness (HL)',
        detail:
          'Contrast random and stratified sampling (higher generalizability) with opportunity/convenience, self-selected volunteer, purposive, and snowball sampling—explaining directly how the stimulus sample limits or suits the study’s aim.',
        hlOnly: true,
      },
      {
        heading: '5.1.4 Researcher bias, participant bias & demand characteristics (HL)',
        detail:
          'Identify concrete threats inside the Paper 3 stimulus: confirmation bias, social desirability bias, screw-you effect, Hawthorne effect, or leading interview questions—and propose practical controls such as double-blind designs or reflexivity.',
        hlOnly: true,
      },
    ],
    workedExample: {
      scenario: 'Paper 3 stimulus: A researcher recruits 12 university volunteers via posters to interview them face-to-face about workplace stress.',
      analysis:
        'Identify self-selected/purposive sampling; explain strengths (articulate, motivated participants giving rich qualitative depth) and limitations (volunteer bias, narrow student/young-adult demographic, social desirability in face-to-face disclosure).',
    },
    markschemeChecklist: [
      'Quote specific operational details from the unseen Paper 3 stimulus in EVERY answer.',
      'Never give generic textbook definitions detached from the stimulus scenario.',
      'Match statistical or qualitative terminology accurately to the stimulus method.',
    ],
    quickCheck: {
      question: 'In IB Psychology HL Paper 3, why does a textbook definition of "opportunity sampling" alone earn low marks?',
      options: [
        'Marks require explicitly applying concepts to the exact participants, setting, and procedure described in the unseen stimulus.',
        'Opportunity sampling is never tested on Paper 3.',
        'Paper 3 only asks multiple-choice questions.',
      ],
      correctIndex: 0,
      explanation: 'Every Paper 3 markband prioritizes direct stimulus application over rote definitions.',
    },
  },
  {
    topicId: 'psych-5',
    subIndex: 1,
    title: '5.2 Credibility, triangulation, ethics & generalizability (HL)',
    summary: 'Evaluating trustworthiness, ethical safeguards, and transferability in Paper 3 stimuli.',
    concepts: [
      {
        heading: '5.2.1 Ensuring credibility & trustworthiness in qualitative research (HL)',
        detail:
          'Qualitative rigor replaces statistical validity with credibility—strengthened through reflexivity (researcher examining own biases), member checking (participants verifying transcripts/interpretations), thick description, and inter-coder agreement.',
        hlOnly: true,
      },
      {
        heading: '5.2.2 Triangulation: method, data, researcher & theory (HL)',
        detail:
          'Combining multiple data sources, methods (e.g., interviews + behavioral observation), or independent researchers cross-checks interpretations, reduces single-method bias, and deepens validity/credibility.',
        hlOnly: true,
      },
      {
        heading: '5.2.3 Ethical considerations in the stimulus & remedies (HL)',
        detail:
          'Audit informed consent, deception, protection from psychological/physical harm, anonymity/confidentiality, right to withdraw, and debriefing—always grounding every ethical point in specific vulnerabilities of the stimulus participants.',
        hlOnly: true,
      },
      {
        heading: '5.2.4 Generalizability: statistical, theoretical & representational (HL)',
        detail:
          'Quantitative samples seek statistical generalization to a target population, whereas small qualitative studies aim for representational (transferability to similar settings) or theoretical generalization refining psychological models.',
        hlOnly: true,
      },
    ],
    workedExample: {
      scenario: 'Paper 3 Question 3 (9 marks): Discuss the ethical considerations in a covert observational study of commuter helping behavior.',
      analysis:
        'Discuss lack of informed consent and inability to withdraw (mitigated partially because observation occurs in public space where expectations of privacy are low), risk of distress if a staged emergency looks real, strict anonymity of notes, and post-incident debriefing challenges.',
    },
    markschemeChecklist: [
      'Distinguish clearly between anonymity (no identifying info collected) and confidentiality (identities known to researcher but protected).',
      'Specify exact types of triangulation (method, data, researcher, theory) relevant to the stimulus.',
      'Address representational and theoretical generalization when evaluating small qualitative samples.',
    ],
    quickCheck: {
      question: 'Which qualitative practice involves sharing interview transcripts or emerging themes with participants to verify accuracy?',
      options: [
        'Member checking (credibility check).',
        'Double-blind allocation.',
        'Snowball sampling.',
      ],
      correctIndex: 0,
      explanation: 'Member checking reduces researcher misinterpretation and boosts qualitative credibility.',
    },
  },
];

export const LESSONS_HUMANITIES: Record<string, SubtopicLesson> =
  buildSubtopicLessonMap(HUMANITIES_SPECS);
