window.game={"compiled":"{\"title\":\"Red Hungary\",\"author\":\"Kayra\",\"ifid\":\"5B0E1C52-3C1A-4C37-9D58-4A9B6D2E7F10\",\"content\":\"\",\"scenes\":{\"prevScene\":{\"id\":\"prevScene\",\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"prevTopScene\":{\"id\":\"prevTopScene\",\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"jumpScene\":{\"id\":\"jumpScene\",\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"backSpecialScene\":{\"id\":\"backSpecialScene\",\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"returnScene\":{\"id\":\"returnScene\",\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"after_card\":{\"id\":\"after_card\",\"type\":\"scene\",\"title\":\"After the card\",\"onArrival\":[{\"$code\":\"window.Caucus.settle(Q);\"}],\"goTo\":[{\"id\":\"end_month\",\"predicate\":{\"$code\":\"return ((Q['actions_left'] || 0) <= 0);\"}},{\"id\":\"desk\",\"predicate\":{\"$code\":\"return ((Q['actions_left'] || 0) > 0);\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"desk.party_deck\":{\"id\":\"desk.party_deck\",\"title\":\"Party Affairs\",\"subtitle\":\"Draw a card.\",\"isDeck\":true,\"cardImage\":\"https://www.marxists.org/subject/art/posters/hungary/red-spark-1.jpg\",\"options\":[{\"id\":\"#party_affairs\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"desk\":{\"id\":\"desk\",\"type\":\"scene\",\"title\":\"The party desk\",\"newPage\":true,\"isHand\":true,\"maxCards\":3,\"onArrival\":[{\"$code\":\"Q.pinnedCardsDescription = Q.advisor_timer > 0\\n  ? 'Advisors - ' + Q.advisor_timer + (Q.advisor_timer === 1 ? ' month' : ' months') + ' until they can act again.'\\n  : 'Advisors - click an advisor to act.';\"}],\"options\":[{\"id\":\"@desk.party_deck\"},{\"id\":\"#advisor\"},{\"id\":\"@roster\"}],\"content\":{\"type\":\"heading\",\"content\":\"The party desk\"}},\"easy_discard\":{\"id\":\"easy_discard\",\"type\":\"scene\",\"title\":\"Return card to hand.\",\"goTo\":[{\"id\":\"desk\"}],\"onArrival\":[{\"$code\":\"var card = this.state.lastPlayedCard;\\ncard.image = card.cardImage;\\nthis.state.currentHands['desk'].push(card);\\nif (this.state.visits[card.id]) {\\n    this.state.visits[card.id] -= 1;\\n}\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"end_month\":{\"id\":\"end_month\",\"type\":\"scene\",\"title\":\"End the month\",\"onArrival\":[{\"$code\":\"Q.step += 1;\\nQ.actions_left = 1;\\nif (Q.advisor_timer > 0) { Q.advisor_timer -= 1; }\\nif (Q.crisis_cooldown > 0) { Q.crisis_cooldown -= 1; }\\nvar m = Q.step;\\nif (m % 2 == 0) { Q.order -= 1; }\\nif (m % 3 == 0) { Q.legitimacy -= 1; Q.kmp += 1; }\\nif (m % 3 == 1) { Q.entente -= 1; }\\nif (m % 3 == 2) { Q.workers -= 1; }\\nvar fs = ['right', 'center', 'left'];\\nfor (var i = 0; i < fs.length; i++) {\\n    if (m % 2 == 0) { Q[fs[i] + '_dissent'] += 2; }\\n}\"}],\"goTo\":[{\"id\":\"tick\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"main\":{\"id\":\"main\",\"type\":\"scene\",\"title\":\"Main\",\"newPage\":true,\"goTo\":[{\"id\":\"tick\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"work\":{\"id\":\"work\",\"type\":\"scene\",\"title\":\"Party work\",\"onArrival\":[{\"$code\":\"window.Caucus.settle(Q);\"}],\"goTo\":[{\"id\":\"desk\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"root.start_menu\":{\"id\":\"root.start_menu\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['danube'] = 0;\\nQ['chapter'] = 0;\"}],\"options\":[{\"id\":\"@root.begin\",\"title\":\"Start game\"},{\"id\":\"@root.credits\",\"title\":\"Credits\"}],\"content\":{\"type\":\"heading\",\"content\":\"Red Hungary\"}},\"resume_party\":{\"id\":\"resume_party\",\"type\":\"scene\",\"title\":\"Back to business\",\"onArrival\":[{\"$code\":\"if(Q.danube)window.Line.resume(Q);\"}],\"goTo\":[{\"id\":\"danube_route\",\"predicate\":{\"$code\":\"return ((Q['danube'] || 0)===1);\"}},{\"id\":\"tick\",\"predicate\":{\"$code\":\"return ((Q['chapter'] || 0) != 2);\"}},{\"id\":\"sessions\",\"predicate\":{\"$code\":\"return (((((Q['danube'] || 0) != 1) && ((Q['chapter'] || 0)===2)) && ((Q['workers'] || 0) > 0)) && ((Q['sd_influence'] || 0) > 0));\"}},{\"id\":\"conclusion\",\"predicate\":{\"$code\":\"return ((((Q['danube'] || 0) != 1) && ((Q['chapter'] || 0)===2)) && ((((Q['workers'] || 0) <= 0) || ((Q['sd_influence'] || 0) <= 0))));\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"status\":{\"id\":\"status\",\"type\":\"scene\",\"title\":\"Status\",\"newPage\":true,\"isSpecial\":true,\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"Status\"},{\"type\":\"paragraph\",\"content\":[\"Date: \",{\"type\":\"insert\",\"insert\":0},\"\"]},{\"type\":\"paragraph\",\"content\":[\"Internal dissent: \",{\"type\":\"insert\",\"insert\":1},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"MSZDP: in Károlyi’s cabinet \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"MSZDP: on the National Council \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"MSZDP: in government \",\"predicate\":4},{\"type\":\"conditional\",\"content\":\"The unions are handling government business. \",\"predicate\":5},{\"type\":\"conditional\",\"content\":\"MSZDP: united with the KMP \",\"predicate\":6},\"\"]},{\"type\":\"heading\",\"content\":\"Public support\"},{\"type\":\"paragraph\",\"content\":[\"Labor support: \",{\"type\":\"insert\",\"insert\":7},\"\"]},{\"type\":\"paragraph\",\"content\":[\"Peasant support: \",{\"type\":\"insert\",\"insert\":8},\"\"]},{\"type\":\"heading\",\"content\":\"Government\"},{\"type\":\"paragraph\",\"content\":[\"Democratic legitimacy: \",{\"type\":\"insert\",\"insert\":9},\"\"]},{\"type\":\"paragraph\",\"content\":[\"Entente relations: \",{\"type\":\"insert\",\"insert\":10},\"\"]},{\"type\":\"paragraph\",\"content\":[\"Armed strength: \",{\"type\":\"insert\",\"insert\":11},\"\"]},{\"type\":\"paragraph\",\"content\":[\"Order and food supply: \",{\"type\":\"insert\",\"insert\":12},\"\"]},{\"type\":\"heading\",\"content\":\"Communists\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":[\"Kun’s supporters: \",{\"type\":\"insert\",\"insert\":14},\" \"],\"predicate\":13},{\"type\":\"conditional\",\"content\":[\"KMP strength: \",{\"type\":\"insert\",\"insert\":16},\" \"],\"predicate\":15},{\"type\":\"conditional\",\"content\":\"The KMP is banned. \",\"predicate\":17},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":[\"Communist influence in the joint party: \",{\"type\":\"insert\",\"insert\":19},\" \"],\"predicate\":18},\"\"]},{\"type\":\"paragraph\",\"content\":{\"type\":\"conditional\",\"content\":[\"Social Democratic influence in the Soviet Republic: \",{\"type\":\"insert\",\"insert\":21},\"\"],\"predicate\":20}}],\"stateDependencies\":[{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['step'] || 0);\"},\"qdisplay\":\"date\"},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['dissent_percent'] || 0);\"},\"qdisplay\":\"dissent\"},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['path'] || 0)===0) && ((Q['joinedCabinet'] || 0)===1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['path'] || 0)===0) && ((Q['joinedCabinet'] || 0)===0));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((((Q['path'] || 0)===1) && ((Q['ending'] || 0)===0))) || ((Q['ending'] || 0)===1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['path'] || 0)===4) && ((Q['ending'] || 0)===0));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['path'] || 0)===2) || ((Q['path'] || 0)===3));\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['workers'] || 0);\"},\"qdisplay\":\"level\"},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['peasants'] || 0);\"},\"qdisplay\":\"level\"},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['legitimacy'] || 0);\"},\"qdisplay\":\"level\"},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['entente'] || 0);\"},\"qdisplay\":\"level\"},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['army'] || 0);\"},\"qdisplay\":\"level\"},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['order'] || 0);\"},\"qdisplay\":\"level\"},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['step'] || 0) < 3);\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['kmp'] || 0);\"},\"qdisplay\":\"level\"},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((((Q['step'] || 0) >= 3) && ((Q['mayPolicy'] || 0) != 2)) && ((Q['path'] || 0) != 2)) && ((Q['path'] || 0) != 3));\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['kmp'] || 0);\"},\"qdisplay\":\"level\"},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['mayPolicy'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['path'] || 0)===2) || ((Q['path'] || 0)===3));\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['kmp'] || 0);\"},\"qdisplay\":\"level\"},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['sd_influence'] || 0) > 0);\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['sd_influence'] || 0);\"},\"qdisplay\":\"level\"}]}},\"bohm.officer_corps\":{\"id\":\"bohm.officer_corps\",\"title\":\"Put the officers under one command\",\"subtitle\":\"Böhm wants the volunteers to report to army headquarters.\",\"chooseIf\":{\"$code\":\"return ((Q['advisor_timer'] || 0) <= 0);\"},\"unavailableSubtitle\":\"Böhm wants the volunteers to report to army headquarters.\",\"onArrival\":[{\"$code\":\"Q['advisor_timer'] = 2;\\nQ['army'] = (Q['army'] || 0) + 2;\\nQ['center_strength'] = (Q['center_strength'] || 0) + 2;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 6;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) - 6;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The volunteers report to headquarters. Several delegates on the Left recognize their old commanding officers.\",\"type\":\"paragraph\"}},\"garami.entente_contacts\":{\"id\":\"garami.entente_contacts\",\"title\":\"Meet with the Entente\",\"subtitle\":\"Garami has friends among the Allied officials.\",\"chooseIf\":{\"$code\":\"return ((Q['advisor_timer'] || 0) <= 0);\"},\"unavailableSubtitle\":\"Garami has friends among the Allied officials.\",\"onArrival\":[{\"$code\":\"Q['advisor_timer'] = 2;\\nQ['entente'] = (Q['entente'] || 0) + 2;\\nQ['workers'] = (Q['workers'] || 0) - 1;\\nQ['right_strength'] = (Q['right_strength'] || 0) + 3;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 10;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 4;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Garami spends the afternoon with the Allied mission. At the next meeting the union delegates ask what he promised in our name.\",\"type\":\"paragraph\"}},\"landler.food\":{\"id\":\"landler.food\",\"title\":\"Let the flour trains go first\",\"subtitle\":\"The mills have flour waiting on the sidings.\",\"chooseIf\":{\"$code\":\"return ((Q['advisor_timer'] || 0) <= 0);\"},\"unavailableSubtitle\":\"The mills have flour waiting on the sidings.\",\"onArrival\":[{\"$code\":\"Q['advisor_timer'] = 2;\\nQ['order'] = (Q['order'] || 0) + 2;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['left_strength'] = (Q['left_strength'] || 0) + 2;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 6;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Landler gets the dispatchers to hold the passenger trains at Szolnok. The first wagons reach the Budapest bakeries before dawn.\",\"type\":\"paragraph\"}},\"peidl.relief\":{\"id\":\"peidl.relief\",\"title\":\"Open the union relief fund\",\"subtitle\":\"The unemployed have been selling their tools.\",\"chooseIf\":{\"$code\":\"return ((Q['advisor_timer'] || 0) <= 0);\"},\"unavailableSubtitle\":\"The unemployed have been selling their tools.\",\"onArrival\":[{\"$code\":\"Q['advisor_timer'] = 2;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['order'] = (Q['order'] || 0) + 2;\\nQ['right_strength'] = (Q['right_strength'] || 0) + 2;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 6;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The printers agree to give a day’s pay to keep the union kitchen open for the unemployed.\",\"type\":\"paragraph\"}},\"kunfi.factory_tour\":{\"id\":\"kunfi.factory_tour\",\"title\":\"Speak at the factories\",\"subtitle\":\"Kunfi is popular among the workers.\",\"chooseIf\":{\"$code\":\"return ((Q['advisor_timer'] || 0) <= 0);\"},\"unavailableSubtitle\":\"Kunfi is popular among the workers.\",\"onArrival\":[{\"$code\":\"Q['advisor_timer'] = 2;\\nQ['workers'] = (Q['workers'] || 0) + 2;\\nQ['left_strength'] = (Q['left_strength'] || 0) + 3;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 10;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 6;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Kunfi speaks at factories across Budapest. Garami’s supporters say he promises too much.\",\"type\":\"paragraph\"}},\"conclusion.expelled\":{\"id\":\"conclusion.expelled\",\"newPage\":true,\"options\":[{\"id\":\"@final.credits_end\",\"title\":\"End the game\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The credentials committee\"},{\"type\":\"paragraph\",\"content\":\"Kun has secured a majority and expelled us from the party. Our passes to the party offices are no longer valid.\"}]},\"weltner.party_line\":{\"id\":\"weltner.party_line\",\"title\":[\"Write an editorial for \",{\"type\":\"emphasis-1\",\"content\":\"Népszava\"}],\"subtitle\":\"Weltner decides what the party newspaper says.\",\"chooseIf\":{\"$code\":\"return ((Q['advisor_timer'] || 0) <= 0);\"},\"unavailableSubtitle\":\"Weltner decides what the party newspaper says.\",\"onArrival\":[{\"$code\":\"Q['advisor_timer'] = 2;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 1;\\nQ['center_strength'] = (Q['center_strength'] || 0) + 3;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) - 10;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Weltner reads his editorial to the party executive. Both wings agree to print it.\",\"type\":\"paragraph\"}},\"roster.vacancy\":{\"id\":\"roster.vacancy\",\"title\":\"Fill an open seat.\",\"viewIf\":{\"$code\":\"return (((Q['vacant'] || 0) > 0) && ((Q['candidates'] || 0) > 0));\"},\"goTo\":[{\"id\":\"roster.pick\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"republic_end\":{\"id\":\"republic_end\",\"type\":\"scene\",\"title\":\"December 1923\",\"newPage\":true,\"options\":[{\"id\":\"@root.start_menu\",\"title\":\"Play again.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":[\"\",{\"type\":\"conditional\",\"content\":\"The march on Budapest \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Across the aisle \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"A vote of no confidence \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"A Social Democratic republic \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"The parliamentary republic \",\"predicate\":4},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The southern regiments have entered Budapest. By the time the speaker calls the roll, soldiers are checking passes at the doors. The president resigns under guard. The unions take our membership lists out of the city. \",\"predicate\":5},{\"type\":\"conditional\",\"content\":\"The night train from Szeged arrives under police guard. The officers surrender their pistols on the platform. \",\"predicate\":6},{\"type\":\"conditional\",\"content\":\"By the time the frontier posts close, several officers have already fled. The rest take the oath. The opposition asks why we had to call on our neighbors. \",\"predicate\":7},{\"type\":\"conditional\",\"content\":\"The reservists report for duty. When the first regiment accepts its new commander, the remaining officers tender their resignations. \",\"predicate\":8},{\"type\":\"conditional\",\"content\":\"The rail strike leaves the southern regiments stranded. The officers resign before the unions agree to move the first train. \",\"predicate\":9},{\"type\":\"conditional\",\"content\":\"The officers find little support abroad. One by one the regiments send in their signed oaths. \",\"predicate\":10},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":[\"The cabinet survives. Our \",{\"type\":\"insert\",\"insert\":12},\" deputies return to the opposition benches. The next morning a queue of petitioners forms outside the union offices, just as it did in 1918. \"],\"predicate\":11},{\"type\":\"conditional\",\"content\":\"The vote on the budget brings us down. A caretaker ministry takes office until the next election. This time the soldiers stay in their barracks. \",\"predicate\":13},{\"type\":\"conditional\",\"content\":[\"We began the revolution without a single seat in Parliament. Today our \",{\"type\":\"insert\",\"insert\":15},\" deputies can pass a budget on their own. At the first reading the farm workers demand pensions on the same terms as the factory hands. \"],\"predicate\":14},{\"type\":\"conditional\",\"content\":[\"Our ministry survives the vote. With \",{\"type\":\"insert\",\"insert\":17},\" seats of our own we still have to bargain over the budget. \"],\"predicate\":16},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Communists have won a place for the factory councils on the boards of the state railways. At the railway workshops the men elect their first representatives in January. \",\"predicate\":18},{\"type\":\"conditional\",\"content\":\"Szabó has secured cheap credit for the small farms in return for his votes. \",\"predicate\":19},{\"type\":\"conditional\",\"content\":\"Károlyi keeps Foreign Affairs and a say in the appointment of every ambassador. \",\"predicate\":20},{\"type\":\"conditional\",\"content\":\"Károlyi stays at Justice. His deputies ask for a debate on our choice of ambassador to Vienna. \",\"predicate\":21},{\"type\":\"conditional\",\"content\":\"The Radicals have secured a secret ballot in the village elections. \",\"predicate\":22},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The families who received land have kept their deeds. Their children will inherit the farms. \",\"predicate\":23},{\"type\":\"conditional\",\"content\":\"The estate workers still elect the boards that hire them for the harvest. \",\"predicate\":24},{\"type\":\"conditional\",\"content\":\"Four years after the first election, the great estates remain in private hands. The farm workers have put land reform at the head of their next program. \",\"predicate\":25},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The conductor’s family moves into the new block in Újpest just before Christmas. \",\"predicate\":26},{\"type\":\"conditional\",\"content\":\"The conductor can see the depot from his kitchen window. He still has to move out if he loses his job. \",\"predicate\":27},{\"type\":\"conditional\",\"content\":\"The first tenants move into the municipal flats at Christmas. \",\"predicate\":28},{\"type\":\"conditional\",\"content\":\"The tenants’ association now has a branch in every tram depot in Budapest. \",\"predicate\":29},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Allied inspectors leave at the end of December. Our branch in Cluj now sends its dues to Bucharest. \",\"predicate\":30},{\"type\":\"conditional\",\"content\":\"When we needed the reservists, their rifles were still under Allied seal.\",\"predicate\":31}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['repEnd'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['repEnd'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['repEnd'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['repEnd'] || 0)===4);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['repEnd'] || 0)===5);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['repEnd'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['repEnd'] || 0) != 1) && ((Q['presidentVote'] || 0)===4));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['repEnd'] || 0) != 1) && ((Q['presidentVote'] || 0)===5));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['repEnd'] || 0) != 1) && ((Q['presidentVote'] || 0)===1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['repEnd'] || 0) != 1) && ((Q['presidentVote'] || 0)===2));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['repEnd'] || 0) != 1) && ((Q['presidentVote'] || 0)===3));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['repEnd'] || 0)===2);\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['ourSeats'] || 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['repEnd'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['repEnd'] || 0)===4);\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['ourSeats'] || 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['repEnd'] || 0)===5);\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['ourSeats'] || 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['repEnd'] || 0)===5) && ((Q['cabinet'] || 0)===7));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['repEnd'] || 0)===5) && ((Q['cabinet'] || 0)===4));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((((Q['repEnd'] || 0)===5) && ((((Q['cabinet'] || 0)===3) || ((Q['cabinet'] || 0)===5)))) && ((Q['foreignOurs'] || 0)===0));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((((Q['repEnd'] || 0)===5) && ((((Q['cabinet'] || 0)===3) || ((Q['cabinet'] || 0)===5)))) && ((Q['foreignOurs'] || 0)===1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((((Q['repEnd'] || 0)===5) && (((Q['cabinet'] || 0)===2) || ((Q['repEnd'] || 0)===5))) && ((Q['cabinet'] || 0)===5));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['publicHousing'] || 0)===4) && ((Q['repEnd'] || 0) != 1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['publicHousing'] || 0)===5) && ((Q['repEnd'] || 0) != 1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['publicHousing'] || 0)===1) && ((Q['repEnd'] || 0) != 1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['publicHousing'] || 0)===3) && ((Q['repEnd'] || 0) != 1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['augustTreaty'] || 0)===1) && ((Q['repEnd'] || 0) != 1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((((Q['augustTreaty'] || 0)===1) && ((Q['repEnd'] || 0)===1)) && ((Q['reservePermit'] || 0)===0));\"}}]}},\"faction_crisis.concede\":{\"id\":\"faction_crisis.concede\",\"onArrival\":[{\"$code\":\"var f = Q.crisis_faction;\\nQ[f + '_dissent'] -= 40;\\nQ[f + '_strength'] += 4;\\nQ[f + '_crises'] = (Q[f + '_crises'] || 0) + 1;\\nQ.crisis_cooldown = 3;\\nvar others = ['right', 'center', 'left'].filter(function (x) { return x !== f; });\\nfor (var i = 0; i < others.length; i++) { Q[others[i] + '_dissent'] += 12; }\\nQ.crisis = 0;\"}],\"options\":[{\"id\":\"@tick\",\"title\":\"Continue\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"We agree to reopen talks with the Entente. The Right \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"We agree to consult the unions before each vote. The Center \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"We endorse workers’ control of the factories. The Left \",\"predicate\":2},\" will stay. The other factions protest.\"]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['crisis_id'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['crisis_id'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['crisis_id'] || 0)===3);\"}}]}},\"result\":{\"id\":\"result\",\"type\":\"scene\",\"title\":\"Congress report\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/9/93/A_Tan%C3%A1csk%C3%B6zt%C3%A1rsas%C3%A1g_kiki%C3%A1lt%C3%A1sa_-_1919._m%C3%A1rcius_21%2C_Kossuth_t%C3%A9r.jpg\",\"options\":[{\"id\":\"@root.start_menu\",\"title\":\"Play again.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Congress report\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"final.appeal\":{\"id\":\"final.appeal\",\"newPage\":true,\"options\":[{\"id\":\"@final.terms\",\"title\":\"Send two of our delegates on the train.\"},{\"id\":\"@final.outcome\",\"title\":\"Let the train leave without us.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"A message from the French mission\"},{\"type\":\"paragraph\",\"content\":\"Our men are falling back on Budapest. The French mission can still get a train through to the Romanian lines. They have asked us to send someone with authority to sign an armistice.\"}]},\"bakery.p0\":{\"id\":\"bakery.p0\",\"onArrival\":[{\"$code\":\"Q.workers+=2; Q.center_dissent+=8; if(Q.chapter===2) Q.bread=Math.max(0,Q.bread-1); else Q.order--;\\nwindow.Caucus.settle(Q);\"}],\"options\":[{\"id\":\"@resume_party\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The bread runs out by noon. The union secretaries have to arrange a second delivery.\",\"type\":\"paragraph\"}},\"opposition.act1\":{\"id\":\"opposition.act1\",\"onArrival\":[{\"$code\":\"window.Line.domestic(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"delegates.p0\":{\"id\":\"delegates.p0\",\"onArrival\":[{\"$code\":\"Q.left_strength+=5; Q.workers+=2; Q.right_dissent+=14; Q.order--; Q.track++;\\nwindow.Caucus.settle(Q);\"}],\"options\":[{\"id\":\"@resume_party\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The men elect one of the mechanics. Several district secretaries object to the vote.\",\"type\":\"paragraph\"}},\"roll.p0\":{\"id\":\"roll.p0\",\"onArrival\":[{\"$code\":\"Q.legitimacy+=2; Q.sd_influence+=1; Q.right_dissent+=10; Q.left_strength+=5; Q.workers++;\\nwindow.Caucus.settle(Q);\"}],\"options\":[{\"id\":\"@resume_party\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Hundreds of the women have lived in the same factory housing for four years. The factory delegates get the credit for restoring their votes.\",\"type\":\"paragraph\"}},\"leadership.elect\":{\"id\":\"leadership.elect\",\"onArrival\":[{\"$code\":\"window.Caucus.chair(Q,'elect');\"}],\"options\":[{\"id\":\"@resume_party\",\"title\":\"Continue\"}],\"content\":{\"content\":[{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Right \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The Center \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"The Left \",\"predicate\":2},\" wins the chair of \",{\"type\":\"conditional\",\"content\":\"the MSZDP delegation. \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"the MSZDP. \",\"predicate\":4},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The district secretaries have resumed talks with the liberals. \",\"predicate\":5},{\"type\":\"conditional\",\"content\":\"Union secretaries now hold most seats on the executive. \",\"predicate\":6},{\"type\":\"conditional\",\"content\":\"The factory councils can now bring motions directly to the executive.\",\"predicate\":7}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['chair'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['chair'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['chair'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['chapter'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['chapter'] || 0) != 2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['chair'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['chair'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['chair'] || 0)===3);\"}}]}},\"second_aster.act1\":{\"id\":\"second_aster.act1\",\"onArrival\":[{\"$code\":\"window.Line.domestic(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"walkout.seats\":{\"id\":\"walkout.seats\",\"chooseIf\":{\"$code\":\"return (((Q['chapter'] || 0) != 2) || ((Q['sd_influence'] || 0) > 1));\"},\"unavailableSubtitle\":\"Our delegates have too little influence.\",\"onArrival\":[{\"$code\":\"window.Caucus.reconcile(Q,'seats');\"}],\"options\":[{\"id\":\"@resume_party\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The delegates withdraw their resignations and take their seats.\",\"type\":\"paragraph\"}},\"danube_congress.a0\":{\"id\":\"danube_congress.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"disputed_mandates.ballot\":{\"id\":\"disputed_mandates.ballot\",\"chooseIf\":{\"$code\":\"return Q.grain >= window.Line.imposed(Q).length && Q.votes > 1;\"},\"unavailableSubtitle\":\"Elections need food for the districts and support from the unions.\",\"onArrival\":[{\"$code\":\"window.Line.mandates(Q,'ballot');\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"federal_capital.a0\":{\"id\":\"federal_capital.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"federal_chair.a0\":{\"id\":\"federal_chair.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.elect(Q,0);\"}],\"goTo\":[{\"id\":\"federal_budget\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"federal_budget.a0\":{\"id\":\"federal_budget.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"right_to_leave.a0\":{\"id\":\"right_to_leave.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"danube_route\":{\"id\":\"danube_route\",\"type\":\"scene\",\"title\":\"Dispatches\",\"onArrival\":[{\"$code\":\"window.Line.route(Q);\"}],\"goTo\":[{\"id\":\"border_offices\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===18);\"}},{\"id\":\"morava\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===17);\"}},{\"id\":\"slovak_terms\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===12);\"}},{\"id\":\"czech_terms\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===13);\"}},{\"id\":\"romanian_terms\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===14);\"}},{\"id\":\"austrian_terms\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===15);\"}},{\"id\":\"disputed_mandates\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===16);\"}},{\"id\":\"transylvanian_delegation\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===11);\"}},{\"id\":\"occupation_costs.cluj_vote\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===10);\"}},{\"id\":\"opposition\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===7);\"}},{\"id\":\"railstrike\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===8);\"}},{\"id\":\"second_aster\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===9);\"}},{\"id\":\"result\",\"predicate\":{\"$code\":\"return ((Q['ended'] || 0)===1);\"}},{\"id\":\"leadership\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===1);\"}},{\"id\":\"walkout\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===2);\"}},{\"id\":\"roll\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===4);\"}},{\"id\":\"bakery\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===5);\"}},{\"id\":\"delegates\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===6);\"}},{\"id\":\"szolnok_bridge\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===0) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"mezohegyes\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===1) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"winter_timetable\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===2) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"slovak_council\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===3) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"northern_line\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===4) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"verecke_pass\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===5) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"cluj_press\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===6) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"general_strike\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===7) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"kladno_strike\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===8) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"factory_elections\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===9) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"white_cavalry\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===10) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"transylvanian_question\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===11) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"bucharest_garrison\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===12) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"zilina\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===13) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"brno_conference\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===14) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"medical_supplies\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===15) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"rent_strike\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===16) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"occupation_costs\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===17) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"czech_counterattack\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===18) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"danube_congress\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===19) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"federal_capital\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===20) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"right_to_leave\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===21) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"csepel\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===22) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"western_front\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===23) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"veterans\",\"predicate\":{\"$code\":\"return ((((Q['turn'] || 0)===24) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"federal_chair\",\"predicate\":{\"$code\":\"return (((((Q['turn'] || 0)===25) && ((Q['contestChair'] || 0)===1)) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"federal_budget\",\"predicate\":{\"$code\":\"return (((((Q['turn'] || 0)===25) && ((Q['contestChair'] || 0)===0)) && ((Q['party_case'] || 0)===0)) && ((Q['ended'] || 0)===0));\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"tick\":{\"id\":\"tick\",\"type\":\"scene\",\"title\":\"Opening the meeting\",\"onArrival\":[{\"$code\":\"window.Caucus.review(Q);\"}],\"goTo\":[{\"id\":\"leadership\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===1);\"}},{\"id\":\"walkout\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===2);\"}},{\"id\":\"roll\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===4);\"}},{\"id\":\"bakery\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===5);\"}},{\"id\":\"delegates\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===6);\"}},{\"id\":\"faction_crisis\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===3);\"}},{\"id\":\"e_aster\",\"predicate\":{\"$code\":\"return (((Q['party_case'] || 0)===0) && ((Q['step'] || 0)===1));\"}},{\"id\":\"e_armistice\",\"predicate\":{\"$code\":\"return (((Q['party_case'] || 0)===0) && ((Q['step'] || 0)===2));\"}},{\"id\":\"e_kmp\",\"predicate\":{\"$code\":\"return (((Q['party_case'] || 0)===0) && ((Q['step'] || 0)===3));\"}},{\"id\":\"e_land\",\"predicate\":{\"$code\":\"return (((Q['party_case'] || 0)===0) && ((Q['step'] || 0)===4));\"}},{\"id\":\"e_hunger\",\"predicate\":{\"$code\":\"return (((Q['party_case'] || 0)===0) && ((Q['step'] || 0)===5));\"}},{\"id\":\"e_vix\",\"predicate\":{\"$code\":\"return (((Q['party_case'] || 0)===0) && ((Q['step'] || 0)===6));\"}},{\"id\":\"s_gov\",\"predicate\":{\"$code\":\"return ((((Q['party_case'] || 0)===0) && ((Q['step'] || 0)===7)) && ((Q['path_sd'] || 0)===1));\"}},{\"id\":\"v_decrees\",\"predicate\":{\"$code\":\"return ((((Q['party_case'] || 0)===0) && ((Q['step'] || 0)===7)) && ((Q['path_sd'] || 0)===0));\"}},{\"id\":\"s_strikes\",\"predicate\":{\"$code\":\"return ((((Q['party_case'] || 0)===0) && ((Q['step'] || 0)===8)) && ((Q['path_sd'] || 0)===1));\"}},{\"id\":\"v_front\",\"predicate\":{\"$code\":\"return ((((Q['party_case'] || 0)===0) && ((Q['step'] || 0)===8)) && ((Q['path_sd'] || 0)===0));\"}},{\"id\":\"s_romania\",\"predicate\":{\"$code\":\"return ((((Q['party_case'] || 0)===0) && ((Q['step'] || 0)===9)) && ((Q['path_sd'] || 0)===1));\"}},{\"id\":\"june_congress\",\"predicate\":{\"$code\":\"return ((((Q['party_case'] || 0)===0) && ((Q['step'] || 0)===9)) && ((Q['path_sd'] || 0)===0));\"}},{\"id\":\"s_july\",\"predicate\":{\"$code\":\"return ((((Q['party_case'] || 0)===0) && ((Q['step'] || 0)===10)) && ((Q['path_sd'] || 0)===1));\"}},{\"id\":\"v_july\",\"predicate\":{\"$code\":\"return ((((Q['party_case'] || 0)===0) && ((Q['step'] || 0)===10)) && ((Q['path_sd'] || 0)===0));\"}},{\"id\":\"final\",\"predicate\":{\"$code\":\"return (((Q['party_case'] || 0)===0) && ((Q['step'] || 0) >= 11));\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"csepel.a0\":{\"id\":\"csepel.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"factory_elections.a0\":{\"id\":\"factory_elections.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"medical_supplies.a0\":{\"id\":\"medical_supplies.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"austria.visit\":{\"id\":\"austria.visit\",\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['entente'] = (Q['entente'] || 0) + 1;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) - 4;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 3;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We have sent a delegation to Vienna. The Austrian Social Democrats have given us advice on dealing with the Allies and on keeping the party together.\",\"type\":\"paragraph\"}},\"austria\":{\"id\":\"austria\",\"type\":\"scene\",\"title\":\"Our Austrian Comrades\",\"cardImage\":\"https://upload.wikimedia.org/wikipedia/commons/2/28/Sennecke_-_Otto_Bauer%2C_1919.jpg\",\"newPage\":true,\"isCard\":true,\"tags\":[\"party_affairs\"],\"frequency\":100,\"maxVisits\":1,\"viewIf\":{\"$code\":\"return ((Q['step'] || 0) >= 3);\"},\"options\":[{\"id\":\"@austria.visit\",\"title\":\"Send a delegation to Vienna.\"},{\"id\":\"@easy_discard\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Our Austrian Comrades\"},{\"type\":\"paragraph\",\"content\":\"Like us, the Austrian Social Democrats are facing the collapse of the monarchy and the hardships that followed.\"}],\"countVisitsMax\":1},\"debate.factories\":{\"id\":\"debate.factories\",\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['kmp'] = (Q['kmp'] || 0) - 1;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['center_strength'] = (Q['center_strength'] || 0) + 1;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We have sent our best speakers to debate the Communists in the factories.\",\"type\":\"paragraph\"}},\"occupation_costs.a0\":{\"id\":\"occupation_costs.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"mezohegyes.a0\":{\"id\":\"mezohegyes.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"guard.squads\":{\"id\":\"guard.squads\",\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['army'] = (Q['army'] || 0) + 2;\\nQ['entente'] = (Q['entente'] || 0) - 1;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 4;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 3;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We have organized union members into defense squads and issued them armbands. The Allied missions have noted the weapons.\",\"type\":\"paragraph\"}},\"veterans.a0\":{\"id\":\"veterans.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"winter_timetable.a0\":{\"id\":\"winter_timetable.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"railstrike.act1\":{\"id\":\"railstrike.act1\",\"chooseIf\":{\"$code\":\"return (((Q['landler_advisor'] || 0)===1) && ((Q['left_out'] || 0)===0));\"},\"unavailableSubtitle\":\"Landler is not on the executive.\",\"onArrival\":[{\"$code\":\"window.Line.domestic(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"entente.meet\":{\"id\":\"entente.meet\",\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['entente'] = (Q['entente'] || 0) + 2;\\nQ['workers'] = (Q['workers'] || 0) - 1;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 5;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 3;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We have met with several Allied representatives in Budapest. Some of our members object to the party dealing with the victors.\",\"type\":\"paragraph\"}},\"contingency.prepare\":{\"id\":\"contingency.prepare\",\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['exile_prep'] = 1;\\nQ['workers'] = (Q['workers'] || 0) - 1;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 5;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We have asked a few trusted comrades to move part of the party's funds across the border, and to arrange papers and safe houses in Vienna. We have not put any of it in writing. Some on the left wing call it defeatism.\",\"type\":\"paragraph\"}},\"officers.recruit\":{\"id\":\"officers.recruit\",\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['army'] = (Q['army'] || 0) + 2;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 8;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 3;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The new instructors know their business. Several shop stewards refuse to trust the old imperial officers with the keys to the armory.\",\"type\":\"paragraph\"}},\"rural.laborers\":{\"id\":\"rural.laborers\",\"onArrival\":[{\"$code\":\"Q['ruralBranch'] = 1;\\nQ['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['peasants'] = (Q['peasants'] || 0) + 1;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) - 2;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We have sent organizers to the large estates, and several agricultural laborers' unions have been founded.\",\"type\":\"paragraph\"}},\"press.calm\":{\"id\":\"press.calm\",\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 1;\\nQ['order'] = (Q['order'] || 0) + 1;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 3;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 2;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-1\",\"content\":\"Népszava\"},\" has run a series of editorials urging calm and respect for the law. Several non-socialist papers have reprinted them.\"]}},\"unity.compromise\":{\"id\":\"unity.compromise\",\"onArrival\":[{\"$code\":\"Q.unityMonth = Q.step; Q.right_dissent -= 6; Q.center_dissent -= 6; Q.left_dissent -= 6;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The district secretaries agree on a single list of candidates.\",\"type\":\"paragraph\"}},\"peasant_congress.invite\":{\"id\":\"peasant_congress.invite\",\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['peasants'] = (Q['peasants'] || 0) + 2;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 5;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Peasant delegates have come to Budapest from across the country. Their demands will have a place in the party program.\",\"type\":\"paragraph\"}},\"suffrage.vote\":{\"id\":\"suffrage.vote\",\"onArrival\":[{\"$code\":\"Q['franchise'] = 1;\\nQ['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 2;\\nQ['peasants'] = (Q['peasants'] || 0) + 1;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 3;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We have led the campaign for universal and secret suffrage. Many peasants will be able to vote for the first time.\",\"type\":\"paragraph\"}},\"unions.coop\":{\"id\":\"unions.coop\",\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['order'] = (Q['order'] || 0) + 1;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We have opened food cooperatives in the working-class districts. They sell bread, flour and potatoes at fixed prices.\",\"type\":\"paragraph\"}},\"tu_cadre.prepare\":{\"id\":\"tu_cadre.prepare\",\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['trade_union_gov'] = 1;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) - 5;\\nQ['center_strength'] = (Q['center_strength'] || 0) + 2;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 2;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We have asked union leaders to list the people who could run the railways, the post office and the food stores if the government collapses.\",\"type\":\"paragraph\"}},\"winter.coal\":{\"id\":\"winter.coal\",\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['order'] = (Q['order'] || 0) + 2;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We have found coal in warehouses outside the city, and the unions are distributing it by district.\",\"type\":\"paragraph\"}},\"czech_terms.admit\":{\"id\":\"czech_terms.admit\",\"chooseIf\":{\"$code\":\"return !window.Line.obstacle(Q,'cz');\"},\"unavailableSubtitle\":\"We cannot spare the flour for Brno.\",\"onArrival\":[{\"$code\":\"window.Line.delegate(Q,'cz','admit');\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"austrian_terms.admit\":{\"id\":\"austrian_terms.admit\",\"chooseIf\":{\"$code\":\"return !window.Line.obstacle(Q,'at');\"},\"unavailableSubtitle\":\"Our last factory delegate refuses to risk his seat.\",\"onArrival\":[{\"$code\":\"window.Line.delegate(Q,'at','admit');\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"kladno_strike.a0\":{\"id\":\"kladno_strike.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"rent_strike.a0\":{\"id\":\"rent_strike.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"general_strike.a0\":{\"id\":\"general_strike.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"slovak_terms.admit\":{\"id\":\"slovak_terms.admit\",\"chooseIf\":{\"$code\":\"return !window.Line.obstacle(Q,'sk');\"},\"unavailableSubtitle\":\"We have neither the officers nor the union votes to arrange the transfer.\",\"onArrival\":[{\"$code\":\"window.Line.delegate(Q,'sk','admit');\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"border_offices.mills\":{\"id\":\"border_offices.mills\",\"viewIf\":{\"$code\":\"return ((Q['partium'] || 0)===1);\"},\"onArrival\":[{\"$code\":\"window.Line.borderOffice(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"cluj_land.plots\":{\"id\":\"cluj_land.plots\",\"onArrival\":[{\"$code\":\"Q['local_land'] = 1;\\nQ['grain'] = (Q['grain'] || 0) + 1;\\nQ['bread'] = (Q['bread'] || 0) + 1;\"}],\"goTo\":[{\"id\":\"predeal\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"romanian_terms.admit\":{\"id\":\"romanian_terms.admit\",\"chooseIf\":{\"$code\":\"return !window.Line.obstacle(Q,'ro');\"},\"unavailableSubtitle\":\"We cannot return the seed to the villages.\",\"onArrival\":[{\"$code\":\"window.Line.delegate(Q,'ro','admit');\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"cluj_press.a0\":{\"id\":\"cluj_press.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"romanian_fields.plots\":{\"id\":\"romanian_fields.plots\",\"chooseIf\":{\"$code\":\"return ((Q['grain'] || 0) >= 1);\"},\"unavailableSubtitle\":\"We have no seed to spare.\",\"onArrival\":[{\"$code\":\"window.Line.fields(Q,1);\"}],\"goTo\":[{\"id\":\"iasi\",\"predicate\":{\"$code\":\"return ((Q['ro'] || 0) >= 2);\"}},{\"id\":\"danube_route\",\"predicate\":{\"$code\":\"return ((Q['ro'] || 0) < 2);\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"transylvanian_delegation.admit\":{\"id\":\"transylvanian_delegation.admit\",\"chooseIf\":{\"$code\":\"return !window.Line.obstacle(Q,'tr');\"},\"unavailableSubtitle\":\"We cannot raise the teachers’ back pay.\",\"onArrival\":[{\"$code\":\"window.Line.talks(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"slovak_council.a0\":{\"id\":\"slovak_council.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"e_armistice.demob\":{\"id\":\"e_armistice.demob\",\"chooseIf\":{\"$code\":\"return ((Q['right_strength'] || 0) >= 25);\"},\"unavailableSubtitle\":\"The Right lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['army'] = (Q['army'] || 0) - 1;\\nQ['entente'] = (Q['entente'] || 0) + 2;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 1;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 5;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 2;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The Entente welcomes the news that we are sending the men home. As the Czechs move into Slovakia and the Romanians into Transylvania, delegates on the Left ask who is to defend the frontier.\",\"type\":\"paragraph\"}},\"e_aster.republic\":{\"id\":\"e_aster.republic\",\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 8;\\nQ['right_strength'] = (Q['right_strength'] || 0) - 2;\\nQ['left_strength'] = (Q['left_strength'] || 0) + 2;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":[{\"type\":\"paragraph\",\"content\":\"The unions send delegates to the National Council to support our demand for a republic. Most of the crowd outside agrees with us. Garami thinks we are moving too fast.\"},{\"type\":\"paragraph\",\"content\":\"The republic is proclaimed on November 16.\"}]},\"e_kmp.debate\":{\"id\":\"e_kmp.debate\",\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 1;\\nQ['kmp'] = (Q['kmp'] || 0) + 1;\\nQ['kun_policy'] = 1;\\nQ['center_strength'] = (Q['center_strength'] || 0) + 2;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) - 3;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"At the union meetings our secretaries can generally carry a vote against the Communists. Among the unemployed Kun gets a much better hearing.\",\"type\":\"paragraph\"}},\"transylvanian_question.a0\":{\"id\":\"transylvanian_question.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"cluj_land\",\"predicate\":{\"$code\":\"return (((Q['tr'] || 0)===2) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"predeal\",\"predicate\":{\"$code\":\"return ((((Q['tr'] || 0)===3) && ((Q['ended'] || 0)===0)) && ((Q['d'] || 0) >= 2));\"}},{\"id\":\"danube_route\",\"predicate\":{\"$code\":\"return ((((Q['tr'] || 0) < 2) || ((Q['ended'] || 0)===1)) || ((Q['d'] || 0) < 2));\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"e_land.distribute\":{\"id\":\"e_land.distribute\",\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['peasants'] = (Q['peasants'] || 0) + 3;\\nQ['workers'] = (Q['workers'] || 0) - 1;\\nQ['land'] = 1;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 6;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) + 2;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Peasants who have never been to a party meeting come to our offices to register for a plot. Some of our comrades in the factories doubt that the new landowners will ever vote for socialism.\",\"type\":\"paragraph\"}},\"danube_start\":{\"id\":\"danube_start\",\"type\":\"scene\",\"title\":\"The Council\",\"onArrival\":[{\"$code\":\"if (!Q.danube) window.Line.start(Q);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"e_hunger.fair\":{\"id\":\"e_hunger.fair\",\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 1;\\nQ['kmp'] = (Q['kmp'] || 0) + 1;\\nQ['kun_policy'] = 0;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 4;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 4;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We protest the beating of prisoners and demand a public trial for the Communist leaders. The statement strengthens our reputation as a party that respects the law, but the right-wing press and our own right wing accuse us of defending the people who attacked our newspaper.\",\"type\":\"paragraph\"}},\"v_decrees.supervision\":{\"id\":\"v_decrees.supervision\",\"viewIf\":{\"$code\":\"return ((((Q['land'] || 0) != 0) && ((Q['left_strength'] || 0) < 30)) && ((Q['right_strength'] || 0) < 25));\"},\"onArrival\":[{\"$code\":\"Q['sd_influence'] = (Q['sd_influence'] || 0) + 1;\\nQ['order'] = (Q['order'] || 0) - 1;\"}],\"options\":[{\"id\":\"@local_election\",\"title\":\"Turn to the council elections.\"}],\"content\":{\"content\":\"The shop stewards begin hearing appeals from the mills. Several of the men sent to take charge have never worked there, and disputes over the decrees continue.\",\"type\":\"paragraph\"}},\"e_vix.sd_gov\":{\"id\":\"e_vix.sd_gov\",\"chooseIf\":{\"$code\":\"return ((((((Q['entente'] || 0) >= 2) && ((Q['legitimacy'] || 0) >= 3)) && (((Q['right_strength'] || 0) + (Q['center_strength'] || 0)) >= 55))) && ((Q['right_strength'] || 0) >= 25));\"},\"unavailableSubtitle\":\"We need a strong Right, a working majority with the Center, and enough standing at home and with the Entente.\",\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['path'] = 1;\\nQ['path_sd'] = 1;\\nQ['sd_influence'] = 0;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 15;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 5;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) + 3;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":[{\"type\":\"paragraph\",\"content\":\"The party executive decides in less than a day. We form a government of our own, with Kunfi, Garami, Böhm and Garbai dividing the ministries. The Communist leaders remain in prison.\"},{\"type\":\"paragraph\",\"content\":\"While we wait for an answer from the Entente, the Left presses the new government to release Kun and his comrades.\"}]},\"june_congress.union\":{\"id\":\"june_congress.union\",\"chooseIf\":{\"$code\":\"return ((Q['unionDelegates'] || 0) > 50);\"},\"unavailableSubtitle\":\"The unions lack a majority in congress.\",\"onArrival\":[{\"$code\":\"window.Ballot.chair(Q,1);\"}],\"options\":[{\"id\":\"@v_summer\",\"title\":\"Hear the news from the military academy.\"}],\"content\":{\"content\":\"Garbai takes the chair. The Communists walk out of the sitting on food supplies. We have to send our own men to take over the depots.\",\"type\":\"paragraph\"}},\"v_summer.harsh\":{\"id\":\"v_summer.harsh\",\"chooseIf\":{\"$code\":\"return ((Q['left_strength'] || 0) >= 35);\"},\"unavailableSubtitle\":\"The Left lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['order'] = (Q['order'] || 0) + 1;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) - 1;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) - 1;\\nQ['workers'] = (Q['workers'] || 0) - 1;\\nQ['terror_hard'] = 1;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 8;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) + 4;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The streets are quiet for a few days. Our ministers share the blame for the arrests, and both the Right and the Center protest.\",\"type\":\"paragraph\"}},\"local_election.shops\":{\"id\":\"local_election.shops\",\"onArrival\":[{\"$code\":\"window.Ballot.local(Q,1);\"}],\"goTo\":[{\"id\":\"local_election.returns\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"v_july.resist\":{\"id\":\"v_july.resist\",\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['stance'] = 1;\\nQ['army'] = (Q['army'] || 0) + 1;\\nQ['order'] = (Q['order'] || 0) - 1;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 3;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 4;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We issue a last call for resistance and send the remaining units to the Tisza.\",\"type\":\"paragraph\"}},\"v_front.north\":{\"id\":\"v_front.north\",\"chooseIf\":{\"$code\":\"return ((Q['left_strength'] || 0) >= 25);\"},\"unavailableSubtitle\":\"The Left lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['army'] = (Q['army'] || 0) + 1;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['entente'] = (Q['entente'] || 0) - 2;\\nQ['peasants'] = (Q['peasants'] || 0) - 1;\\nQ['north'] = 1;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 4;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 3;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We continue the offensive. The Red Army's victories are celebrated in the Budapest factories. The Entente says that this is Bolshevik expansionism.\",\"type\":\"paragraph\"}},\"army_bill.disband\":{\"id\":\"army_bill.disband\",\"viewIf\":{\"$code\":\"return ((Q['cabinet'] || 0) != 6);\"},\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,3,1);\"}],\"options\":[{\"id\":\"@tenancy\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Most of the privates take their discharge pay and go home. The officers keep their clubs and their subscription lists.\",\"type\":\"paragraph\"}},\"autumn\":{\"id\":\"autumn\",\"type\":\"scene\",\"title\":\"After the armistice\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/f/f0/Budapest_1919._m%C3%A1jus_1._fortepan_75866.jpg\",\"onArrival\":[{\"$code\":\"Q.front=1; Q.train=0; Q.guard=0; Q.wounded=0; Q.raid=0; Q.relief=0; Q.sortie=0; Q.chapter=2; Q.session=1; Q.remaining=10;\\nQ.bread=5+Math.floor(Q.order/2)+(Q.peasants>=5?1:0);\\nQ.vienna=Q.terror_hard?0:1; Q.slovak=Q.north?2:0; Q.track=0;\\nQ.link=0; Q.partner=0; Q.congress=0; Q.treaty=0; Q.russian=0;\\nQ.sd_influence=Math.max(1,Q.sd_influence);\\nQ.workers=Math.max(1,Q.workers);\\nwindow.Line.start(Q);\"}],\"options\":[{\"id\":\"@danube_start\",\"title\":\"Hear the dispatch from Szolnok.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The Vienna train\"},{\"type\":\"paragraph\",\"content\":\"The first Austrian delegation to reach Budapest since the fighting includes three railwaymen. They have brought soap to exchange for flour and want to arrange regular deliveries.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Austrians ask about the assembly Kun promised us. So far only the councils have met. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Kun has arranged to receive our visitors on behalf of the whole party. It was our union that invited them. \",\"predicate\":1},\"\"]},{\"type\":\"paragraph\",\"content\":\"Before the train leaves, a message comes in from Szolnok. Two companies of the National Army have crossed the river south of the town. Böhm wants the engine back.\"}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['path'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['path'] || 0)===3);\"}}]}},\"assembly_vote.alone\":{\"id\":\"assembly_vote.alone\",\"viewIf\":{\"$code\":\"return ((Q['majority'] || 0)===1);\"},\"onArrival\":[{\"$code\":\"window.Ballot.form(Q,1);\"}],\"goTo\":[{\"id\":\"assembly_vote.ministry\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"campaign_vote.factory\":{\"id\":\"campaign_vote.factory\",\"onArrival\":[{\"$code\":\"window.Ballot.count(Q,1919,1);\"}],\"goTo\":[{\"id\":\"assembly_vote\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"electoral_roll.equal\":{\"id\":\"electoral_roll.equal\",\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,6,1);\"}],\"options\":[{\"id\":\"@second_campaign\",\"title\":\"Continue\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[\"The court orders the clerks to put the lodgers back on the rolls. \",{\"type\":\"conditional\",\"content\":\"Jászi sends a copy of the order to every village in the country. \",\"predicate\":0},\" \",{\"type\":\"conditional\",\"content\":\"For the first time since the ban, the Communists have a place on the ballot.\",\"predicate\":1}]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['cabinet'] || 0) != 6) && ((Q['interiorOurs'] || 0)===0));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['mayPolicy'] || 0)===2);\"}}]}},\"s_july.stand\":{\"id\":\"s_july.stand\",\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['stance'] = 1;\\nQ['army'] = (Q['army'] || 0) + 1;\\nQ['order'] = (Q['order'] || 0) - 1;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 2;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 3;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We send the union guards to the front, and tell them to hold the line.\",\"type\":\"paragraph\"}},\"constitution_vote.limit\":{\"id\":\"constitution_vote.limit\",\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,10,1);\"}],\"options\":[{\"id\":\"@army_bill\",\"title\":\"Read the officers’ petition.\"}],\"content\":{\"content\":\"The amendment passes. Several officers who had counted on the president to ban strikes by decree resign their commissions.\",\"type\":\"paragraph\"}},\"housing_bill.build\":{\"id\":\"housing_bill.build\",\"viewIf\":{\"$code\":\"return ((Q['cabinet'] || 0) != 6);\"},\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,8,1);\"}],\"options\":[{\"id\":\"@oath\",\"title\":\"Continue\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[\"The city breaks ground on the first block in Újpest. For the time being the conductor and his family are staying with his brother. \",{\"type\":\"conditional\",\"content\":\"The labor minister gets the building unions to take on the unemployed. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Szabó secures a market for the village sawmills supplying the site.\",\"predicate\":1}]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['cabinet'] || 0)===7) && ((Q['laborOurs'] || 0)===0));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['cabinet'] || 0)===4) && ((Q['agricultureOurs'] || 0)===0));\"}}]}},\"oath.army\":{\"id\":\"oath.army\",\"chooseIf\":{\"$code\":\"return !Q.augustTreaty || !!Q.reservePermit;\"},\"unavailableSubtitle\":\"We have no reserve units authorized under the armistice.\",\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,9,1);\"}],\"options\":[{\"id\":\"@republic_end\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The orders go out over the army telegraph. The regimental committees have until morning to reply.\",\"type\":\"paragraph\"}},\"short_time.orders\":{\"id\":\"short_time.orders\",\"viewIf\":{\"$code\":\"return ((Q['cabinet'] || 0) != 6);\"},\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,5,1);\"}],\"options\":[{\"id\":\"@electoral_roll\",\"title\":\"Continue\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[\"The men are back on full time. The railway has accepted delivery of the first cars on credit. \",{\"type\":\"conditional\",\"content\":\"The Communist labor minister gets the pickets to go back to work.\",\"predicate\":0}]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['cabinet'] || 0)===7) && ((Q['laborOurs'] || 0)===0));\"}}]}},\"second_campaign.factory\":{\"id\":\"second_campaign.factory\",\"onArrival\":[{\"$code\":\"window.Ballot.count(Q,1922,1);\"}],\"goTo\":[{\"id\":\"assembly_vote\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"s_romania.negotiate\":{\"id\":\"s_romania.negotiate\",\"onArrival\":[{\"$code\":\"Q.sentDelegation = 1;\\nQ.right_strength += 5;\\nif (Q.entente >= 6) {\\n    Q.entente += 2;\\n    Q.alliedSponsor = 1;\\n    Q.order += 1;\\n    Q.talks_text = 1;\\n} else {\\n    Q.entente -= 1;\\n    Q.legitimacy -= 1;\\n    Q.talks_text = 0;\\n}\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The French agree to put our case to Bucharest. They ask how soon we can take over the railway stations if the Romanians withdraw. We still have no date for the withdrawal. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"We spend a week in Paris. None of the officials who receive us can order a withdrawal.\",\"predicate\":1}]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['talks_text'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['talks_text'] || 0)===0);\"}}]}},\"s_gov.accept\":{\"id\":\"s_gov.accept\",\"chooseIf\":{\"$code\":\"return ((Q['right_strength'] || 0) >= 30);\"},\"unavailableSubtitle\":\"The Right lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['entente'] = (Q['entente'] || 0) + 3;\\nQ['army'] = (Q['army'] || 0) - 1;\\nQ['workers'] = (Q['workers'] || 0) - 1;\\nQ['kmp'] = (Q['kmp'] || 0) + 1;\\nQ['smuts'] = 1;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 8;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 3;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We accept the proposal. Food shipments begin to arrive and the blockade is eased. Nationalist newspapers call us traitors, and so do the Communists in prison. The left wing of the party calls the agreement a surrender.\",\"type\":\"paragraph\"}},\"tenancy.deeds\":{\"id\":\"tenancy.deeds\",\"viewIf\":{\"$code\":\"return (((Q['land'] || 0)===0) && ((Q['cabinet'] || 0) != 6));\"},\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,4,1);\"}],\"options\":[{\"id\":\"@short_time\",\"title\":\"Continue\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[\"By harvest time the county offices have issued the first deeds. \",{\"type\":\"conditional\",\"content\":\"Szabó has persuaded the county banks to accept the bonds at face value. \",\"predicate\":0},\" The unions lose some of their best organizers to the new small farms.\"]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['cabinet'] || 0)===4) && ((Q['agricultureOurs'] || 0)===0));\"}}]}},\"carpathian_railway.a0\":{\"id\":\"carpathian_railway.a0\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['track'] = (Q['track'] || 0) + 2;\\nQ['slovak'] = (Q['slovak'] || 0) + 1;\\nQ['bread'] = (Q['bread'] || 0) - 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The engineers reopen the line.\",\"type\":\"paragraph\"}},\"s_strikes.assembly\":{\"id\":\"s_strikes.assembly\",\"onArrival\":[{\"$code\":\"Q['mayPolicy'] = 1;\\nQ['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 2;\\nQ['kmp'] = (Q['kmp'] || 0) + 1;\\nQ['peasants'] = (Q['peasants'] || 0) + 1;\\nQ['order'] = (Q['order'] || 0) - 1;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 3;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 3;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We call elections for the fall. In the countryside, this is the first campaign in which most peasants are able to vote. The Communists call the election a bourgeois fraud, and tell the workers to boycott it.\",\"type\":\"paragraph\"}},\"armored_train.a0\":{\"id\":\"armored_train.a0\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['train'] = 2;\\nQ['front'] = (Q['front'] || 0) - 1;\\nQ['bread'] = (Q['bread'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The Whites abandon two stations at the first sight of the engine. In a siding we find a trainload of flour addressed to the French mission.\",\"type\":\"paragraph\"}},\"danube_rescue.a0\":{\"id\":\"danube_rescue.a0\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return (((Q['army'] || 0) >= 4) && ((Q['vienna'] || 0) >= 2));\"},\"unavailableSubtitle\":\"We need more troops and help from Vienna.\",\"onArrival\":[{\"$code\":\"Q['army'] = (Q['army'] || 0) - 1;\\nQ['vienna'] = (Q['vienna'] || 0) + 2;\\nQ['congress'] = 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The patrol rescues the crew under fire. The dockers elect the Hungarian skipper to their strike committee.\",\"type\":\"paragraph\"}},\"cegled_mutiny.a0\":{\"id\":\"cegled_mutiny.a0\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((Q['bread'] || 0) >= 2);\"},\"unavailableSubtitle\":\"We have too little food in reserve.\",\"onArrival\":[{\"$code\":\"Q['bread'] = (Q['bread'] || 0) - 2;\\nQ['army'] = (Q['army'] || 0) + 2;\\nQ['front'] = (Q['front'] || 0) - 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The officer is released. The men insist on carrying their flour home before entraining.\",\"type\":\"paragraph\"}},\"defend_szolnok.a0\":{\"id\":\"defend_szolnok.a0\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['guard'] = 1;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['front'] = (Q['front'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The men get the engines away under fire. By morning we hold the station and the Whites hold the bridge. The railwaymen elect a committee to command their new battalion.\",\"type\":\"paragraph\"}},\"miners.a0\":{\"id\":\"miners.a0\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['bread'] = (Q['bread'] || 0) - 1;\\nQ['vienna'] = (Q['vienna'] || 0) + 2;\\nQ['workers'] = (Q['workers'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The Austrian miners join the stoppage. The owners withdraw their guards.\",\"type\":\"paragraph\"}},\"evacuation.a0\":{\"id\":\"evacuation.a0\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['army'] = (Q['army'] || 0) - 1;\\nQ['slovak'] = (Q['slovak'] || 0) + 2;\\nQ['workers'] = (Q['workers'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"There is a brief exchange of fire. Two hundred families reach the reception camp that evening.\",\"type\":\"paragraph\"}},\"final_orders\":{\"id\":\"final_orders\",\"type\":\"scene\",\"title\":\"Final orders\",\"goTo\":[{\"id\":\"siege\",\"predicate\":{\"$code\":\"return ((Q['front'] || 0) >= 2);\"}},{\"id\":\"offensive\",\"predicate\":{\"$code\":\"return ((Q['front'] || 0) < 2);\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"galician_front\":{\"id\":\"galician_front\",\"type\":\"scene\",\"title\":\"August reports\",\"goTo\":[{\"id\":\"border\",\"predicate\":{\"$code\":\"return ((Q['link'] || 0)===1);\"}},{\"id\":\"evacuation\",\"predicate\":{\"$code\":\"return ((Q['link'] || 0)===0);\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"northern_garrisons\":{\"id\":\"northern_garrisons\",\"type\":\"scene\",\"title\":\"Northern reports\",\"goTo\":[{\"id\":\"kosice\",\"predicate\":{\"$code\":\"return ((Q['partner'] || 0)===1);\"}},{\"id\":\"miners\",\"predicate\":{\"$code\":\"return ((Q['partner'] || 0)===0);\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"officers_plot.a0\":{\"id\":\"officers_plot.a0\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((Q['guard'] || 0)===1);\"},\"unavailableSubtitle\":\"We have no factory guards in reserve.\",\"onArrival\":[{\"$code\":\"Q['guard'] = 2;\\nQ['front'] = 0;\\nQ['workers'] = (Q['workers'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The metalworkers secure the exchange and detain the colonel.\",\"type\":\"paragraph\"}},\"pass.a0\":{\"id\":\"pass.a0\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((Q['train'] || 0)===1);\"},\"unavailableSubtitle\":\"We needed the armored train in the north.\",\"onArrival\":[{\"$code\":\"Q['train'] = 3;\\nQ['link'] = 1;\\nQ['army'] = (Q['army'] || 0) - 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Read the next dispatch.\"}],\"content\":{\"content\":\"The train comes to a halt with its front wheels off the rails. The Poles withdraw during the fighting around the cutting. A Ukrainian patrol helps the crew carry the wounded down.\",\"type\":\"paragraph\"}},\"spring_offensive.a0\":{\"id\":\"spring_offensive.a0\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((Q['train'] || 0)===2);\"},\"unavailableSubtitle\":\"The train must be on the southern line.\",\"onArrival\":[{\"$code\":\"Q['front'] = 0;\\nQ['train'] = 3;\\nQ['army'] = (Q['army'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The attack breaks up. A direct hit on the boiler puts the train out of action. The crew return on foot.\",\"type\":\"paragraph\"}},\"kosice.a0\":{\"id\":\"kosice.a0\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((Q['guard'] || 0)===1);\"},\"unavailableSubtitle\":\"We have no factory guards in reserve.\",\"onArrival\":[{\"$code\":\"Q['guard'] = 2;\\nQ['vienna'] = (Q['vienna'] || 0) + 2;\\nQ['relief'] = 2;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The battalion gets the delegates out on a mail train. News of the rescue brings a sympathetic stoppage on the Austrian railways.\",\"type\":\"paragraph\"}},\"offensive.a0\":{\"id\":\"offensive.a0\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['front'] = 0;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['relief'] = 4;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The soldiers surrender. Their officers depart for the frontier.\",\"type\":\"paragraph\"}},\"siege.a0\":{\"id\":\"siege.a0\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((Q['army'] || 0) >= 5);\"},\"unavailableSubtitle\":\"We have too few troops for an attack.\",\"onArrival\":[{\"$code\":\"Q['army'] = (Q['army'] || 0) - 3;\\nQ['front'] = 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"By morning our men have pushed the National Army back to the city boundary. The Council meets at the damaged station.\",\"type\":\"paragraph\"}},\"brno_conference.a0\":{\"id\":\"brno_conference.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"border.a0\":{\"id\":\"border.a0\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((Q['army'] || 0) >= 3);\"},\"unavailableSubtitle\":\"We have too few troops to spare.\",\"onArrival\":[{\"$code\":\"Q['army'] = (Q['army'] || 0) - 1;\\nQ['slovak'] = (Q['slovak'] || 0) + 2;\\nQ['relief'] = 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The sawmill resumes work and supplies sleepers for our railway.\",\"type\":\"paragraph\"}},\"morava.hold\":{\"id\":\"morava.hold\",\"chooseIf\":{\"$code\":\"return ((Q['r'] || 0) >= 1);\"},\"unavailableSubtitle\":\"We have no battalion to spare for the bridge.\",\"onArrival\":[{\"$code\":\"window.Line.crossing(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"verecke_pass.a0\":{\"id\":\"verecke_pass.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"czech_counterattack.a0\":{\"id\":\"czech_counterattack.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"zilina.a0\":{\"id\":\"zilina.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"northern_line.a0\":{\"id\":\"northern_line.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"szolnok_bridge.a0\":{\"id\":\"szolnok_bridge.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"predeal.storm\":{\"id\":\"predeal.storm\",\"chooseIf\":{\"$code\":\"return (((Q['r'] || 0) >= 3) && ((Q['grain'] || 0) >= 1));\"},\"unavailableSubtitle\":\"We need three battalions and enough food for the march.\",\"onArrival\":[{\"$code\":\"window.Line.passOrder(Q,'storm');\"}],\"options\":[{\"id\":\"@danube_route\",\"title\":\"Continue\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Our men reach the guns at dawn. The gunners surrender, leaving us several wagons of provisions. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The second battery opens fire as our men climb the slope. All three battalions take heavy losses and fall back. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"The Romanians reach Cluj before we can form a second line.\",\"predicate\":2}]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['passHeld'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['passHeld'] || 0)===0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['lostCluj'] || 0)===1);\"}}]}},\"iasi.army\":{\"id\":\"iasi.army\",\"chooseIf\":{\"$code\":\"return !window.Line.counter(Q)[0].why;\"},\"unavailableSubtitle\":\"We cannot supply the guns in time.\",\"onArrival\":[{\"$code\":\"window.Line.resolveCounter(Q,'army');\"}],\"options\":[{\"id\":\"@danube_route\",\"title\":\"Continue\"}],\"content\":[{\"type\":\"paragraph\",\"content\":\"Our men get the guns into position just as the first train arrives. The royal troops scatter under fire and retreat toward Iași.\"},{\"type\":\"paragraph\",\"content\":\"With the junction in our hands, we cut off supplies to the Whites at Szeged. The garrison surrenders.\"}]},\"bucharest_garrison.a0\":{\"id\":\"bucharest_garrison.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"romanian_fields\",\"predicate\":{\"$code\":\"return (((Q['ro'] || 0) >= 2) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"danube_route\",\"predicate\":{\"$code\":\"return (((Q['ro'] || 0) < 2) || ((Q['ended'] || 0)===1));\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"western_front.a0\":{\"id\":\"western_front.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"white_cavalry.a0\":{\"id\":\"white_cavalry.a0\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[0].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,0);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"sessions\":{\"id\":\"sessions\",\"type\":\"scene\",\"title\":\"Council sessions\",\"onArrival\":[{\"$code\":\"Q.actions_left=0; Q.remaining=11-Q.session;\\nwindow.Caucus.review(Q);\"}],\"goTo\":[{\"id\":\"leadership\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===1);\"}},{\"id\":\"walkout\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===2);\"}},{\"id\":\"roll\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===4);\"}},{\"id\":\"bakery\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===5);\"}},{\"id\":\"delegates\",\"predicate\":{\"$code\":\"return ((Q['party_case'] || 0)===6);\"}},{\"id\":\"conclusion\",\"predicate\":{\"$code\":\"return (((Q['party_case'] || 0)===0) && ((Q['session'] || 0) >= 11));\"}},{\"id\":\"austrian_coal\",\"predicate\":{\"$code\":\"return (((Q['party_case'] || 0)===0) && ((Q['session'] || 0)===1));\"}},{\"id\":\"winter_quarters\",\"predicate\":{\"$code\":\"return (((Q['party_case'] || 0)===0) && ((Q['session'] || 0)===2));\"}},{\"id\":\"ruthenian_railways\",\"predicate\":{\"$code\":\"return (((Q['party_case'] || 0)===0) && ((Q['session'] || 0)===3));\"}},{\"id\":\"second_congress\",\"predicate\":{\"$code\":\"return (((Q['party_case'] || 0)===0) && ((Q['session'] || 0)===4));\"}},{\"id\":\"galicia\",\"predicate\":{\"$code\":\"return (((Q['party_case'] || 0)===0) && ((Q['session'] || 0)===5));\"}},{\"id\":\"peace_talks\",\"predicate\":{\"$code\":\"return (((Q['party_case'] || 0)===0) && ((Q['session'] || 0)===6));\"}},{\"id\":\"kosice_congress\",\"predicate\":{\"$code\":\"return (((Q['party_case'] || 0)===0) && ((Q['session'] || 0)===7));\"}},{\"id\":\"may_day\",\"predicate\":{\"$code\":\"return (((Q['party_case'] || 0)===0) && ((Q['session'] || 0)===8));\"}},{\"id\":\"party_rolls\",\"predicate\":{\"$code\":\"return (((Q['party_case'] || 0)===0) && ((Q['session'] || 0)===9));\"}},{\"id\":\"october_congress\",\"predicate\":{\"$code\":\"return (((Q['party_case'] || 0)===0) && ((Q['session'] || 0)===10));\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"status_late\":{\"id\":\"status_late\",\"type\":\"scene\",\"title\":\"Council report\",\"newPage\":true,\"isSpecial\":true,\"content\":{\"content\":[{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":{\"type\":\"insert\",\"insert\":0}},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"Southern front\"},\" · \",{\"type\":\"insert\",\"insert\":1},\"/4\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Szeged secured \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"Fighting on the Tisza \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"Szolnok contested \",\"predicate\":4},{\"type\":\"conditional\",\"content\":[\"\",{\"type\":\"emphasis-2\",\"content\":\"Budapest under siege. A retreat costs us the capital.\"},\" \"],\"predicate\":5},{\"type\":\"conditional\",\"content\":\"Capital lost \",\"predicate\":6},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Armored train in the north \",\"predicate\":7},{\"type\":\"conditional\",\"content\":\"Armored train in the south \",\"predicate\":8},{\"type\":\"conditional\",\"content\":\"Train out of service \",\"predicate\":9},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Factory guards in reserve \",\"predicate\":10},{\"type\":\"conditional\",\"content\":\"Guards committed \",\"predicate\":11},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The sawmill is in our hands. \",\"predicate\":12},{\"type\":\"conditional\",\"content\":\"Slovak relief pledged \",\"predicate\":13},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"Budapest\"},\"\"]},{\"type\":\"paragraph\",\"content\":[\"Food reserves: \",{\"type\":\"insert\",\"insert\":14},\"\"]},{\"type\":\"paragraph\",\"content\":[\"Union support: \",{\"type\":\"insert\",\"insert\":15},\"/10\"]},{\"type\":\"paragraph\",\"content\":[\"Red Army: \",{\"type\":\"insert\",\"insert\":16},\"/10\"]},{\"type\":\"paragraph\",\"content\":[\"MSZDP influence: \",{\"type\":\"insert\",\"insert\":17},\"/10\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"Abroad\"},\"\"]},{\"type\":\"paragraph\",\"content\":[\"Vienna: \",{\"type\":\"insert\",\"insert\":18},\"/6\"]},{\"type\":\"paragraph\",\"content\":[\"Slovakia: \",{\"type\":\"insert\",\"insert\":19},\"/6\"]},{\"type\":\"paragraph\",\"content\":[\"Carpathian railway: \",{\"type\":\"insert\",\"insert\":20},\"/4\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":[\"\",{\"type\":\"emphasis-2\",\"content\":\"Common frontier with Soviet Ukraine\"},\" \"],\"predicate\":21},{\"type\":\"conditional\",\"content\":\"No common frontier \",\"predicate\":22},\"\"]},{\"type\":\"paragraph\",\"content\":\"Deadline: December 1923\"}],\"stateDependencies\":[{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['session'] || 0);\"},\"qdisplay\":\"session\"},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['display_front'] || 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['front'] || 0) <= 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['front'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['front'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['front'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['front'] || 0) >= 4);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['train'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['train'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['train'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['guard'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['guard'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['link'] || 0)===1) && ((Q['relief'] || 0)===1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['partner'] || 0)===2);\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['bread'] || 0);\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['display_workers'] || 0);\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['display_army'] || 0);\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['display_sd_influence'] || 0);\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['display_vienna'] || 0);\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['display_slovak'] || 0);\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['display_track'] || 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['link'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['link'] || 0)===0);\"}}]}},\"austrian_coal.vote0\":{\"id\":\"austrian_coal.vote0\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['vienna'] = (Q['vienna'] || 0) + 2;\\nQ['bread'] = (Q['bread'] || 0) - 2;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The first wagons go straight to the municipal bakeries in Vienna. Our own bakers have sent their bill to the Council.\",\"type\":\"paragraph\"}},\"committee\":{\"id\":\"committee\",\"type\":\"scene\",\"title\":\"Dispatches\",\"goTo\":[{\"id\":\"defend_szolnok\",\"predicate\":{\"$code\":\"return ((Q['session'] || 0)===1);\"}},{\"id\":\"armored_train\",\"predicate\":{\"$code\":\"return ((Q['session'] || 0)===2);\"}},{\"id\":\"spring_offensive\",\"predicate\":{\"$code\":\"return ((Q['session'] || 0)===3);\"}},{\"id\":\"carpathian_railway\",\"predicate\":{\"$code\":\"return ((Q['session'] || 0)===4);\"}},{\"id\":\"galician_front\",\"predicate\":{\"$code\":\"return ((Q['session'] || 0)===5);\"}},{\"id\":\"cegled_mutiny\",\"predicate\":{\"$code\":\"return ((Q['session'] || 0)===6);\"}},{\"id\":\"northern_garrisons\",\"predicate\":{\"$code\":\"return ((Q['session'] || 0)===7);\"}},{\"id\":\"danube_rescue\",\"predicate\":{\"$code\":\"return ((Q['session'] || 0)===8);\"}},{\"id\":\"officers_plot\",\"predicate\":{\"$code\":\"return ((Q['session'] || 0)===9);\"}},{\"id\":\"final_orders\",\"predicate\":{\"$code\":\"return ((Q['session'] || 0)===10);\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"interval.shortage\":{\"id\":\"interval.shortage\",\"newPage\":true,\"options\":[{\"id\":\"@sessions\",\"title\":\"Continue\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"Short rations\"},{\"type\":\"paragraph\",\"content\":[\"The bakers have reduced bread rations this week. We have lost \",{\"type\":\"insert\",\"insert\":0},\" union support.\"]}],\"stateDependencies\":[{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['shortfall'] || 0);\"}}]}},\"galicia.vote0\":{\"id\":\"galicia.vote0\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return (((((((Q['track'] || 0) >= 3) && ((Q['slovak'] || 0) >= 2)) && ((Q['army'] || 0) >= 5)) && ((Q['bread'] || 0) >= 2))) && ((Q['left_strength'] || 0) >= 25));\"},\"unavailableSubtitle\":\"The Left lacks the support to carry this motion. Requires 3 railway, 2 Slovak support, 5 army and 2 food.\",\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['sortie'] = 1;\\nQ['bread'] = (Q['bread'] || 0) - 1;\"}],\"options\":[{\"id\":\"@pass\",\"title\":\"Get Böhm on the telephone.\"}],\"content\":{\"content\":\"The Ruthenian councils have agreed to let us through. At dawn the leading company comes under fire just short of the summit.\",\"type\":\"paragraph\"}},\"kosice_congress.vote0\":{\"id\":\"kosice_congress.vote0\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((((((Q['slovak'] || 0) >= 4) && ((Q['workers'] || 0) >= 5)) && ((Q['bread'] || 0) >= 3))) && ((Q['left_strength'] || 0) >= 30));\"},\"unavailableSubtitle\":\"The Left lacks the support to carry this motion. Requires 4 Slovak support, 5 union support and 3 food.\",\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['partner'] = 1;\\nQ['bread'] = (Q['bread'] || 0) - 2;\\n if (((Q['slovak'] || 0) < 6) ) { Q['slovak'] = 6; }\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The congress votes to take over the district administration. The first act of the new government is to ask us to withdraw our military advisors. We comply.\",\"type\":\"paragraph\"}},\"may_day.vote0\":{\"id\":\"may_day.vote0\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return (((((Q['vienna'] || 0) >= 3) && ((Q['bread'] || 0) >= 3))) && ((Q['left_strength'] || 0) >= 25));\"},\"unavailableSubtitle\":\"The Left lacks the support to carry this motion. Requires 3 Vienna contacts and 3 food.\",\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['vienna'] = (Q['vienna'] || 0) + 2;\\nQ['bread'] = (Q['bread'] || 0) - 2;\\nQ['congress'] = 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The flour reaches Vienna, accompanied by the party speaker.\",\"type\":\"paragraph\"}},\"october_congress.vote0\":{\"id\":\"october_congress.vote0\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((((((Q['congress'] || 0)===1) && ((Q['vienna'] || 0) >= 5)) && ((Q['bread'] || 0) >= 3))) && ((Q['left_strength'] || 0) >= 30));\"},\"unavailableSubtitle\":\"The Left lacks the support to carry this motion. The strike committee needed our barges in May. Requires 5 Vienna contacts and 3 food.\",\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['congress'] = 2;\\nQ['bread'] = (Q['bread'] || 0) - 2;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The municipal employees vote in favor of the takeover.\",\"type\":\"paragraph\"}},\"party_rolls.vote0\":{\"id\":\"party_rolls.vote0\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((((Q['workers'] || 0) >= 5)) && ((Q['center_strength'] || 0) >= 25));\"},\"unavailableSubtitle\":\"The Center lacks the support to carry this motion. We need the support of at least 5 in the unions.\",\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) + 2;\\nQ['workers'] = (Q['workers'] || 0) - 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The delegates refuse to take their seats until the metalworkers are admitted. After a long adjournment the committee reinstates them.\",\"type\":\"paragraph\"}},\"committee_check\":{\"id\":\"committee_check\",\"type\":\"scene\",\"title\":\"The balance of forces\",\"onArrival\":[{\"$code\":\"window.Caucus.settle(Q);\"}],\"goTo\":[{\"id\":\"conclusion\",\"predicate\":{\"$code\":\"return (((Q['workers'] || 0) <= 0) || ((Q['sd_influence'] || 0) <= 0));\"}},{\"id\":\"committee\",\"predicate\":{\"$code\":\"return (((Q['workers'] || 0) > 0) && ((Q['sd_influence'] || 0) > 0));\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"peace_talks.vote0\":{\"id\":\"peace_talks.vote0\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return (((Q['link'] || 0)===1) && ((Q['bread'] || 0) >= 3));\"},\"unavailableSubtitle\":\"We need an open border with Soviet Ukraine and food for the journey.\",\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['bread'] = (Q['bread'] || 0) - 2;\\nQ['treaty'] = 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The revised frontier follows the watershed for most of its length. The little strip of Soviet territory adjoining ours has survived the negotiations.\",\"type\":\"paragraph\"}},\"ruthenian_railways.vote0\":{\"id\":\"ruthenian_railways.vote0\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['track'] = (Q['track'] || 0) + 2;\\nQ['slovak'] = (Q['slovak'] || 0) + 1;\\nQ['bread'] = (Q['bread'] || 0) - 2;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The committees issue a timetable in three languages, including eastbound freight.\",\"type\":\"paragraph\"}},\"second_congress.vote0\":{\"id\":\"second_congress.vote0\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((Q['left_strength'] || 0) >= 35);\"},\"unavailableSubtitle\":\"The Left lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['russian'] = 1;\\nQ['army'] = (Q['army'] || 0) + 2;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) - 2;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Kun cables home that the Hungarian party is unanimously in favor, despite our objections.\",\"type\":\"paragraph\"}},\"winter_quarters.vote0\":{\"id\":\"winter_quarters.vote0\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['track'] = (Q['track'] || 0) + 2;\\nQ['bread'] = (Q['bread'] || 0) - 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"By February the men have repaired enough rolling stock to run a daily goods train to the northeast.\",\"type\":\"paragraph\"}},\"root.credits\":{\"id\":\"root.credits\",\"newPage\":true,\"options\":[{\"id\":\"@root.picture_credits\",\"title\":\"Picture & Music Credits\"},{\"id\":\"@root.game_credits\",\"title\":\"Game credits\"},{\"id\":\"@root.start_menu\",\"title\":\"Back\"}],\"content\":{\"type\":\"heading\",\"content\":\"Credits\"}},\"bohm.defense_plan\":{\"id\":\"bohm.defense_plan\",\"title\":\"Plan the defense of Budapest\",\"subtitle\":\"Böhm fears an attack from the east.\",\"chooseIf\":{\"$code\":\"return ((Q['advisor_timer'] || 0) <= 0);\"},\"unavailableSubtitle\":\"Böhm fears an attack from the east.\",\"onArrival\":[{\"$code\":\"Q['advisor_timer'] = 2;\\nQ['army'] = (Q['army'] || 0) + 1;\\nQ['order'] = (Q['order'] || 0) + 1;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) - 6;\\nQ['center_strength'] = (Q['center_strength'] || 0) + 1;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Böhm has drawn up a plan for the defense of Budapest. We still need men to carry it out.\",\"type\":\"paragraph\"}},\"garami.legal_framework\":{\"id\":\"garami.legal_framework\",\"title\":\"Draft a reform bill\",\"subtitle\":\"Garami wants Parliament to pass our reforms.\",\"chooseIf\":{\"$code\":\"return ((Q['advisor_timer'] || 0) <= 0);\"},\"unavailableSubtitle\":\"Garami wants Parliament to pass our reforms.\",\"onArrival\":[{\"$code\":\"Q['advisor_timer'] = 2;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 2;\\nQ['right_strength'] = (Q['right_strength'] || 0) + 2;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 8;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 8;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Garami has a bill ready for Parliament. The Left wants to know how long we’ll have to wait for a vote.\",\"type\":\"paragraph\"}},\"landler.rail\":{\"id\":\"landler.rail\",\"title\":\"Recruit at the railway depots\",\"subtitle\":\"The railwaymen can put us in touch with the smaller towns.\",\"chooseIf\":{\"$code\":\"return ((Q['advisor_timer'] || 0) <= 0);\"},\"unavailableSubtitle\":\"The railwaymen can put us in touch with the smaller towns.\",\"onArrival\":[{\"$code\":\"Q['advisor_timer'] = 2;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['peasants'] = (Q['peasants'] || 0) + 1;\\nQ['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 5;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The night crews take bundles of membership forms down the line. At Hatvan the porters have already elected a branch secretary.\",\"type\":\"paragraph\"}},\"peidl.print\":{\"id\":\"peidl.print\",\"title\":\"Print a paper for the countryside\",\"subtitle\":\"The district branches want a paper of their own.\",\"chooseIf\":{\"$code\":\"return ((Q['advisor_timer'] || 0) <= 0);\"},\"unavailableSubtitle\":\"The district branches want a paper of their own.\",\"onArrival\":[{\"$code\":\"Q['advisor_timer'] = 2;\\nQ['peasants'] = (Q['peasants'] || 0) + 2;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 1;\\nQ['right_strength'] = (Q['right_strength'] || 0) + 2;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 5;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Peidl finds a press in Szeged. The first issue carries the going rates for farm labor in six counties. Several estate managers have tried to buy up the whole edition.\",\"type\":\"paragraph\"}},\"kunfi.worker_schools\":{\"id\":\"kunfi.worker_schools\",\"title\":\"Open evening classes\",\"subtitle\":\"Kunfi believes in education for workers.\",\"chooseIf\":{\"$code\":\"return ((Q['advisor_timer'] || 0) <= 0);\"},\"unavailableSubtitle\":\"Kunfi believes in education for workers.\",\"onArrival\":[{\"$code\":\"Q['advisor_timer'] = 2;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 1;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['left_strength'] = (Q['left_strength'] || 0) + 2;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 8;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Workers can now study reading, bookkeeping and economics at our party halls after work.\",\"type\":\"paragraph\"}},\"conclusion.strike\":{\"id\":\"conclusion.strike\",\"newPage\":true,\"options\":[{\"id\":\"@final.credits_end\",\"title\":\"End the game\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The general strike\"},{\"type\":\"paragraph\",\"content\":\"The strike began in the municipal bakeries and has spread throughout the city. The unions have recalled their representatives on the Council, ourselves among them.\"}]},\"weltner.coordinate_coops\":{\"id\":\"weltner.coordinate_coops\",\"title\":\"Share food among the union shops\",\"subtitle\":\"The paper reaches most districts.\",\"chooseIf\":{\"$code\":\"return ((Q['advisor_timer'] || 0) <= 0);\"},\"unavailableSubtitle\":\"The paper reaches most districts.\",\"onArrival\":[{\"$code\":\"Q['advisor_timer'] = 2;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['order'] = (Q['order'] || 0) + 1;\\nQ['center_strength'] = (Q['center_strength'] || 0) + 2;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) - 8;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"type\":\"paragraph\",\"content\":[\"The vans that deliver \",{\"type\":\"emphasis-1\",\"content\":\"Népszava\"},\" now carry food to the union shops as well.\"]}},\"roster.remove_garami\":{\"id\":\"roster.remove_garami\",\"title\":\"Ernő Garami (right)\",\"subtitle\":\"The Entente and Parliament\",\"viewIf\":{\"$code\":\"return (((Q['garami_advisor'] || 0)===1) && ((Q['candidates'] || 0) > 0));\"},\"onArrival\":[{\"$code\":\"Q.replacing = 'garami';\"}],\"goTo\":[{\"id\":\"roster.pick\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"faction_crisis.compromise\":{\"id\":\"faction_crisis.compromise\",\"onArrival\":[{\"$code\":\"var f = Q.crisis_faction;\\nQ[f + '_dissent'] -= 25;\\nQ[f + '_crises'] = (Q[f + '_crises'] || 0) + 1;\\nQ.crisis_cooldown = 3;\\nQ.crisis = 0;\"}],\"options\":[{\"id\":\"@tick\",\"title\":\"Continue\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[\"After weeks of talks, the \",{\"type\":\"conditional\",\"content\":\"Right \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Center \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"Left \",\"predicate\":2},\" agrees to stay.\"]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['crisis_id'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['crisis_id'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['crisis_id'] || 0)===3);\"}}]}},\"final.terms\":{\"id\":\"final.terms\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['lastAppeal'] = 0;\\nQ['offerTerms'] = 1;\\nQ['ending'] = 0;\"}],\"options\":[{\"id\":\"@final.sign\",\"title\":\"Sign the armistice and send a copy to our branches in Transylvania.\"},{\"id\":\"@final.refuse_terms\",\"title\":\"Refuse to sign away Transylvania.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The terms from Bucharest\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"In April we turned Smuts down. This morning the French mission sent a car for Garami. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Garami has brought us the Romanian reply. \",\"predicate\":1},\" \",{\"type\":\"conditional\",\"content\":\"Our delegates in Paris are still pressing for a withdrawal without conditions. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"Our factory guards have held the line overnight. \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"We have too few men to hold the road to Budapest. \",\"predicate\":4},{\"type\":\"conditional\",\"content\":\"Our delegates have spent the night trying to get better terms. \",\"predicate\":5},\"\"]},{\"type\":\"paragraph\",\"content\":\"Bucharest offers to halt the advance outside Budapest. If we sign, the Allies will recognize our government and we can hold elections in October.\"},{\"type\":\"paragraph\",\"content\":\"In return we must give up our claim to Transylvania. We must also send the reservists home. Until the end of 1923 an Allied commission will inspect our depots and decide whether we may call the men back.\"},{\"type\":\"paragraph\",\"content\":\"Our comrades in Cluj have wired us twice today. They want to know if their district will be voting in October.\"}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['smuts'] || 0)===0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['smuts'] || 0) != 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['withoutTreaty'] || 0)===1) && ((Q['rally'] || 0)===0));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['withoutTreaty'] || 0)===1) && ((Q['rally'] || 0)===1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['withoutTreaty'] || 0) != 1) && ((Q['army'] || 0) < 3));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['withoutTreaty'] || 0) != 1) && ((Q['army'] || 0) >= 3));\"}}]}},\"bakery.p1\":{\"id\":\"bakery.p1\",\"onArrival\":[{\"$code\":\"Q.center_strength+=6; Q.order+=2; Q.bread+=2; Q.left_dissent+=16; Q.workers--;\\nwindow.Caucus.settle(Q);\"}],\"options\":[{\"id\":\"@resume_party\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The union halls have bread to spare. Factory delegates take up a collection for the unemployed.\",\"type\":\"paragraph\"}},\"opposition.act2\":{\"id\":\"opposition.act2\",\"chooseIf\":{\"$code\":\"return ((Q['grain'] || 0) > 0);\"},\"unavailableSubtitle\":\"The relief stores are empty.\",\"onArrival\":[{\"$code\":\"window.Line.domestic(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"delegates.p1\":{\"id\":\"delegates.p1\",\"onArrival\":[{\"$code\":\"Q.center_strength+=5; Q.center_dissent-=8; Q.left_dissent+=9; Q.sd_influence++;\\nwindow.Caucus.settle(Q);\"}],\"options\":[{\"id\":\"@resume_party\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The union finds the foreman a desk job and names his successor.\",\"type\":\"paragraph\"}},\"roll.p1\":{\"id\":\"roll.p1\",\"onArrival\":[{\"$code\":\"Q.right_strength+=5; Q.entente++; Q.vienna++; Q.left_dissent+=16; Q.workers--;\\nwindow.Caucus.settle(Q);\"}],\"options\":[{\"id\":\"@resume_party\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The district secretaries win. Workers in the factory districts protest the result.\",\"type\":\"paragraph\"}},\"leadership.share\":{\"id\":\"leadership.share\",\"chooseIf\":{\"$code\":\"return (((Q['chapter'] || 0) != 2) || ((Q['sd_influence'] || 0) > 1));\"},\"unavailableSubtitle\":\"Our delegates have too little influence to agree on a joint list.\",\"onArrival\":[{\"$code\":\"window.Caucus.chair(Q,'share');\"}],\"options\":[{\"id\":\"@resume_party\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The factions agree to take turns in the chair. The joint list passes on the third ballot.\",\"type\":\"paragraph\"}},\"second_aster.act2\":{\"id\":\"second_aster.act2\",\"chooseIf\":{\"$code\":\"return ((Q['r'] || 0) > 0);\"},\"unavailableSubtitle\":\"The barracks are empty.\",\"onArrival\":[{\"$code\":\"window.Line.domestic(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"second_aster\":{\"id\":\"second_aster\",\"type\":\"scene\",\"title\":\"The Second Aster Revolution\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/1/1e/Karolyi-discurso--outlawsdiary00tormuoft.jpg\",\"options\":[{\"id\":\"@second_aster.act1\",\"title\":\"Agree to new elections and send the reservists home.\"},{\"id\":\"@second_aster.act2\",\"title\":\"Send the garrison to clear the square.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The Second Aster Revolution\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The wives of the railwaymen we arrested are leading a march through Budapest. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The printers have replaced the ballots we seized. This time they ask whether the commissars should stay in office. \",\"predicate\":1},\"\"]},{\"type\":\"paragraph\",\"content\":\"The trams have stopped. Outside the Trades Hall, soldiers take asters from the crowd and pin them to their caps.\"},{\"type\":\"paragraph\",\"content\":\"The district councils demand new elections and the discharge of the reservists.\"},{\"type\":\"paragraph\",\"content\":{\"type\":\"conditional\",\"content\":\"The officer on duty doubts his men will obey him.\",\"predicate\":2}}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['strike'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['strike'] || 0) != 3) && ((Q['petition'] || 0)===3));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['r'] || 0) > 0) && (((((Q['r'] || 0) < 3) || ((Q['workers'] || 0) <= 3)) || ((Q['votes'] || 0) <= 2))));\"}}]}},\"walkout.recall\":{\"id\":\"walkout.recall\",\"chooseIf\":{\"$code\":\"return ((Q['workers'] || 0) > 1);\"},\"unavailableSubtitle\":\"We have too little support among the workers.\",\"onArrival\":[{\"$code\":\"window.Caucus.reconcile(Q,'recall');\"}],\"options\":[{\"id\":\"@resume_party\",\"title\":\"Continue\"}],\"content\":{\"content\":\"They will stay until the branches vote. The chair is vacant in the meantime.\",\"type\":\"paragraph\"}},\"danube_congress.a1\":{\"id\":\"danube_congress.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"disputed_mandates.insist\":{\"id\":\"disputed_mandates.insist\",\"onArrival\":[{\"$code\":\"window.Line.mandates(Q,'insist');\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"federal_capital.a1\":{\"id\":\"federal_capital.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"federal_chair.a1\":{\"id\":\"federal_chair.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.elect(Q,1);\"}],\"goTo\":[{\"id\":\"federal_budget\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"federal_budget.a1\":{\"id\":\"federal_budget.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"right_to_leave.a1\":{\"id\":\"right_to_leave.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"csepel.a1\":{\"id\":\"csepel.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"factory_elections.a1\":{\"id\":\"factory_elections.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"medical_supplies.a1\":{\"id\":\"medical_supplies.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"debate.ideology\":{\"id\":\"debate.ideology\",\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['kmp'] = (Q['kmp'] || 0) - 2;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 8;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Our articles on the Communist program draw a reply from the Left of our own party.\",\"type\":\"paragraph\"}},\"debate\":{\"id\":\"debate\",\"type\":\"scene\",\"title\":\"The Communists\",\"cardImage\":\"https://www.marxists.org/subject/art/posters/hungary/dont-hesitate.jpg\",\"newPage\":true,\"isCard\":true,\"tags\":[\"party_affairs\"],\"frequency\":100,\"viewIf\":{\"$code\":\"return ((Q['kmp'] || 0) >= 2);\"},\"options\":[{\"id\":\"@debate.factories\",\"title\":\"Hold open debates in the factories.\"},{\"id\":\"@debate.ideology\",\"title\":\"Publish a press campaign against the Communist program.\"},{\"id\":\"@easy_discard\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The Communists\"},{\"type\":\"paragraph\",\"content\":\"The Communists are gaining ground among the unemployed, the war invalids and the demobilized soldiers. How should we answer them?\"}]},\"occupation_costs.a1\":{\"id\":\"occupation_costs.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"mezohegyes.a1\":{\"id\":\"mezohegyes.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"guard.veterans\":{\"id\":\"guard.veterans\",\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['army'] = (Q['army'] || 0) + 1;\\nQ['order'] = (Q['order'] || 0) + 1;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 3;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We have recruited war veterans as an auxiliary police force. They keep order in the working-class districts.\",\"type\":\"paragraph\"}},\"guard\":{\"id\":\"guard\",\"type\":\"scene\",\"title\":\"Defense Squads\",\"cardImage\":\"https://www.marxists.org/subject/art/posters/hungary/every-factory.jpg\",\"newPage\":true,\"isCard\":true,\"tags\":[\"party_affairs\"],\"frequency\":100,\"options\":[{\"id\":\"@guard.squads\",\"title\":\"Organize union defense squads.\"},{\"id\":\"@guard.veterans\",\"title\":\"Recruit war veterans as auxiliary police.\"},{\"id\":\"@easy_discard\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Defense Squads\"},{\"type\":\"paragraph\",\"content\":\"The police have mostly dissolved, the army has gone home, and the streets are not safe. The unions have men and some weapons.\"}]},\"veterans.a1\":{\"id\":\"veterans.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"winter_timetable.a1\":{\"id\":\"winter_timetable.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"railstrike.act2\":{\"id\":\"railstrike.act2\",\"chooseIf\":{\"$code\":\"return ((Q['r'] || 0) > 0);\"},\"unavailableSubtitle\":\"We have no reservists to send home.\",\"onArrival\":[{\"$code\":\"window.Line.domestic(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"entente.socialists\":{\"id\":\"entente.socialists\",\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['entente'] = (Q['entente'] || 0) + 1;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 1;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) - 2;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Our contacts in the French and British socialist parties have promised to raise the matter with their governments.\",\"type\":\"paragraph\"}},\"entente\":{\"id\":\"entente\",\"type\":\"scene\",\"title\":\"The Allied Missions\",\"cardImage\":\"https://upload.wikimedia.org/wikipedia/commons/a/a8/Franchet_d%27Esperey_-_photo_Henri_Manuel.jpg\",\"newPage\":true,\"isCard\":true,\"tags\":[\"party_affairs\"],\"frequency\":100,\"options\":[{\"id\":\"@entente.meet\",\"title\":\"Meet with the Allied representatives in Budapest.\"},{\"id\":\"@entente.socialists\",\"title\":\"Ask the French and British socialist parties to lobby their governments.\"},{\"id\":\"@easy_discard\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The Allied Missions\"},{\"type\":\"paragraph\",\"content\":\"The Allied missions in Budapest decide on food shipments, coal deliveries and the demarcation lines. How should we approach them?\"}]},\"contingency.decline\":{\"id\":\"contingency.decline\",\"subtitle\":\"Discard for the rest of this game.\",\"goTo\":[{\"id\":\"desk\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"contingency\":{\"id\":\"contingency\",\"type\":\"scene\",\"title\":\"Contingency Planning\",\"cardImage\":\"https://www.marxists.org/subject/art/posters/hungary/tremble-1.jpg\",\"newPage\":true,\"isCard\":true,\"tags\":[\"party_affairs\"],\"frequency\":100,\"maxVisits\":1,\"viewIf\":{\"$code\":\"return ((Q['step'] || 0) >= 5);\"},\"options\":[{\"id\":\"@contingency.prepare\",\"title\":\"Prepare funds, papers and routes abroad.\"},{\"id\":\"@contingency.decline\",\"title\":\"We're staying in Budapest.\"},{\"id\":\"@easy_discard\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Contingency Planning\"},{\"type\":\"paragraph\",\"content\":\"Nobody in the party wants to say it, but we should prepare for the possibility of defeat. The party has never been banned, and it has no experience of working illegally.\"}],\"countVisitsMax\":1},\"officers.loyal\":{\"id\":\"officers.loyal\",\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['army'] = (Q['army'] || 0) + 1;\\nQ['order'] = (Q['order'] || 0) + 1;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We have accepted only officers who are vouched for by the unions. There are not many of them.\",\"type\":\"paragraph\"}},\"officers\":{\"id\":\"officers\",\"type\":\"scene\",\"title\":\"Former Officers\",\"cardImage\":\"https://www.marxists.org/subject/art/posters/hungary/into-red-army-1.jpg\",\"newPage\":true,\"isCard\":true,\"tags\":[\"party_affairs\"],\"frequency\":100,\"maxVisits\":2,\"viewIf\":{\"$code\":\"return ((Q['step'] || 0) >= 2);\"},\"options\":[{\"id\":\"@officers.recruit\",\"title\":\"Recruit former officers to train the defense squads.\"},{\"id\":\"@officers.loyal\",\"title\":\"Accept only officers who are vouched for by the unions.\"},{\"id\":\"@easy_discard\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Former Officers\"},{\"type\":\"paragraph\",\"content\":\"The army has dissolved, and few officers are loyal to the republic. Many former officers are looking for work.\"}],\"countVisitsMax\":2},\"rural.smallholders\":{\"id\":\"rural.smallholders\",\"onArrival\":[{\"$code\":\"Q['ruralPact'] = 1;\\nQ['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['peasants'] = (Q['peasants'] || 0) + 2;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 6;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We have held meetings with smallholders on the Great Plain. Many of our urban members do not like the party courting people who own land.\",\"type\":\"paragraph\"}},\"rural\":{\"id\":\"rural\",\"type\":\"scene\",\"title\":\"Rural Organizing\",\"cardImage\":\"https://www.marxists.org/subject/art/posters/hungary/join-red-army.jpg\",\"newPage\":true,\"isCard\":true,\"tags\":[\"party_affairs\"],\"frequency\":100,\"options\":[{\"id\":\"@rural.laborers\",\"title\":\"Organize the agricultural laborers.\"},{\"id\":\"@rural.smallholders\",\"title\":\"Reach out to the smallholders.\"},{\"id\":\"@easy_discard\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Rural Organizing\"},{\"type\":\"paragraph\",\"content\":\"The party has almost no organization outside the cities and the industrial towns, and most of the country's population are peasants and agricultural laborers.\"}]},\"press.mobilize\":{\"id\":\"press.mobilize\",\"onArrival\":[{\"$code\":\"Q['massMeetings'] = 1;\\nQ['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['workers'] = (Q['workers'] || 0) + 2;\\nQ['order'] = (Q['order'] || 0) - 1;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 4;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 4;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"type\":\"paragraph\",\"content\":[\"We have used \",{\"type\":\"emphasis-1\",\"content\":\"Népszava\"},\" to call the workers to mass meetings. The meetings are well attended, and the police report that they have been disorderly.\"]}},\"press\":{\"id\":\"press\",\"type\":\"scene\",\"title\":\"The Party Press\",\"cardImage\":\"https://upload.wikimedia.org/wikipedia/commons/b/b1/Nepszava.jpg\",\"newPage\":true,\"isCard\":true,\"tags\":[\"party_affairs\"],\"frequency\":100,\"options\":[{\"id\":\"@press.calm\",\"title\":\"Editorials urging calm and respect for the law.\"},{\"id\":\"@press.mobilize\",\"title\":\"A campaign to mobilize the workers.\"},{\"id\":\"@easy_discard\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The Party Press\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-1\",\"content\":\"Népszava\"},\" is read in most of the working-class districts, and the party's other papers are read in the provinces. What should we publish?\"]}]},\"unity.rally\":{\"id\":\"unity.rally\",\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 2;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) - 4;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 2;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We have held a rally in Budapest, with the leaders of all the factions on the platform.\",\"type\":\"paragraph\"}},\"unity\":{\"id\":\"unity\",\"type\":\"scene\",\"title\":\"Party Unity\",\"cardImage\":\"https://upload.wikimedia.org/wikipedia/commons/b/b8/Garbai_S%C3%A1ndor_%C3%A9s_csal%C3%A1dja_(Vajda_M._P%C3%A1l%2C_1917).jpg\",\"newPage\":true,\"isCard\":true,\"tags\":[\"party_affairs\"],\"frequency\":100,\"viewIf\":{\"$code\":\"return Q.unityMonth !== Q.step;\"},\"options\":[{\"id\":\"@unity.compromise\",\"title\":\"Negotiate a compromise between the factions.\"},{\"id\":\"@unity.rally\",\"title\":\"Hold a rally with the leaders of all the factions on the platform.\"},{\"id\":\"@easy_discard\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Party Unity\"},{\"type\":\"paragraph\",\"content\":\"The factions disagree about most things: the Entente, the Communists, land reform. How should we hold the party together?\"}]},\"peasant_congress.promise\":{\"id\":\"peasant_congress.promise\",\"viewIf\":{\"$code\":\"return ((Q['land'] || 0)===0);\"},\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['peasants'] = (Q['peasants'] || 0) + 3;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) - 1;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 3;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We have promised the congress an early land reform. We will have to keep the promise.\",\"type\":\"paragraph\"}},\"suffrage.eight\":{\"id\":\"suffrage.eight\",\"onArrival\":[{\"$code\":\"Q['hours'] = 1;\\nQ['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['workers'] = (Q['workers'] || 0) + 2;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 1;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 3;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The employers protest against the eight-hour day. With so little coal to go around, few factories can manage a full shift anyway.\",\"type\":\"paragraph\"}},\"suffrage\":{\"id\":\"suffrage\",\"type\":\"scene\",\"title\":\"Suffrage and the Eight-Hour Day\",\"cardImage\":\"https://upload.wikimedia.org/wikipedia/commons/3/31/Schwimmer%2C_Rosika_Bc.1910_(22475434393).jpg\",\"newPage\":true,\"isCard\":true,\"tags\":[\"party_affairs\"],\"frequency\":100,\"maxVisits\":1,\"viewIf\":{\"$code\":\"return (((Q['step'] || 0) >= 2) && ((Q['step'] || 0) <= 6));\"},\"options\":[{\"id\":\"@suffrage.vote\",\"title\":\"Lead the campaign for universal and secret suffrage.\"},{\"id\":\"@suffrage.eight\",\"title\":\"Lead the campaign for the eight-hour day.\"},{\"id\":\"@easy_discard\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Suffrage and the Eight-Hour Day\"},{\"type\":\"paragraph\",\"content\":\"The Social Democrats have demanded universal and secret suffrage and the eight-hour day for decades. The government is ready to pass laws on both.\"}],\"countVisitsMax\":1},\"unions.relief\":{\"id\":\"unions.relief\",\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['workers'] = (Q['workers'] || 0) + 2;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 6;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 3;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The hardest hit districts now have relief committees. At the next budget meeting the Right asks how long we can afford to keep them going.\",\"type\":\"paragraph\"}},\"unions\":{\"id\":\"unions\",\"type\":\"scene\",\"title\":\"Union Work\",\"cardImage\":\"https://www.marxists.org/subject/art/posters/hungary/socialism-wealth-1.jpg\",\"newPage\":true,\"isCard\":true,\"tags\":[\"party_affairs\"],\"frequency\":100,\"options\":[{\"id\":\"@unions.coop\",\"title\":\"Open food cooperatives in the working-class districts.\"},{\"id\":\"@unions.relief\",\"title\":\"Set up relief committees for the unemployed.\"},{\"id\":\"@easy_discard\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Union Work\"},{\"type\":\"paragraph\",\"content\":\"The trade unions are the backbone of our party. Unemployment and food shortages are getting worse in the working-class districts. What should the unions work on?\"}]},\"tu_cadre.decline\":{\"id\":\"tu_cadre.decline\",\"subtitle\":\"Discard for the rest of this game.\",\"goTo\":[{\"id\":\"desk\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"tu_cadre\":{\"id\":\"tu_cadre\",\"type\":\"scene\",\"title\":\"Union Cadres\",\"cardImage\":\"https://www.marxists.org/subject/art/posters/hungary/railway-workers-1.jpg\",\"newPage\":true,\"isCard\":true,\"tags\":[\"party_affairs\"],\"frequency\":100,\"maxVisits\":1,\"viewIf\":{\"$code\":\"return ((Q['step'] || 0) >= 6);\"},\"options\":[{\"id\":\"@tu_cadre.prepare\",\"title\":\"Prepare a union cadre to take over the administration.\"},{\"id\":\"@tu_cadre.decline\",\"title\":\"Leave the unions out of this.\"},{\"id\":\"@easy_discard\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Union Cadres\"},{\"type\":\"paragraph\",\"content\":\"If the government collapses, someone will have to run the cities, the railways and the food supply. The unions have the only trained people.\"}],\"countVisitsMax\":1},\"winter.soup\":{\"id\":\"winter.soup\",\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['order'] = (Q['order'] || 0) + 1;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We have opened soup kitchens in the party halls. They serve one meal a day to anyone who comes.\",\"type\":\"paragraph\"}},\"winter\":{\"id\":\"winter\",\"type\":\"scene\",\"title\":\"Winter Relief\",\"cardImage\":\"https://upload.wikimedia.org/wikipedia/commons/5/5d/Bundesarchiv_Bild_146-1970-051-41%2C_Revolution_in_Berlin%2C_Verpflegung_im_Reichstag.jpg\",\"newPage\":true,\"isCard\":true,\"tags\":[\"party_affairs\"],\"frequency\":100,\"maxVisits\":1,\"viewIf\":{\"$code\":\"return (((Q['step'] || 0) >= 3) && ((Q['step'] || 0) <= 6));\"},\"options\":[{\"id\":\"@winter.coal\",\"title\":\"Organize emergency coal deliveries.\"},{\"id\":\"@winter.soup\",\"title\":\"Run soup kitchens in the party halls.\"},{\"id\":\"@easy_discard\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Winter Relief\"},{\"type\":\"paragraph\",\"content\":\"There is almost no coal in Budapest, and many families have no heating. What should the unions do?\"}],\"countVisitsMax\":1},\"czech_terms.force\":{\"id\":\"czech_terms.force\",\"viewIf\":{\"$code\":\"return ((Q['cz'] || 0)===2);\"},\"chooseIf\":{\"$code\":\"return ((Q['votes'] || 0) > 1);\"},\"unavailableSubtitle\":\"Our last union delegate refuses to sign a military decree.\",\"onArrival\":[{\"$code\":\"window.Line.delegate(Q,'cz','forced');\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"austrian_terms.force\":{\"id\":\"austrian_terms.force\",\"viewIf\":{\"$code\":\"return ((Q['at'] || 0)===2);\"},\"chooseIf\":{\"$code\":\"return ((Q['votes'] || 0) > 1);\"},\"unavailableSubtitle\":\"Our last union delegate refuses to sign a military decree.\",\"onArrival\":[{\"$code\":\"window.Line.delegate(Q,'at','forced');\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"kladno_strike.a1\":{\"id\":\"kladno_strike.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"rent_strike.a1\":{\"id\":\"rent_strike.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"general_strike.a1\":{\"id\":\"general_strike.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"slovak_terms.force\":{\"id\":\"slovak_terms.force\",\"viewIf\":{\"$code\":\"return ((Q['sk'] || 0)===2);\"},\"chooseIf\":{\"$code\":\"return ((Q['votes'] || 0) > 1);\"},\"unavailableSubtitle\":\"Our last union delegate refuses to sign a military decree.\",\"onArrival\":[{\"$code\":\"window.Line.delegate(Q,'sk','forced');\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"border_offices.freight\":{\"id\":\"border_offices.freight\",\"viewIf\":{\"$code\":\"return ((Q['partium'] || 0)===1);\"},\"onArrival\":[{\"$code\":\"window.Line.borderOffice(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"cluj_land.board\":{\"id\":\"cluj_land.board\",\"onArrival\":[{\"$code\":\"Q['local_land'] = 2;\\nQ['votes'] = (Q['votes'] || 0) + 1;\"}],\"goTo\":[{\"id\":\"predeal\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"romanian_terms.force\":{\"id\":\"romanian_terms.force\",\"viewIf\":{\"$code\":\"return ((Q['ro'] || 0)===2);\"},\"chooseIf\":{\"$code\":\"return ((Q['votes'] || 0) > 1);\"},\"unavailableSubtitle\":\"Our last union delegate refuses to sign a military decree.\",\"onArrival\":[{\"$code\":\"window.Line.delegate(Q,'ro','forced');\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"cluj_press.a1\":{\"id\":\"cluj_press.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"cluj_press.oradea\",\"predicate\":{\"$code\":\"return (((Q['railhead'] || 0)===1) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"danube_route\",\"predicate\":{\"$code\":\"return (((Q['railhead'] || 0)===0) || ((Q['ended'] || 0)===1));\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"romanian_fields.villages\":{\"id\":\"romanian_fields.villages\",\"onArrival\":[{\"$code\":\"window.Line.fields(Q,2);\"}],\"goTo\":[{\"id\":\"iasi\",\"predicate\":{\"$code\":\"return ((Q['ro'] || 0) >= 2);\"}},{\"id\":\"danube_route\",\"predicate\":{\"$code\":\"return ((Q['ro'] || 0) < 2);\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"transylvanian_delegation.independent\":{\"id\":\"transylvanian_delegation.independent\",\"onArrival\":[{\"$code\":\"window.Line.talks(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"slovak_council.a1\":{\"id\":\"slovak_council.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"e_armistice.guard\":{\"id\":\"e_armistice.guard\",\"chooseIf\":{\"$code\":\"return ((Q['left_strength'] || 0) >= 25);\"},\"unavailableSubtitle\":\"The Left lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['army'] = (Q['army'] || 0) + 2;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['entente'] = (Q['entente'] || 0) - 1;\\nQ['kmp'] = (Q['kmp'] || 0) + 1;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 5;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 4;\\nQ['left_strength'] = (Q['left_strength'] || 0) + 2;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We take weapons from the factories and organize a few thousand union members into guard units. Some of the men are Social Democrats. Others are listening to the Communist groups that have started to appear in the barracks. The Allied missions ask for an account of the missing rifles. Garami would like one too.\",\"type\":\"paragraph\"}},\"e_aster.council\":{\"id\":\"e_aster.council\",\"onArrival\":[{\"$code\":\"Q['joinedCabinet'] = 1;\\nQ['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 2;\\nQ['entente'] = (Q['entente'] || 0) + 1;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 6;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 3;\\nQ['right_strength'] = (Q['right_strength'] || 0) + 2;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We enter Károlyi's government and take several ministries. The Entente missions in Budapest treat this government as Hungary's legal authority. Several factory delegates on the Left ask what the workers have gained by our taking office.\",\"type\":\"paragraph\"}},\"e_kmp.suppress\":{\"id\":\"e_kmp.suppress\",\"chooseIf\":{\"$code\":\"return ((Q['right_strength'] || 0) >= 30);\"},\"unavailableSubtitle\":\"The Right lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['raids'] = 1;\\nQ['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['kmp'] = (Q['kmp'] || 0) - 1;\\nQ['order'] = (Q['order'] || 0) + 1;\\nQ['workers'] = (Q['workers'] || 0) - 1;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) - 1;\\nQ['kun_policy'] = 2;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 10;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 5;\\nQ['left_strength'] = (Q['left_strength'] || 0) - 2;\\nQ['right_strength'] = (Q['right_strength'] || 0) + 2;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"type\":\"paragraph\",\"content\":[\"The police break up several Communist meetings and seize copies of \",{\"type\":\"emphasis-1\",\"content\":\"Vörös Újság\"},\". Word soon gets around the factories that we asked them to do it. Several branches on the Left pass resolutions against the raids.\"]}},\"transylvanian_question.a1\":{\"id\":\"transylvanian_question.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q.detachment = Q.railhead ? 0 : 1; if(Q.detachment){ Q.railhead=1; Q.r--; Q.army=Q.r; }\"}],\"options\":[{\"id\":\"@transylvanian_question.enter_cluj\",\"title\":\"Send the next battalion to Cluj.\"},{\"id\":\"@transylvanian_question.recall_column\",\"title\":\"Call off the march and resume talks.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"At Oradea\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Our first train crossed the Tisza at Szolnok last night. One battalion has stayed at Oradea to guard the junction. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The battalion at Oradea has cleared the line for a troop train. \",\"predicate\":1},\" The delegates in Cluj have asked us to keep the army out of the town.\"]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['detachment'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['detachment'] || 0)===0);\"}}]}},\"e_land.coop\":{\"id\":\"e_land.coop\",\"chooseIf\":{\"$code\":\"return ((Q['left_strength'] || 0) >= 30);\"},\"unavailableSubtitle\":\"The Left lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['peasants'] = (Q['peasants'] || 0) - 1;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['land'] = 2;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 4;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 3;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The farm workers’ unions welcome our plan to keep the estates together as cooperatives and state farms. In the villages the peasants ask what became of the land Károlyi promised them.\",\"type\":\"paragraph\"}},\"e_hunger.crack\":{\"id\":\"e_hunger.crack\",\"chooseIf\":{\"$code\":\"return ((Q['right_strength'] || 0) >= 35);\"},\"unavailableSubtitle\":\"The Right lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['kmp'] = (Q['kmp'] || 0) - 1;\\nQ['order'] = (Q['order'] || 0) + 1;\\nQ['workers'] = (Q['workers'] || 0) - 1;\\nQ['kun_policy'] = 2;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 4;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 10;\\nQ['left_strength'] = (Q['left_strength'] || 0) - 2;\\nQ['right_strength'] = (Q['right_strength'] || 0) + 2;\"}],\"options\":[{\"id\":\"@e_hunger.crack_communists\",\"title\":\"The Communists provoked the violence, and the government had to respond.\"},{\"id\":\"@e_hunger.crack_police\",\"title\":\"The police went too far, but the Communist Party still cannot be allowed to organize armed demonstrations.\"},{\"id\":\"@e_hunger.crack_silent\",\"title\":\"We make no further statement.\"}],\"content\":[{\"type\":\"paragraph\",\"content\":\"We ask the government to ban the Communist Party, and the police arrest more of its organizers. The Communists lose most of their organization in Budapest. In the working-class districts, people are saying that the Social Democrats have sided with the police. The Communists will remember it, and the left wing of the party is outraged.\"},{\"type\":\"paragraph\",\"content\":\"How do we explain our position?\"}]},\"v_decrees.nationalize\":{\"id\":\"v_decrees.nationalize\",\"chooseIf\":{\"$code\":\"return ((Q['left_strength'] || 0) >= 30);\"},\"unavailableSubtitle\":\"The Left lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['order'] = (Q['order'] || 0) - 1;\\nQ['peasants'] = (Q['peasants'] || 0) - 1;\\nQ['kmp'] = (Q['kmp'] || 0) + 1;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 8;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 5;\\nQ['left_strength'] = (Q['left_strength'] || 0) + 2;\"}],\"options\":[{\"id\":\"@local_election\",\"title\":\"Turn to the council elections.\"}],\"content\":{\"content\":\"Workers' committees take over the management of the factories. Output falls, and the peasants refuse to send food to the cities for paper money. The Right calls for a halt to further takeovers.\",\"type\":\"paragraph\"}},\"e_vix.conditional\":{\"id\":\"e_vix.conditional\",\"onArrival\":[{\"$code\":\"Q.center_strength += 5;\\nQ.path = 2;\\nQ.path_sd = 0;\\nvar infl = 5;\\nif (Q.unity >= 7) { infl += 1; }\\nif (Q.kun_contact >= 1) { infl += 1; }\\nif (Q.kmp >= 6) { infl -= 2; }\\nif (Q.kun_policy == 2) { infl -= 1; }\\nQ.sd_influence = infl;\\nQ.workers += 1;\\nQ.legitimacy -= 1;\\nQ.entente -= 2;\\nQ.army += 1;\\nQ.right_dissent += 8;\\nQ.left_dissent -= 3;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":[{\"type\":\"paragraph\",\"content\":\"On March 21, our leaders go to the prison and draw up a merger agreement with Kun. The merged party is called the Hungarian Socialist Party, and the new government is the Revolutionary Governing Council. Sándor Garbai is its president, but Kun, as Commissar for Foreign Affairs, is clearly the man in charge.\"},{\"type\":\"paragraph\",\"content\":\"Kun signs our conditions. Garami refuses to serve in the new government.\"}]},\"june_congress.share\":{\"id\":\"june_congress.share\",\"onArrival\":[{\"$code\":\"window.Ballot.chair(Q,2);\"}],\"options\":[{\"id\":\"@v_summer\",\"title\":\"Hear the news from the military academy.\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[\"The unions keep the supply offices. Kun stays at Foreign Affairs. \",{\"type\":\"conditional\",\"content\":\"His supporters have the casting vote on appointments. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The two groups agree to clear appointments with the union secretaries.\",\"predicate\":1}]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['kunMajority'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['kunMajority'] || 0)===0);\"}}]}},\"v_summer.mod\":{\"id\":\"v_summer.mod\",\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 1;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) + 1;\\nQ['order'] = (Q['order'] || 0) - 1;\\nQ['terror_hard'] = 0;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 8;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 4;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The unions secure an amnesty for many of the prisoners. Some of the men who put down the rising are furious to see the cadets go free.\",\"type\":\"paragraph\"}},\"local_election.county\":{\"id\":\"local_election.county\",\"onArrival\":[{\"$code\":\"window.Ballot.local(Q,2);\"}],\"goTo\":[{\"id\":\"local_election.returns\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"v_july.resign\":{\"id\":\"v_july.resign\",\"chooseIf\":{\"$code\":\"return ((Q['center_strength'] || 0) >= 25);\"},\"unavailableSubtitle\":\"The Center lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['stance'] = 2;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 1;\\nQ['order'] = (Q['order'] || 0) + 1;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 4;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 6;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Kun and the other commissars prepare to leave for Vienna. The unions are ready to take over the administration as a trade union government.\",\"type\":\"paragraph\"}},\"v_front.hold\":{\"id\":\"v_front.hold\",\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['entente'] = (Q['entente'] || 0) + 1;\\nQ['north'] = 0;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We hold our positions while the talks continue. The long wait has done little for morale.\",\"type\":\"paragraph\"}},\"army_bill.brigade\":{\"id\":\"army_bill.brigade\",\"viewIf\":{\"$code\":\"return (((Q['augustTreaty'] || 0)===1) && ((Q['cabinet'] || 0) != 6));\"},\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,3,6);\"}],\"options\":[{\"id\":\"@tenancy\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We borrow the money for the officers’ pensions. It takes us six weeks to collect the rifles. The commission signs the call-up papers for one brigade.\",\"type\":\"paragraph\"}},\"assembly_vote.socialists\":{\"id\":\"assembly_vote.socialists\",\"chooseIf\":{\"$code\":\"return ((Q['redBlock'] || 0)===0);\"},\"unavailableSubtitle\":{\"content\":[{\"type\":\"conditional\",\"content\":\"The KMP is banned. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The KMP won no seats. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":[\"Together we have only \",{\"type\":\"insert\",\"insert\":3},\" seats. \"],\"predicate\":2},{\"type\":\"conditional\",\"content\":\"The Communists refuse to serve with Horthy’s officers in command. \",\"predicate\":4},{\"type\":\"conditional\",\"content\":\"The KMP holds us responsible for striking workers off the rolls. \",\"predicate\":5},{\"type\":\"conditional\",\"content\":\"The delegates from Csepel have vetoed the deal over the layoffs. \",\"predicate\":6},{\"type\":\"conditional\",\"content\":\"The KMP still wants power to pass to the councils. Its deputies refuse to join a parliamentary government.\",\"predicate\":7}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['redBlock'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['redBlock'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['redBlock'] || 0)===3);\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['redSeats'] || 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['redBlock'] || 0)===4);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['redBlock'] || 0)===5);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['redBlock'] || 0)===6);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['redBlock'] || 0)===7);\"}}]},\"onArrival\":[{\"$code\":\"Q['talks'] = 7;\"}],\"goTo\":[{\"id\":\"assembly_vote.talks_table\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"campaign_vote.rural\":{\"id\":\"campaign_vote.rural\",\"onArrival\":[{\"$code\":\"window.Ballot.count(Q,1919,2);\"}],\"goTo\":[{\"id\":\"assembly_vote\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"electoral_roll.restrict\":{\"id\":\"electoral_roll.restrict\",\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,6,2);\"}],\"options\":[{\"id\":\"@second_campaign\",\"title\":\"Continue\"}],\"content\":{\"content\":[{\"type\":\"paragraph\",\"content\":[\"Thousands of workers lose their vote. \",{\"type\":\"conditional\",\"content\":\"The Radicals leave the cabinet and campaign against us. \",\"predicate\":0},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Communist ministers resign and join the protests outside the Assembly. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"We lose the confidence vote and go into opposition. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"We have enough seats to carry on alone.\",\"predicate\":3}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['firstCabinet'] || 0)===2) || ((Q['firstCabinet'] || 0)===5));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['redBreak'] || 0)===6);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['redBreak'] || 0)===6) && ((Q['cabinet'] || 0)===6));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['redBreak'] || 0)===6) && ((Q['cabinet'] || 0)===1));\"}}]}},\"s_july.transition\":{\"id\":\"s_july.transition\",\"chooseIf\":{\"$code\":\"return ((Q['right_strength'] || 0) >= 25);\"},\"unavailableSubtitle\":\"The Right lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"if (((Q['entente'] || 0) >= 7) ) { Q['alliedSponsor'] = 1; } \\nQ['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['stance'] = 2;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 1;\\nQ['order'] = (Q['order'] || 0) + 1;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 3;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 4;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We ask the Romanian command to halt its advance while we negotiate. The Allies want to know who will keep order in Budapest if our troops come home.\",\"type\":\"paragraph\"}},\"constitution_vote.powers\":{\"id\":\"constitution_vote.powers\",\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,10,2);\"}],\"options\":[{\"id\":\"@army_bill\",\"title\":\"Read the officers’ petition.\"}],\"content\":{\"content\":\"The president signs the constitution. The Budapest unions ask whether a rail strike now counts as an emergency.\",\"type\":\"paragraph\"}},\"housing_bill.release\":{\"id\":\"housing_bill.release\",\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,8,2);\"}],\"options\":[{\"id\":\"@oath\",\"title\":\"Continue\"}],\"content\":{\"content\":[{\"type\":\"paragraph\",\"content\":\"Vacant rooms appear in the papers again. The tenants’ association votes to break off its relations with our party.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Communist ministers leave the cabinet to join the rent strike. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"We lose the confidence vote and go into opposition. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"We have enough seats to carry on alone.\",\"predicate\":2}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['redBreak'] || 0)===8);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['redBreak'] || 0)===8) && ((Q['cabinet'] || 0)===6));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['redBreak'] || 0)===8) && ((Q['cabinet'] || 0)===1));\"}}]}},\"oath.unions\":{\"id\":\"oath.unions\",\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,9,2);\"}],\"options\":[{\"id\":\"@republic_end\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The tramwaymen stop work at noon. The railwaymen have sent a delegation to the barracks.\",\"type\":\"paragraph\"}},\"short_time.savings\":{\"id\":\"short_time.savings\",\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,5,2);\"}],\"options\":[{\"id\":\"@electoral_roll\",\"title\":\"Continue\"}],\"content\":{\"content\":[{\"type\":\"paragraph\",\"content\":\"The works balance their books. At the next union meeting the unemployed fill the hall and shout our speakers down.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Communist ministers resign. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"We lose the confidence vote and go into opposition. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"We have enough seats to carry on alone.\",\"predicate\":2}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['redBreak'] || 0)===5);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['redBreak'] || 0)===5) && ((Q['cabinet'] || 0)===6));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['redBreak'] || 0)===5) && ((Q['cabinet'] || 0)===1));\"}}]}},\"second_campaign.rural\":{\"id\":\"second_campaign.rural\",\"onArrival\":[{\"$code\":\"window.Ballot.count(Q,1922,2);\"}],\"goTo\":[{\"id\":\"assembly_vote\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"s_romania.defend\":{\"id\":\"s_romania.defend\",\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['army'] = (Q['army'] || 0) + 2;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['entente'] = (Q['entente'] || 0) - 1;\\nQ['order'] = (Q['order'] || 0) - 1;\\n if (((Q['army'] || 0) >= 3) ) { Q['army'] = (Q['army'] || 0) + 1; } \\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 3;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 3;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The union guards and several thousand volunteers go to the front. The Entente representatives tell us that this amounts to a declaration of war.\",\"type\":\"paragraph\"}},\"s_gov.counter\":{\"id\":\"s_gov.counter\",\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['entente'] = (Q['entente'] || 0) + 1;\\nQ['smuts'] = 2;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) - 2;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"For the next few weeks we exchange letters with Paris. Smuts has gone home and nobody can tell us when to expect a decision.\",\"type\":\"paragraph\"}},\"tenancy.boards\":{\"id\":\"tenancy.boards\",\"viewIf\":{\"$code\":\"return (((Q['land'] || 0)===0) && ((Q['cabinet'] || 0) != 6));\"},\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,4,2);\"}],\"options\":[{\"id\":\"@short_time\",\"title\":\"Continue\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[\"The farm workers elect their boards. \",{\"type\":\"conditional\",\"content\":\"Szabó resigns that evening. We lose the confidence vote and return to the opposition benches. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The Smallholders begin collecting signatures for a new election.\",\"predicate\":1}]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['brokePact'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['brokePact'] || 0)===0);\"}}]}},\"carpathian_railway.a1\":{\"id\":\"carpathian_railway.a1\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['slovak'] = (Q['slovak'] || 0) + 2;\\nQ['army'] = (Q['army'] || 0) + 2;\\nQ['track'] = (Q['track'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The battalion arrives with trained engine drivers among its volunteers.\",\"type\":\"paragraph\"}},\"s_strikes.ban\":{\"id\":\"s_strikes.ban\",\"chooseIf\":{\"$code\":\"return ((Q['right_strength'] || 0) >= 35);\"},\"unavailableSubtitle\":\"The Right lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['mayPolicy'] = 2;\\nQ['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['kmp'] = (Q['kmp'] || 0) - 2;\\nQ['workers'] = (Q['workers'] || 0) - 1;\\nQ['order'] = (Q['order'] || 0) + 1;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) - 1;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 10;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 4;\\nQ['left_strength'] = (Q['left_strength'] || 0) - 2;\\nQ['right_strength'] = (Q['right_strength'] || 0) + 2;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The police close the Communist press and break up the party’s meetings. In the unions some of our own comrades have taken to calling us the police party.\",\"type\":\"paragraph\"}},\"armored_train.a1\":{\"id\":\"armored_train.a1\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['train'] = 1;\\nQ['slovak'] = (Q['slovak'] || 0) + 2;\\nQ['track'] = (Q['track'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The railwaymen paint over the Hungarian lettering on the tender. The engine is in Košice by the weekend.\",\"type\":\"paragraph\"}},\"danube_rescue.a1\":{\"id\":\"danube_rescue.a1\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['workers'] = (Q['workers'] || 0) + 1;\\nQ['vienna'] = (Q['vienna'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The dockers come out in rowing boats after dark. The crew are all accounted for.\",\"type\":\"paragraph\"}},\"cegled_mutiny.a1\":{\"id\":\"cegled_mutiny.a1\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['guard'] = 1;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) + 1;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['front'] = (Q['front'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The regiment elects a metalworker as its delegate. The meeting lasts three days. The Whites take advantage of the delay.\",\"type\":\"paragraph\"}},\"defend_szolnok.a1\":{\"id\":\"defend_szolnok.a1\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['army'] = (Q['army'] || 0) - 1;\\nQ['front'] = (Q['front'] || 0) - 1;\\nQ['wounded'] = 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"A company crosses in fishing boats and takes the bridge, but half its men are wounded.\",\"type\":\"paragraph\"}},\"miners.a1\":{\"id\":\"miners.a1\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['army'] = (Q['army'] || 0) + 2;\\nQ['bread'] = (Q['bread'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The first repaired guns leave the workshops in time for the autumn manoeuvres.\",\"type\":\"paragraph\"}},\"miners\":{\"id\":\"miners\",\"type\":\"scene\",\"title\":\"The pit committees\",\"newPage\":true,\"options\":[{\"id\":\"@miners.a0\",\"title\":\"Open the frontier and send food.\"},{\"id\":\"@miners.a1\",\"title\":\"Offer the men work in our workshops.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The pit committees\"},{\"type\":\"paragraph\",\"content\":\"The mine owners have brought in armed men to reopen the pits. The first shift comes up early, bringing the manager with it. The miners ask if we can take their families across the border.\"}]},\"evacuation.a1\":{\"id\":\"evacuation.a1\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['vienna'] = (Q['vienna'] || 0) + 2;\\nQ['bread'] = (Q['bread'] || 0) - 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Our Viennese comrades obtain permission for the passengers to travel on to Austria.\",\"type\":\"paragraph\"}},\"evacuation\":{\"id\":\"evacuation\",\"type\":\"scene\",\"title\":\"The trains from Galicia\",\"newPage\":true,\"options\":[{\"id\":\"@evacuation.a0\",\"title\":\"Send the guards to escort the train across.\"},{\"id\":\"@evacuation.a1\",\"title\":\"Ask the Austrian unions for transit papers.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The trains from Galicia\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Galician printers have set up shop in a railway carriage. \",\"predicate\":0},\" The last refugee train is held up at the frontier. The local commander wants the men of military age handed over.\"]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['sortie'] || 0)===2);\"}}]}},\"officers_plot.a1\":{\"id\":\"officers_plot.a1\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((Q['army'] || 0) >= 3);\"},\"unavailableSubtitle\":\"We have too few troops to spare.\",\"onArrival\":[{\"$code\":\"Q['army'] = (Q['army'] || 0) - 2;\\nQ['front'] = (Q['front'] || 0) + 1;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The exchange is secure by midnight. The White advance continues through the morning.\",\"type\":\"paragraph\"}},\"pass.a1\":{\"id\":\"pass.a1\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((Q['slovak'] || 0) >= 4);\"},\"unavailableSubtitle\":\"We have too little support in Slovakia.\",\"onArrival\":[{\"$code\":\"Q['slovak'] = (Q['slovak'] || 0) - 1;\\nQ['link'] = 1;\\nQ['bread'] = (Q['bread'] || 0) - 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Read the next dispatch.\"}],\"content\":{\"content\":\"By dusk the Polish detachment has surrendered.\",\"type\":\"paragraph\"}},\"spring_offensive.a1\":{\"id\":\"spring_offensive.a1\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((Q['guard'] || 0)===1);\"},\"unavailableSubtitle\":\"We needed to arm the railwaymen at Szolnok.\",\"onArrival\":[{\"$code\":\"Q['guard'] = 2;\\nQ['front'] = 0;\\nQ['workers'] = (Q['workers'] || 0) - 1;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The railway battalion arrives and captures a field gun.\",\"type\":\"paragraph\"}},\"kosice.a1\":{\"id\":\"kosice.a1\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((Q['army'] || 0) >= 4);\"},\"unavailableSubtitle\":\"We cannot spare enough men for the operation.\",\"onArrival\":[{\"$code\":\"Q['army'] = (Q['army'] || 0) - 2;\\nQ['front'] = (Q['front'] || 0) + 1;\\nQ['relief'] = 2;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The troops clear the square. The Slovaks insist that we leave as soon as the council reconvenes.\",\"type\":\"paragraph\"}},\"offensive.a1\":{\"id\":\"offensive.a1\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((Q['army'] || 0) >= 5);\"},\"unavailableSubtitle\":\"We have too few troops for an attack.\",\"onArrival\":[{\"$code\":\"Q['army'] = (Q['army'] || 0) - 2;\\nQ['front'] = 0;\\nQ['relief'] = 5;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The fighting continues for a week. The last prisoners include three former members of our own general staff.\",\"type\":\"paragraph\"}},\"siege.a1\":{\"id\":\"siege.a1\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((Q['partner'] || 0)===2);\"},\"unavailableSubtitle\":\"We have no treaty of mutual aid.\",\"onArrival\":[{\"$code\":\"Q['front'] = 0;\\nQ['relief'] = 3;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The Slovaks cross the frontier. Faced with a second front the Whites abandon their guns on the outskirts of Pest.\",\"type\":\"paragraph\"}},\"brno_conference.a1\":{\"id\":\"brno_conference.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"border.a1\":{\"id\":\"border.a1\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['russian'] = 1;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) - 1;\\nQ['army'] = (Q['army'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The new commander asks for a political commissar. Kun has a name ready.\",\"type\":\"paragraph\"}},\"morava.strike\":{\"id\":\"morava.strike\",\"chooseIf\":{\"$code\":\"return ((((Q['czechStrike'] || 0)===1) && ((Q['rail'] || 0)===3)) && ((Q['votes'] || 0) >= 3));\"},\"unavailableSubtitle\":\"The Brno strike committee needs union control of the timetable and enough votes to call a strike.\",\"onArrival\":[{\"$code\":\"window.Line.crossing(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"verecke_pass.a1\":{\"id\":\"verecke_pass.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"czech_counterattack.a1\":{\"id\":\"czech_counterattack.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"zilina.a1\":{\"id\":\"zilina.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"northern_line.a1\":{\"id\":\"northern_line.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"szolnok_bridge.a1\":{\"id\":\"szolnok_bridge.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"predeal.hold\":{\"id\":\"predeal.hold\",\"chooseIf\":{\"$code\":\"return ((((Q['r'] || 0) >= 1) && ((Q['grain'] || 0) >= 1)) && ((((Q['spent'] || 0)===0) || ((Q['r'] || 0) >= 2))));\"},\"unavailableSubtitle\":\"We need food and a fresh battalion, or two if the men are exhausted.\",\"onArrival\":[{\"$code\":\"window.Line.passOrder(Q,'hold');\"}],\"options\":[{\"id\":\"@danube_route\",\"title\":\"Continue\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Heavy rain delays the attack long enough for our men to dig in. The Romanian infantry fails to dislodge them. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The tunnel guards let the Romanians through. The railwaymen take the first battalion all the way to Cluj, where the garrison surrenders.\",\"predicate\":1}]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['passHeld'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['passHeld'] || 0)===0);\"}}]}},\"iasi.strike\":{\"id\":\"iasi.strike\",\"chooseIf\":{\"$code\":\"return !window.Line.counter(Q)[1].why;\"},\"unavailableSubtitle\":\"We lack the local backing for a railway strike.\",\"onArrival\":[{\"$code\":\"window.Line.resolveCounter(Q,'strike');\"}],\"options\":[{\"id\":\"@danube_route\",\"title\":\"Continue\"}],\"content\":[{\"type\":\"paragraph\",\"content\":\"Our patrols block the road to Ploiești while the engine crews leave the troop trains on a siding. By morning most of the conscripts are walking home.\"},{\"type\":\"paragraph\",\"content\":\"The last train carrying supplies to the Whites never leaves the yard. Cut off from Romania, the garrison at Szeged surrenders.\"}]},\"bucharest_garrison.a1\":{\"id\":\"bucharest_garrison.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"romanian_fields\",\"predicate\":{\"$code\":\"return (((Q['ro'] || 0) >= 2) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"danube_route\",\"predicate\":{\"$code\":\"return (((Q['ro'] || 0) < 2) || ((Q['ended'] || 0)===1));\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"western_front.a1\":{\"id\":\"western_front.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"white_cavalry.a1\":{\"id\":\"white_cavalry.a1\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[1].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"austrian_coal.vote1\":{\"id\":\"austrian_coal.vote1\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['vienna'] = (Q['vienna'] || 0) + 1;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) + 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Weltner has got the Austrian unions to accept a trial shipment. For once we have carried a motion without having to consult Kun.\",\"type\":\"paragraph\"}},\"interval.defeat\":{\"id\":\"interval.defeat\",\"newPage\":true,\"options\":[{\"id\":\"@final.credits_end\",\"title\":\"End the game\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The last tram\"},{\"type\":\"paragraph\",\"content\":\"The last tram from Kelenföld brings the district council staff and their membership rolls. The National Army is already on the Buda side of the river.\"},{\"type\":\"paragraph\",\"content\":\"We vote to dissolve the Council. The union offices are to remain open as long as possible.\"}]},\"interval\":{\"id\":\"interval\",\"type\":\"scene\",\"title\":\"In recess\",\"onArrival\":[{\"$code\":\"Q.front=Math.max(0,Math.min(4,Q.front));\\nQ.bread+=Q.treaty-(Q.session%2===0?1:0);\\nif([2,5,7,9].includes(Q.session)) Q.bread+=Q.peasants>=5?2:1;\\nwindow.Caucus.settle(Q);\\nif(Q.russian && [5,8,10].includes(Q.session)) Q.sd_influence=Math.max(0,Q.sd_influence-1);\\nQ.shortfall=Math.max(0,-Q.bread);\\nQ.workers=Math.max(0,Q.workers-Q.shortfall);\\nQ.bread=Math.max(0,Q.bread);\\nQ.session++; Q.remaining--;\"}],\"goTo\":[{\"id\":\"interval.defeat\",\"predicate\":{\"$code\":\"return ((Q['front'] || 0) >= 4);\"}},{\"id\":\"conclusion\",\"predicate\":{\"$code\":\"return (((Q['front'] || 0) < 4) && ((((Q['workers'] || 0) <= 0) || ((Q['sd_influence'] || 0) <= 0))));\"}},{\"id\":\"interval.shortage\",\"predicate\":{\"$code\":\"return (((((Q['shortfall'] || 0) > 0) && ((Q['front'] || 0) < 4)) && ((Q['workers'] || 0) > 0)) && ((Q['sd_influence'] || 0) > 0));\"}},{\"id\":\"sessions\",\"predicate\":{\"$code\":\"return (((((Q['shortfall'] || 0)===0) && ((Q['front'] || 0) < 4)) && ((Q['workers'] || 0) > 0)) && ((Q['sd_influence'] || 0) > 0));\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"galicia.vote1\":{\"id\":\"galicia.vote1\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['sortie'] = 2;\\nQ['slovak'] = (Q['slovak'] || 0) + 2;\\nQ['workers'] = (Q['workers'] || 0) + 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The last train brings out the printers of the committee newspaper, together with several hundredweight of type.\",\"type\":\"paragraph\"}},\"kosice_congress.vote1\":{\"id\":\"kosice_congress.vote1\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['slovak'] = (Q['slovak'] || 0) + 2;\\nQ['workers'] = (Q['workers'] || 0) - 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The miners stay out for another fortnight and win recognition of their pit committees.\",\"type\":\"paragraph\"}},\"may_day.vote1\":{\"id\":\"may_day.vote1\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['vienna'] = (Q['vienna'] || 0) + 1;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) + 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The printers contribute a day’s pay and undertake to publish the accounts.\",\"type\":\"paragraph\"}},\"october_congress.vote1\":{\"id\":\"october_congress.vote1\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return (((Q['partner'] || 0)===1) && ((Q['army'] || 0) >= 4));\"},\"unavailableSubtitle\":\"We need more troops and the support of a Slovak council government.\",\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['army'] = (Q['army'] || 0) - 1;\\nQ['partner'] = 2;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The Slovak delegation insists on separate votes in the joint council. Having spent four years trying to obtain much the same concession from Kun, we can hardly object.\",\"type\":\"paragraph\"}},\"party_rolls.vote1\":{\"id\":\"party_rolls.vote1\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((Q['right_strength'] || 0) >= 25);\"},\"unavailableSubtitle\":\"The Right lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) + 1;\\nQ['army'] = (Q['army'] || 0) - 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The old membership books are still in the cellar. Several comrades who have spent three years denouncing our faction turn up with their dues paid in full.\",\"type\":\"paragraph\"}},\"peace_talks.vote1\":{\"id\":\"peace_talks.vote1\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((((Q['link'] || 0)===1)) && ((Q['left_strength'] || 0) >= 30));\"},\"unavailableSubtitle\":\"The Left lacks the support to carry this motion. There is no common frontier to defend.\",\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) - 2;\\nQ['treaty'] = 1;\\nQ['army'] = (Q['army'] || 0) + 2;\\nQ['russian'] = 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The Russians have undertaken to supply the garrisons. Their officers now attend our Council meetings whenever a military question comes up.\",\"type\":\"paragraph\"}},\"ruthenian_railways.vote1\":{\"id\":\"ruthenian_railways.vote1\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((Q['center_strength'] || 0) >= 25);\"},\"unavailableSubtitle\":\"The Center lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['slovak'] = (Q['slovak'] || 0) + 2;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) + 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The unions agree to a joint conference at Košice. The Ruthenian delegates insist on having a vote of their own.\",\"type\":\"paragraph\"}},\"second_congress.vote1\":{\"id\":\"second_congress.vote1\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((Q['center_strength'] || 0) >= 25);\"},\"unavailableSubtitle\":\"The Center lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) + 2;\\nQ['vienna'] = (Q['vienna'] || 0) + 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The Austrians have asked for a copy of our minority report. There is some difficulty in finding a printer for it here.\",\"type\":\"paragraph\"}},\"winter_quarters.vote1\":{\"id\":\"winter_quarters.vote1\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['army'] = (Q['army'] || 0) - 2;\\nQ['bread'] = (Q['bread'] || 0) + 3;\\nQ['workers'] = (Q['workers'] || 0) + 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Many return to the union offices: their former employers refuse to take them back.\",\"type\":\"paragraph\"}},\"root.game_credits\":{\"id\":\"root.game_credits\",\"newPage\":true,\"options\":[{\"id\":\"@root.credits\",\"title\":\"Back\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Game credits\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"AI used in the mod's development\"},\"\"]},{\"type\":\"paragraph\",\"content\":\"Thanks to the players who reported these issues.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"hotfix 3 social democracy way smuts problem\"},\"\"]},{\"type\":\"paragraph\",\"content\":\"u/Pale_Chart_2653 found the problem\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"Hotfix 2: Credits and advisor change\"},\"\"]},{\"type\":\"paragraph\",\"content\":\"u/themadkiller10 pointed out that using an advisor took up the whole month. Advisors now leave your monthly action available.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"Hotfix 1: New game problem\"},\"\"]},{\"type\":\"paragraph\",\"content\":\"u/PuddleOfDoom and u/EtCeterata reported that cards stayed in your hand when you started a new game.\"}]},\"bohm.demob\":{\"id\":\"bohm.demob\",\"title\":\"Find jobs for returning soldiers\",\"subtitle\":\"The metalworkers know which shops are hiring.\",\"chooseIf\":{\"$code\":\"return ((Q['advisor_timer'] || 0) <= 0);\"},\"unavailableSubtitle\":\"The metalworkers know which shops are hiring.\",\"onArrival\":[{\"$code\":\"Q['advisor_timer'] = 2;\\nQ['order'] = (Q['order'] || 0) + 2;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['center_strength'] = (Q['center_strength'] || 0) + 2;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) - 4;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The men queue outside the union hall with their discharge papers. By Saturday the railway workshops have taken on two hundred fitters.\",\"type\":\"paragraph\"}},\"bohm\":{\"id\":\"bohm\",\"type\":\"scene\",\"title\":\"Vilmos Böhm\",\"cardImage\":\"https://upload.wikimedia.org/wikipedia/commons/c/c6/William-bohm-comisario-hungr%C3%ADa--outlawsdiary00tormuoft.png\",\"isPinnedCard\":true,\"tags\":[\"advisor\"],\"newPage\":true,\"viewIf\":{\"$code\":\"return ((Q['bohm_advisor'] || 0)===1);\"},\"options\":[{\"id\":\"@bohm.officer_corps\"},{\"id\":\"@bohm.defense_plan\"},{\"id\":\"@bohm.demob\"},{\"id\":\"@desk\",\"title\":\"Return to the desk\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"Vilmos Böhm\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"2 months until our advisors can act again. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"1 month until our advisors can act again. \",\"predicate\":1},\"\"]},{\"type\":\"paragraph\",\"content\":\"Vilmos Böhm is an organizer among the metalworkers and a member of the party executive. He is one of the few Social Democrats with an interest in military affairs.\"}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['advisor_timer'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['advisor_timer'] || 0)===1);\"}}]}},\"garami.organize\":{\"id\":\"garami.organize\",\"title\":\"Visit the local branches\",\"subtitle\":\"Build support for the right in the party.\",\"chooseIf\":{\"$code\":\"return ((Q['advisor_timer'] || 0) <= 0);\"},\"unavailableSubtitle\":\"Build support for the right in the party.\",\"onArrival\":[{\"$code\":\"Q['advisor_timer'] = 2;\\nQ['right_strength'] = (Q['right_strength'] || 0) + 10;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 5;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Garami spends the week visiting the district secretaries. Several agree to send reformist delegates to the next meeting.\",\"type\":\"paragraph\"}},\"garami\":{\"id\":\"garami\",\"type\":\"scene\",\"title\":\"Ernő Garami\",\"cardImage\":\"https://upload.wikimedia.org/wikipedia/commons/e/e0/Garami_Ern%C5%91_(Vajda_M._P%C3%A1l%2C_1913).jpg\",\"isPinnedCard\":true,\"tags\":[\"advisor\"],\"newPage\":true,\"viewIf\":{\"$code\":\"return ((Q['garami_advisor'] || 0)===1);\"},\"options\":[{\"id\":\"@garami.entente_contacts\"},{\"id\":\"@garami.legal_framework\"},{\"id\":\"@garami.organize\"},{\"id\":\"@desk\",\"title\":\"Return to the desk\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"Ernő Garami\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"2 months until our advisors can act again. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"1 month until our advisors can act again. \",\"predicate\":1},\"\"]},{\"type\":\"paragraph\",\"content\":\"Ernő Garami is the leader of the right wing of the party. He is a minister in the Károlyi government, and favors cooperation with the Entente and with the liberal parties.\"}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['advisor_timer'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['advisor_timer'] || 0)===1);\"}}]}},\"landler.strike\":{\"id\":\"landler.strike\",\"title\":\"Send Landler to the strike committee\",\"subtitle\":\"The men have asked for a lawyer to draw up their terms.\",\"chooseIf\":{\"$code\":\"return ((Q['advisor_timer'] || 0) <= 0);\"},\"unavailableSubtitle\":\"The men have asked for a lawyer to draw up their terms.\",\"onArrival\":[{\"$code\":\"Q['advisor_timer'] = 2;\\nQ['workers'] = (Q['workers'] || 0) + 2;\\nQ['left_strength'] = (Q['left_strength'] || 0) + 4;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 6;\\nQ['kmp'] = (Q['kmp'] || 0) - 1;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The company agrees to take back the dismissed men. The strikers vote to return to work over the objections of the Communist delegates.\",\"type\":\"paragraph\"}},\"landler\":{\"id\":\"landler\",\"type\":\"scene\",\"title\":\"Jenő Landler\",\"cardImage\":\"https://upload.wikimedia.org/wikipedia/commons/7/7b/Eugene-landler-comisario-hungr%C3%ADa--outlawsdiary00tormuoft.jpg\",\"isPinnedCard\":true,\"tags\":[\"advisor\"],\"newPage\":true,\"viewIf\":{\"$code\":\"return ((Q['landler_advisor'] || 0)===1);\"},\"options\":[{\"id\":\"@landler.food\"},{\"id\":\"@landler.rail\"},{\"id\":\"@landler.strike\"},{\"id\":\"@desk\",\"title\":\"Return to the desk\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"Jenő Landler\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"2 months until our advisors can act again. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"1 month until our advisors can act again. \",\"predicate\":1},\"\"]},{\"type\":\"paragraph\",\"content\":\"Jenő Landler defended the railwaymen after the strike of 1904. They still come to him for help.\"}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['advisor_timer'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['advisor_timer'] || 0)===1);\"}}]}},\"peidl.ballot\":{\"id\":\"peidl.ballot\",\"title\":\"Hold a union vote\",\"subtitle\":\"Peidl wants the members to elect their delegates by secret ballot.\",\"chooseIf\":{\"$code\":\"return ((Q['advisor_timer'] || 0) <= 0);\"},\"unavailableSubtitle\":\"Peidl wants the members to elect their delegates by secret ballot.\",\"onArrival\":[{\"$code\":\"Q['advisor_timer'] = 2;\\nQ['right_strength'] = (Q['right_strength'] || 0) + 7;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 8;\\nQ['kmp'] = (Q['kmp'] || 0) - 1;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 5;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The printers elect all of Peidl’s candidates. At the ironworks the Communists lose two seats and demand a recount.\",\"type\":\"paragraph\"}},\"peidl\":{\"id\":\"peidl\",\"type\":\"scene\",\"title\":\"Gyula Peidl\",\"cardImage\":\"https://upload.wikimedia.org/wikipedia/commons/e/ef/Gyula_Peidl_(cropped).jpg\",\"isPinnedCard\":true,\"tags\":[\"advisor\"],\"newPage\":true,\"viewIf\":{\"$code\":\"return ((Q['peidl_advisor'] || 0)===1);\"},\"options\":[{\"id\":\"@peidl.relief\"},{\"id\":\"@peidl.print\"},{\"id\":\"@peidl.ballot\"},{\"id\":\"@desk\",\"title\":\"Return to the desk\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"Gyula Peidl\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"2 months until our advisors can act again. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"1 month until our advisors can act again. \",\"predicate\":1},\"\"]},{\"type\":\"paragraph\",\"content\":\"Gyula Peidl trained as a typesetter. He ran the printers’ relief fund for years and knows most of the union secretaries in Budapest.\"}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['advisor_timer'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['advisor_timer'] || 0)===1);\"}}]}},\"kunfi.organize\":{\"id\":\"kunfi.organize\",\"title\":\"Organize the factory delegates\",\"subtitle\":\"Build support for the left in the party.\",\"chooseIf\":{\"$code\":\"return ((Q['advisor_timer'] || 0) <= 0);\"},\"unavailableSubtitle\":\"Build support for the left in the party.\",\"onArrival\":[{\"$code\":\"Q['advisor_timer'] = 2;\\nQ['left_strength'] = (Q['left_strength'] || 0) + 10;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 5;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Kunfi returns from the factory meetings with a list of delegates pledged to support the councils.\",\"type\":\"paragraph\"}},\"kunfi\":{\"id\":\"kunfi\",\"type\":\"scene\",\"title\":\"Zsigmond Kunfi\",\"cardImage\":\"https://upload.wikimedia.org/wikipedia/commons/8/83/Kunfi_Zsigmond_(Vajda_M._P%C3%A1l%2C_1913).jpg\",\"isPinnedCard\":true,\"tags\":[\"advisor\"],\"newPage\":true,\"viewIf\":{\"$code\":\"return ((Q['kunfi_advisor'] || 0)===1);\"},\"options\":[{\"id\":\"@kunfi.factory_tour\"},{\"id\":\"@kunfi.worker_schools\"},{\"id\":\"@kunfi.organize\"},{\"id\":\"@desk\",\"title\":\"Return to the desk\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"Zsigmond Kunfi\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"2 months until our advisors can act again. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"1 month until our advisors can act again. \",\"predicate\":1},\"\"]},{\"type\":\"paragraph\",\"content\":\"Zsigmond Kunfi is a former schoolteacher. Many factory delegates ask him to take their proposals to the party leadership.\"}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['advisor_timer'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['advisor_timer'] || 0)===1);\"}}]}},\"conclusion.danube\":{\"id\":\"conclusion.danube\",\"newPage\":true,\"options\":[{\"id\":\"@conclusion.report\",\"title\":\"Read the party report.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Three delegations\"},{\"type\":\"paragraph\",\"content\":\"The first joint congress of the councils of Budapest, Vienna and Košice opens in December 1923. Each delegation has arrived with a draft constitution. By Christmas we have agreed on a common railway tariff.\"}]},\"weltner.organize\":{\"id\":\"weltner.organize\",\"title\":\"Meet the shop stewards\",\"subtitle\":\"Build support for the center in the party.\",\"chooseIf\":{\"$code\":\"return ((Q['advisor_timer'] || 0) <= 0);\"},\"unavailableSubtitle\":\"Build support for the center in the party.\",\"onArrival\":[{\"$code\":\"Q['advisor_timer'] = 2;\\nQ['center_strength'] = (Q['center_strength'] || 0) + 10;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) - 5;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Weltner gets the smaller unions to agree on a joint slate. For once the printers and the metalworkers vote together.\",\"type\":\"paragraph\"}},\"weltner\":{\"id\":\"weltner\",\"type\":\"scene\",\"title\":\"Jakab Weltner\",\"cardImage\":\"https://upload.wikimedia.org/wikipedia/commons/4/43/Weltner_Jakab_(Vajda_M._P%C3%A1l%2C_1913).jpg\",\"isPinnedCard\":true,\"tags\":[\"advisor\"],\"newPage\":true,\"viewIf\":{\"$code\":\"return ((Q['weltner_advisor'] || 0)===1);\"},\"options\":[{\"id\":\"@weltner.party_line\"},{\"id\":\"@weltner.coordinate_coops\"},{\"id\":\"@weltner.organize\"},{\"id\":\"@desk\",\"title\":\"Return to the desk\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"Jakab Weltner\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"2 months until our advisors can act again. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"1 month until our advisors can act again. \",\"predicate\":1},\"\"]},{\"type\":\"paragraph\",\"content\":[\"Jakab Weltner is the editor of \",{\"type\":\"emphasis-1\",\"content\":\"Népszava\"},\", the party's daily newspaper, and one of the party's most respected figures.\"]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['advisor_timer'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['advisor_timer'] || 0)===1);\"}}]}},\"roster.remove_bohm\":{\"id\":\"roster.remove_bohm\",\"title\":\"Vilmos Böhm (center)\",\"subtitle\":\"The army and the defense of Budapest\",\"viewIf\":{\"$code\":\"return (((Q['bohm_advisor'] || 0)===1) && ((Q['candidates'] || 0) > 0));\"},\"onArrival\":[{\"$code\":\"Q.replacing = 'bohm';\"}],\"goTo\":[{\"id\":\"roster.pick\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"faction_crisis.let_go\":{\"id\":\"faction_crisis.let_go\",\"onArrival\":[{\"$code\":\"window.Caucus.leave(Q,Q.crisis_id);\\nQ.crisis_cooldown=3; Q.crisis=0;\"}],\"options\":[{\"id\":\"@tick\",\"title\":\"Continue\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[\"The \",{\"type\":\"conditional\",\"content\":\"Right \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Center \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"Left \",\"predicate\":2},\" leaves the party. \",{\"type\":\"conditional\",\"content\":\"The liberal papers accuse us of abandoning the Republic. The Entente prefers to deal with Garami. \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"Several unions leave as well, taking their dues and their bread supplies with them. \",\"predicate\":4},{\"type\":\"conditional\",\"content\":\"Many of our factory delegates join the Communists.\",\"predicate\":5}]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['crisis_id'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['crisis_id'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['crisis_id'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['crisis_id'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['crisis_id'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['crisis_id'] || 0)===3);\"}}]}},\"faction_crisis\":{\"id\":\"faction_crisis\",\"type\":\"scene\",\"title\":\"A party crisis\",\"newPage\":true,\"subtitle\":\"The executive meets in emergency session\",\"onArrival\":[{\"$code\":\"var fs = ['right', 'center', 'left'];\\nQ.crisis_faction = fs[Q.crisis - 1];\\nQ.crisis_id = Q.crisis;\"}],\"options\":[{\"id\":\"@faction_crisis.concede\",\"title\":\"Accept their demands.\"},{\"id\":\"@faction_crisis.compromise\",\"title\":\"Negotiate a compromise.\"},{\"id\":\"@faction_crisis.let_go\",\"title\":\"Let them leave.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"A party crisis\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Garami and Peidl want an agreement with the Entente and a parliamentary majority for our reforms. The Right is ready to form a party of its own. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The union secretaries say we never consult them. Leaders of the Center have asked their unions to vote on leaving the party. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"Landler wants the workers to run their own factories through elected councils. Several delegates on the Left are ready to join the Communists. \",\"predicate\":2},\"\"]},{\"type\":\"paragraph\",\"content\":\"Can we afford a split?\"}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['crisis'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['crisis'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['crisis'] || 0)===3);\"}}]}},\"final.sign\":{\"id\":\"final.sign\",\"onArrival\":[{\"$code\":\"Q['augustTreaty'] = 1;\\nQ['offerTerms'] = 0;\\nQ['ending'] = 1;\\nQ['rally'] = 0;\\nQ['army'] = 0;\"}],\"goTo\":[{\"id\":\"final.end_sdrep\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"bakery.p2\":{\"id\":\"bakery.p2\",\"onArrival\":[{\"$code\":\"Q.right_strength+=4; Q.legitimacy++; Q.sd_influence++; Q.center_dissent+=8;\\nwindow.Caucus.settle(Q);\"}],\"options\":[{\"id\":\"@resume_party\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The city kitchens now serve bread with the soup. The union secretaries object to giving away their flour.\",\"type\":\"paragraph\"}},\"bakery\":{\"id\":\"bakery\",\"type\":\"scene\",\"title\":\"Union bread rations\",\"newPage\":true,\"options\":[{\"id\":\"@bakery.p0\",\"title\":\"Include the unemployed and their families.\"},{\"id\":\"@bakery.p1\",\"title\":\"Give bread only to members who have paid their dues.\"},{\"id\":\"@bakery.p2\",\"title\":\"Give the municipal kitchens a share of the flour.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Union bread rations\"},{\"type\":\"paragraph\",\"content\":\"The bakers will supply bread to anyone with a union card. Many of our unemployed members can no longer pay their dues. Will we honor their cards?\"}]},\"opposition.act3\":{\"id\":\"opposition.act3\",\"onArrival\":[{\"$code\":\"window.Line.domestic(Q,3);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"opposition\":{\"id\":\"opposition\",\"type\":\"scene\",\"title\":\"A rival list\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/5/5b/N%C3%A9pszava_els%C5%91_sz%C3%A1ma_(1877._m%C3%A1jus_k%C3%B6zepe).jpg\",\"options\":[{\"id\":\"@opposition.act1\",\"title\":\"Admit their candidates and hold a secret ballot.\"},{\"id\":\"@opposition.act2\",\"title\":\"Offer to share the relief work with the unions.\"},{\"id\":\"@opposition.act3\",\"title\":\"Send the police to seize their ballots and supplies.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"A rival list\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Garami is touring our district branches. He wants a separate Social Democratic list and a secret ballot. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Peidl has called the Right to the Trades Hall. The printers want him to head a trade union government. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"Kunfi and the factory delegates who left with him want each workshop to nominate its own candidates. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"Landler has opened a union office at the Eastern Station. His railwaymen refuse to give troop trains priority. \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"Böhm and a group of officers who left with the Center intend to run against us. They want the soldiers to have a say in the next campaign. \",\"predicate\":4},{\"type\":\"conditional\",\"content\":\"Weltner has published the Center’s list. We know several of the candidates from the print shop at *Népszava*. \",\"predicate\":5},\"\"]},{\"type\":\"paragraph\",\"content\":\"The opposition is distributing food in the factory districts. Nominations close on Friday.\"}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['rival'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['rival'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['rival'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['rival'] || 0)===4);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['rival'] || 0)===5);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['rival'] || 0)===6);\"}}]}},\"delegates.p2\":{\"id\":\"delegates.p2\",\"onArrival\":[{\"$code\":\"Q.army+=2; Q.left_dissent+=18; Q.right_strength+=4; Q.workers--;\\nwindow.Caucus.settle(Q);\"}],\"options\":[{\"id\":\"@resume_party\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The freight cars leave on time. The men demand a vote on the next appointment.\",\"type\":\"paragraph\"}},\"delegates\":{\"id\":\"delegates\",\"type\":\"scene\",\"title\":\"Who appoints the foreman?\",\"newPage\":true,\"options\":[{\"id\":\"@delegates.p0\",\"title\":\"Uphold the workers’ vote.\"},{\"id\":\"@delegates.p1\",\"title\":\"Let the metalworkers’ union decide.\"},{\"id\":\"@delegates.p2\",\"title\":\"Keep him until the army gets its freight cars.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Who appoints the foreman?\"},{\"type\":\"paragraph\",\"content\":\"The men at the railway works have voted to dismiss their foreman, an old party member. He has brought us his letter of appointment. It bears our own seal.\"}]},\"roll.p2\":{\"id\":\"roll.p2\",\"onArrival\":[{\"$code\":\"Q.center_strength+=5; Q.order++; Q.sd_influence++; Q.right_dissent+=6;\\nwindow.Caucus.settle(Q);\"}],\"options\":[{\"id\":\"@resume_party\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The printers add the missing names to the rolls. The unions hear appeals until the polls open.\",\"type\":\"paragraph\"}},\"roll\":{\"id\":\"roll\",\"type\":\"scene\",\"title\":\"The voter rolls\",\"newPage\":true,\"options\":[{\"id\":\"@roll.p0\",\"title\":\"Postpone the election and check the rolls door to door.\"},{\"id\":\"@roll.p1\",\"title\":\"Hold the election with the present rolls.\"},{\"id\":\"@roll.p2\",\"title\":\"Let the unions hear appeals at the factory gates.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The voter rolls\"},{\"type\":\"paragraph\",\"content\":\"The reformists have obtained the city’s voter rolls. One district has more voters than residents. In another, hundreds of women from the munitions plants are barred from voting as “temporary residents.” The election date is already set.\"}]},\"leadership.block\":{\"id\":\"leadership.block\",\"onArrival\":[{\"$code\":\"window.Caucus.chair(Q,'block');\"}],\"options\":[{\"id\":\"@resume_party\",\"title\":\"Continue\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[\"We refuse to seat the new delegates and postpone the vote. The \",{\"type\":\"conditional\",\"content\":\"Right \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Center \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"Left \",\"predicate\":2},\" denounces the ruling.\"]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['contest'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['contest'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['contest'] || 0)===3);\"}}]}},\"leadership\":{\"id\":\"leadership\",\"type\":\"scene\",\"title\":\"A vote for the chair\",\"newPage\":true,\"options\":[{\"id\":\"@leadership.elect\",\"title\":\"Put their list to a vote.\"},{\"id\":\"@leadership.share\",\"title\":\"Propose a joint list and rotate the chair.\"},{\"id\":\"@leadership.block\",\"title\":\"Challenge the credentials of the new delegates.\"}],\"content\":{\"content\":[{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":[\"\",{\"type\":\"emphasis-2\",\"content\":\"The district secretaries\"},\" \"],\"predicate\":0},{\"type\":\"conditional\",\"content\":[\"\",{\"type\":\"emphasis-2\",\"content\":\"The union vote\"},\" \"],\"predicate\":1},{\"type\":\"conditional\",\"content\":[\"\",{\"type\":\"emphasis-2\",\"content\":\"The factory delegates\"},\" \"],\"predicate\":2},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The printers have endorsed the district secretaries’ list for the executive. The reformists want a vote today. \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"The printers have joined the metalworkers and railwaymen in backing Weltner’s list. \",\"predicate\":4},{\"type\":\"conditional\",\"content\":\"The factory delegates have drawn up their own list. The outgoing executive has lost its majority. \",\"predicate\":5},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Right \",\"predicate\":6},{\"type\":\"conditional\",\"content\":\"The Center \",\"predicate\":7},{\"type\":\"conditional\",\"content\":\"The Left \",\"predicate\":8},\" has the votes to lead \",{\"type\":\"conditional\",\"content\":\"the MSZDP delegation in the united party. \",\"predicate\":9},{\"type\":\"conditional\",\"content\":\"the MSZDP.\",\"predicate\":10}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['contest'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['contest'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['contest'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['contest'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['contest'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['contest'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['contest'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['contest'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['contest'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['chapter'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['chapter'] || 0) != 2);\"}}]}},\"walkout.split\":{\"id\":\"walkout.split\",\"onArrival\":[{\"$code\":\"window.Caucus.leave(Q,Q.fringe);\"}],\"options\":[{\"id\":\"@resume_party\",\"title\":\"Continue\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Right leaves. The liberals and the Entente now deal directly with the reformists. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The Center leaves. Several unions set up a separate committee to distribute bread. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"The Left leaves. Many factory delegates join the Communists.\",\"predicate\":2}]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['fringe'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['fringe'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['fringe'] || 0)===3);\"}}]}},\"walkout\":{\"id\":\"walkout\",\"type\":\"scene\",\"title\":\"A split in the party\",\"newPage\":true,\"options\":[{\"id\":\"@walkout.seats\",\"title\":\"Guarantee them seats on the executive.\"},{\"id\":\"@walkout.recall\",\"title\":\"Let the branches elect a new executive.\"},{\"id\":\"@walkout.split\",\"title\":\"Accept their resignations.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"A split in the party\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Right \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The Center \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"The Left \",\"predicate\":2},\" says it has too few seats on the executive.\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Several district secretaries are ready to set up a separate reformist party. \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"The union secretaries threaten to leave and take their members’ dues with them. \",\"predicate\":4},{\"type\":\"conditional\",\"content\":\"The factory delegates are voting on whether to break away.\",\"predicate\":5}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['fringe'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['fringe'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['fringe'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['fringe'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['fringe'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['fringe'] || 0)===3);\"}}]}},\"danube_congress.a2\":{\"id\":\"danube_congress.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"danube_congress\":{\"id\":\"danube_congress\",\"type\":\"scene\",\"title\":\"The Danube congress\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/d/db/Hung.rev.leaders.jpg\",\"options\":[{\"id\":\"@danube_congress.a0\",\"title\":\"Motion0\"},{\"id\":\"@danube_congress.a1\",\"title\":\"Motion1\"},{\"id\":\"@danube_congress.a2\",\"title\":\"Motion2\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The Danube congress\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"disputed_mandates.release\":{\"id\":\"disputed_mandates.release\",\"onArrival\":[{\"$code\":\"window.Line.mandates(Q,'release');\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"disputed_mandates\":{\"id\":\"disputed_mandates\",\"type\":\"scene\",\"title\":\"Disputed mandates\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/2/2e/Armed_workers_in_front_of_Andr%C3%A1ssy_94.jpg\",\"options\":[{\"id\":\"@disputed_mandates.ballot\",\"title\":\"Seat all the delegates and put the charter to a vote in each district.\"},{\"id\":\"@disputed_mandates.insist\",\"title\":\"Send reinforcements to keep our delegates in office.\"},{\"id\":\"@disputed_mandates.release\",\"title\":\"Withdraw our troops and let the councils leave.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Disputed mandates\"},{\"type\":\"paragraph\",\"content\":\"Several delegates owe their seats to our garrison commanders. The local unions say they never had a chance to vote on joining the federation.\"},{\"type\":\"paragraph\",\"content\":\"MandateText\"}]},\"federal_capital.a2\":{\"id\":\"federal_capital.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"federal_chair.a2\":{\"id\":\"federal_chair.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.elect(Q,2);\"}],\"goTo\":[{\"id\":\"federal_budget\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"federal_chair\":{\"id\":\"federal_chair\",\"type\":\"scene\",\"title\":\"The federal chair\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/2/23/19200719-lenin_bukharin_zinoviev_discussion_second_congress_of_comintern_moscow.jpg\",\"options\":[{\"id\":\"@federal_chair.a0\",\"title\":\"Motion0\"},{\"id\":\"@federal_chair.a1\",\"title\":\"Motion1\"},{\"id\":\"@federal_chair.a2\",\"title\":\"Motion2\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The federal chair\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"federal_budget.a2\":{\"id\":\"federal_budget.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"right_to_leave.a2\":{\"id\":\"right_to_leave.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"csepel.a2\":{\"id\":\"csepel.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"factory_elections.a2\":{\"id\":\"factory_elections.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"factory_elections\":{\"id\":\"factory_elections\",\"type\":\"scene\",\"title\":\"Factory elections\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/c/c0/Enemy_Activities_-_Miscellaneous_-_The_Hungarian_Revolution._Automobile_loaded_with_revolutionists_dashing_through_streets_of_Budapest_-_NARA_-_31480144_%28cropped%29.jpg\",\"options\":[{\"id\":\"@factory_elections.a0\",\"title\":\"Motion0\"},{\"id\":\"@factory_elections.a1\",\"title\":\"Motion1\"},{\"id\":\"@factory_elections.a2\",\"title\":\"Motion2\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Factory elections\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"medical_supplies.a2\":{\"id\":\"medical_supplies.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"medical_supplies\":{\"id\":\"medical_supplies\",\"type\":\"scene\",\"title\":\"Supplies for the hospitals\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/6/67/Ganz_engine_Valtellina.jpg\",\"options\":[{\"id\":\"@medical_supplies.a0\",\"title\":\"Motion0\"},{\"id\":\"@medical_supplies.a1\",\"title\":\"Motion1\"},{\"id\":\"@medical_supplies.a2\",\"title\":\"Motion2\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Supplies for the hospitals\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"occupation_costs.a2\":{\"id\":\"occupation_costs.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"mezohegyes.a2\":{\"id\":\"mezohegyes.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"mezohegyes\":{\"id\":\"mezohegyes\",\"type\":\"scene\",\"title\":\"The estate at Mezőhegyes\",\"newPage\":true,\"faceImage\":\"https://www.marxists.org/subject/art/posters/hungary/take-it.jpg\",\"options\":[{\"id\":\"@mezohegyes.a0\",\"title\":\"Motion0\"},{\"id\":\"@mezohegyes.a1\",\"title\":\"Motion1\"},{\"id\":\"@mezohegyes.a2\",\"title\":\"Motion2\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The estate at Mezőhegyes\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"veterans.a2\":{\"id\":\"veterans.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"veterans\":{\"id\":\"veterans\",\"type\":\"scene\",\"title\":\"Back pay for the veterans\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/7/7a/RomanianSoldiersFeedingCiviliansInBudapest.jpg\",\"options\":[{\"id\":\"@veterans.a0\",\"title\":\"Motion0\"},{\"id\":\"@veterans.a1\",\"title\":\"Motion1\"},{\"id\":\"@veterans.a2\",\"title\":\"Motion2\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Back pay for the veterans\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"winter_timetable.a2\":{\"id\":\"winter_timetable.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"winter_timetable\":{\"id\":\"winter_timetable\",\"type\":\"scene\",\"title\":\"The winter timetable\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/5/5c/M%C3%A1v_Class_601_1914.jpg\",\"options\":[{\"id\":\"@winter_timetable.a0\",\"title\":\"Motion0\"},{\"id\":\"@winter_timetable.a1\",\"title\":\"Motion1\"},{\"id\":\"@winter_timetable.a2\",\"title\":\"Motion2\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The winter timetable\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"railstrike.act3\":{\"id\":\"railstrike.act3\",\"chooseIf\":{\"$code\":\"return ((Q['r'] || 0) > 0);\"},\"unavailableSubtitle\":\"The garrison has gone to the front.\",\"onArrival\":[{\"$code\":\"window.Line.domestic(Q,3);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"peasant_congress.seed\":{\"id\":\"peasant_congress.seed\",\"viewIf\":{\"$code\":\"return ((Q['land'] || 0)===1);\"},\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['peasants'] = (Q['peasants'] || 0) + 2;\\nQ['order'] = (Q['order'] || 0) - 1;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We have sent seed to the new smallholders, though arranging deliveries has strained the district offices.\",\"type\":\"paragraph\"}},\"czech_terms.decline\":{\"id\":\"czech_terms.decline\",\"onArrival\":[{\"$code\":\"window.Line.delegate(Q,'cz','decline');\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"czech_terms\":{\"id\":\"czech_terms\",\"type\":\"scene\",\"title\":\"The Brno workshops\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/9/97/Brno%2C_vozovna_Pis%C3%A1rky_a_motorov%C3%BD_v%C5%AFz_%C4%8D._18_(1900).jpg\",\"options\":[{\"id\":\"@czech_terms.admit\",\"title\":\"Send the flour and sign on the railwaymen’s terms.\"},{\"id\":\"@czech_terms.force\",\"title\":\"Sign the charter with the army’s delegates.\"},{\"id\":\"@czech_terms.decline\",\"title\":\"Break off the talks at Brno.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The Brno workshops\"},{\"type\":\"paragraph\",\"content\":\"At the talks in Brno, the railwaymen offer to repair our engines if we send flour for the crews. Their terms for joining the federation are an elected board at the works and union control of the timetable.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The army has sent a delegation of its own to Brno. The fitters refuse to meet them. \",\"predicate\":0},\" \",{\"type\":\"conditional\",\"content\":\"Prague has also asked us to give the suspended delegates their seats back.\",\"predicate\":1}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cz'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cuts'] || 0) > 0);\"}}]}},\"austrian_terms.decline\":{\"id\":\"austrian_terms.decline\",\"onArrival\":[{\"$code\":\"window.Line.delegate(Q,'at','decline');\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"austrian_terms\":{\"id\":\"austrian_terms\",\"type\":\"scene\",\"title\":\"The Vienna ballot\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/b/bc/19061219_wien_rathaus.jpg\",\"options\":[{\"id\":\"@austrian_terms.admit\",\"title\":\"Hold the elections and admit Austria.\"},{\"id\":\"@austrian_terms.force\",\"title\":\"Accept the commandant’s list and sign with his delegates.\"},{\"id\":\"@austrian_terms.decline\",\"title\":\"Leave Austria out of the federation.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The Vienna ballot\"},{\"type\":\"paragraph\",\"content\":\"Vienna insists on a secret ballot in the factories before Austria signs the charter. A few of our delegates have told us in private that they might lose their seats.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Our commandant in Vienna has already picked the men he means to send. \",\"predicate\":0},\" \",{\"type\":\"conditional\",\"content\":\"Vienna also insists that we seat the suspended delegates.\",\"predicate\":1}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['at'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cuts'] || 0) > 0);\"}}]}},\"kladno_strike.a2\":{\"id\":\"kladno_strike.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"kladno_strike\":{\"id\":\"kladno_strike\",\"type\":\"scene\",\"title\":\"The People’s House\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/b/b9/Cseh_L%C3%A9gi%C3%B3_-_Vencel_t%C3%A9r%2C_Pr%C3%A1ga_-_1918._december_21.png\",\"options\":[{\"id\":\"@kladno_strike.a0\",\"title\":\"Motion0\"},{\"id\":\"@kladno_strike.a1\",\"title\":\"Motion1\"},{\"id\":\"@kladno_strike.a2\",\"title\":\"Motion2\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The People’s House\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"rent_strike.a2\":{\"id\":\"rent_strike.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"general_strike.a2\":{\"id\":\"general_strike.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"general_strike\":{\"id\":\"general_strike\",\"type\":\"scene\",\"title\":\"The Romanian general strike\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/a/a4/Nicolae_Ionescu_-_Victory_Avenue_in_1923%2C_Sunday_at_noon.jpg\",\"options\":[{\"id\":\"@general_strike.a0\",\"title\":\"Motion0\"},{\"id\":\"@general_strike.a1\",\"title\":\"Motion1\"},{\"id\":\"@general_strike.a2\",\"title\":\"Motion2\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The Romanian general strike\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"slovak_terms.decline\":{\"id\":\"slovak_terms.decline\",\"onArrival\":[{\"$code\":\"window.Line.delegate(Q,'sk','decline');\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"slovak_terms\":{\"id\":\"slovak_terms\",\"type\":\"scene\",\"title\":\"Orders from Košice\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/6/61/Kassa_-_R%C3%A1k%C3%B3czi_%C3%BAt_1899.jpg\",\"options\":[{\"id\":\"@slovak_terms.admit\",\"title\":\"Let Košice command the guards and admit Slovakia.\"},{\"id\":\"@slovak_terms.force\",\"title\":\"Let the commander choose delegates who will sign our draft.\"},{\"id\":\"@slovak_terms.decline\",\"title\":\"Leave Slovakia outside the federation.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"Orders from Košice\"},{\"type\":\"paragraph\",\"content\":\"Our draft charter gives the joint army command of all frontier posts. The Slovak delegates have crossed out that clause. They will sign if the guards in Slovakia take orders from Košice.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The commander of our garrison offers to replace the Slovak delegates. \",\"predicate\":0},\" \",{\"type\":\"conditional\",\"content\":\"Košice also asks us to lift the suspensions.\",\"predicate\":1}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['sk'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cuts'] || 0) > 0);\"}}]}},\"border_offices.repair\":{\"id\":\"border_offices.repair\",\"viewIf\":{\"$code\":\"return ((Q['partium'] || 0)===2);\"},\"onArrival\":[{\"$code\":\"window.Line.borderOffice(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"cluj_land.defer\":{\"id\":\"cluj_land.defer\",\"onArrival\":[{\"$code\":\"Q['local_land'] = 3;\"}],\"goTo\":[{\"id\":\"predeal\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"cluj_land\":{\"id\":\"cluj_land\",\"type\":\"scene\",\"title\":\"The estates outside Cluj\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/f/fc/Cluj_la_1930%2C_Vedere_Aeriana.jpg\",\"options\":[{\"id\":\"@cluj_land.plots\",\"title\":\"Give each family a deed to its plot.\"},{\"id\":\"@cluj_land.board\",\"title\":\"Keep the estates together under elected village boards.\"},{\"id\":\"@cluj_land.defer\",\"title\":\"Leave the claims to the district court.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The estates outside Cluj\"},{\"type\":\"paragraph\",\"content\":\"The tenants have occupied several estates outside Cluj. Some have already marked out their own plots. Others would rather work the land together and share the machinery.\"}]},\"romanian_terms.decline\":{\"id\":\"romanian_terms.decline\",\"onArrival\":[{\"$code\":\"window.Line.delegate(Q,'ro','decline');\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"romanian_terms\":{\"id\":\"romanian_terms\",\"type\":\"scene\",\"title\":\"The wheat market\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/4/4b/Calea_Victoriei_around_1900.jpg\",\"options\":[{\"id\":\"@romanian_terms.admit\",\"title\":\"Return the seed and admit Romania on these terms.\"},{\"id\":\"@romanian_terms.force\",\"title\":\"Have our officers choose the Romanian signatories.\"},{\"id\":\"@romanian_terms.decline\",\"title\":\"Reject the agreement.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The wheat market\"},{\"type\":\"paragraph\",\"content\":\"The village delegates at Bucharest have agreed to join the federation if the charter guarantees the farmers their land and the right to set their own price for wheat. Before they sign, we must return the seed our army took.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Our officers say they can find men in Bucharest who will sign today. \",\"predicate\":0},\" \",{\"type\":\"conditional\",\"content\":\"The village delegates also insist that we lift the suspensions.\",\"predicate\":1}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['ro'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cuts'] || 0) > 0);\"}}]}},\"cluj_press.a2\":{\"id\":\"cluj_press.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"romanian_fields.seize\":{\"id\":\"romanian_fields.seize\",\"onArrival\":[{\"$code\":\"window.Line.fields(Q,3);\"}],\"goTo\":[{\"id\":\"iasi\",\"predicate\":{\"$code\":\"return ((Q['ro'] || 0) >= 2);\"}},{\"id\":\"danube_route\",\"predicate\":{\"$code\":\"return ((Q['ro'] || 0) < 2);\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"romanian_fields\":{\"id\":\"romanian_fields\",\"type\":\"scene\",\"title\":\"The harvest in Wallachia\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/2/24/Nicolae_Ionescu_-_Central_Market%2C_1926.jpg\",\"options\":[{\"id\":\"@romanian_fields.plots\",\"title\":\"Help the tenants get their deeds and send them seed.\"},{\"id\":\"@romanian_fields.villages\",\"title\":\"Let the villages elect a board to work each estate.\"},{\"id\":\"@romanian_fields.seize\",\"title\":\"Send our own officers to collect the grain.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The harvest in Wallachia\"},{\"type\":\"paragraph\",\"content\":\"A landlord’s agent has come back to an estate near Ploiești with an escort of soldiers. He means to collect the rent in wheat. The tenants have asked the Romanian council for deeds to the fields they farm.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Our Nationalists want Hungarian officers to take charge of the harvest. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The villagers have stopped bringing wheat to the station.\",\"predicate\":1}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['national'] || 0) >= 25);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['ro'] || 0)===2);\"}}]}},\"transylvanian_delegation.romania\":{\"id\":\"transylvanian_delegation.romania\",\"viewIf\":{\"$code\":\"return window.Line.canTransfer(Q);\"},\"onArrival\":[{\"$code\":\"window.Line.talks(Q,3);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"slovak_council.a2\":{\"id\":\"slovak_council.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"slovak_council\":{\"id\":\"slovak_council\",\"type\":\"scene\",\"title\":\"The school at Košice\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/5/5c/Czecho-Slovakia_by_Peace_Terms_in_1920.jpg\",\"options\":[{\"id\":\"@slovak_council.a0\",\"title\":\"Motion0\"},{\"id\":\"@slovak_council.a1\",\"title\":\"Motion1\"},{\"id\":\"@slovak_council.a2\",\"title\":\"Motion2\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The school at Košice\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"e_armistice.belgrade\":{\"id\":\"e_armistice.belgrade\",\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['entente'] = (Q['entente'] || 0) + 1;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) - 1;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) - 3;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Our delegation is kept waiting in Belgrade for several days, and gets no promises about the borders. The Entente command does agree to deal with us. The newspapers on the right call the delegation \\\"the men who accepted defeat\\\".\",\"type\":\"paragraph\"}},\"e_armistice\":{\"id\":\"e_armistice\",\"type\":\"scene\",\"title\":\"The Belgrade Armistice\",\"faceImage\":\"https://www.marxists.org/subject/art/posters/hungary/scoundrels.jpg\",\"subtitle\":\"The army is going home\",\"newPage\":true,\"options\":[{\"id\":\"@e_armistice.demob\",\"title\":\"Support the demobilization, and rely on President Wilson's promise of self-determination.\"},{\"id\":\"@e_armistice.guard\",\"title\":\"Form a workers' militia from the union guards, a \\\"Red Guard\\\".\"},{\"id\":\"@e_armistice.belgrade\",\"title\":\"Send a delegation to the Entente command in Belgrade to ask for the borders to be settled.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The Belgrade Armistice\"},{\"type\":\"paragraph\",\"content\":\"On November 13, a delegation from the Károlyi government signs an armistice in Belgrade with the French general Franchet d'Espèrey. Serbian and Czechoslovak troops move into the territories behind the armistice lines, and a Romanian army is preparing to enter Transylvania. The war minister, Béla Linder, has said publicly that he never wants to see a soldier again.\"},{\"type\":\"paragraph\",\"content\":\"The soldiers are going home. The army that held the front has shrunk to a few thousand men in a matter of weeks, and there is nobody to guard the borders.\"}]},\"e_aster.strike\":{\"id\":\"e_aster.strike\",\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['workers'] = (Q['workers'] || 0) + 2;\\nQ['order'] = (Q['order'] || 0) - 1;\\nQ['kmp'] = (Q['kmp'] || 0) + 1;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) - 1;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 10;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) + 4;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 6;\\nQ['left_strength'] = (Q['left_strength'] || 0) + 3;\\nQ['right_strength'] = (Q['right_strength'] || 0) - 3;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We call a general strike, and workers' and soldiers' councils form in the factories and barracks. Many of them are organized by men who have returned from Russian captivity. The government blames us for the disorder. The Right wants us to call off the strike.\",\"type\":\"paragraph\"}},\"e_aster\":{\"id\":\"e_aster\",\"type\":\"scene\",\"title\":\"The Aster Revolution\",\"faceImage\":\"https://www.marxists.org/subject/art/posters/hungary/goodbye.jpg\",\"subtitle\":\"Revolution in Budapest\",\"newPage\":true,\"options\":[{\"id\":\"@e_aster.republic\",\"title\":\"Demand that the Council proclaim a republic.\"},{\"id\":\"@e_aster.council\",\"title\":\"Enter Károlyi's government, and leave the question of the monarchy for later.\"},{\"id\":\"@e_aster.strike\",\"title\":\"Call a general strike, and organize workers' and soldiers' councils in the factories and barracks.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The Aster Revolution\"},{\"type\":\"paragraph\",\"content\":\"On October 28, a demonstration in Budapest ends in a clash with the police. Over the next three days the soldiers of the garrison join the demonstrators and occupy the telephone exchange, the railway stations and the military headquarters. Many of them wear asters in their caps. On October 31, soldiers shoot the former prime minister, István Tisza, and King Charles appoints Count Mihály Károlyi as prime minister.\"},{\"type\":\"paragraph\",\"content\":\"Károlyi leads the Hungarian National Council, which includes his own party, the Radicals, and us. The Council has demanded an end to the war and independence from Austria. It has not said what it intends to do about the king.\"}]},\"e_kmp.coopt\":{\"id\":\"e_kmp.coopt\",\"chooseIf\":{\"$code\":\"return ((Q['left_strength'] || 0) >= 25);\"},\"unavailableSubtitle\":\"The Left lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['kmp'] = (Q['kmp'] || 0) + 2;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['entente'] = (Q['entente'] || 0) - 1;\\nQ['kun_policy'] = 0;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 12;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 6;\\nQ['left_strength'] = (Q['left_strength'] || 0) + 3;\\nQ['right_strength'] = (Q['right_strength'] || 0) - 2;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The city takes on some of the unemployed for public works. At their first union meeting a Communist speaks from our platform, much to Garami’s disgust.\",\"type\":\"paragraph\"}},\"e_kmp\":{\"id\":\"e_kmp\",\"type\":\"scene\",\"title\":\"The Communists\",\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/0/0d/Kun_B%C3%A9la_(Jelfy_Gyula%2C_1919).jpg\",\"subtitle\":\"A new party on our left\",\"newPage\":true,\"options\":[{\"id\":\"@e_kmp.debate\",\"title\":\"Debate the Communists in the union meetings.\"},{\"id\":\"@e_kmp.suppress\",\"title\":\"Ask the police to restrict their meetings and their newspaper.\"},{\"id\":\"@e_kmp.coopt\",\"title\":\"Give the unemployed jobs on public works projects, and let the Communists speak at union meetings.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The Communist Party\"},{\"type\":\"paragraph\",\"content\":[\"On November 24, the Communist Party of Hungary (KMP) is founded in Budapest. Its leader is Béla Kun, a former journalist who spent the war in Russian captivity and joined the Bolsheviks there. He returned with several hundred other former prisoners of war. Their newspaper, \",{\"type\":\"emphasis-1\",\"content\":\"Vörös Újság\"},\", starts publication in December.\"]},{\"type\":\"paragraph\",\"content\":\"The Communists are recruiting among the unemployed, disabled veterans and soldiers coming home from the front. Few of them belong to our unions.\"}]},\"transylvanian_question.enter_cluj\":{\"id\":\"transylvanian_question.enter_cluj\",\"onArrival\":[{\"$code\":\"Q.detachment=0; window.Line.order(Q,1);\"}],\"goTo\":[{\"id\":\"cluj_land\",\"predicate\":{\"$code\":\"return ((Q['ended'] || 0)===0);\"}},{\"id\":\"danube_route\",\"predicate\":{\"$code\":\"return ((Q['ended'] || 0)===1);\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"e_land.delay\":{\"id\":\"e_land.delay\",\"chooseIf\":{\"$code\":\"return ((Q['right_strength'] || 0) >= 25);\"},\"unavailableSubtitle\":\"The Right lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 1;\\nQ['peasants'] = (Q['peasants'] || 0) - 1;\\nQ['land'] = 0;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 3;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 4;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We leave the question to the Constituent Assembly. With spring sowing only a few weeks away, the peasants still don’t know whose land they will be working.\",\"type\":\"paragraph\"}},\"e_land\":{\"id\":\"e_land\",\"type\":\"scene\",\"title\":\"The Land Question\",\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/7/74/K%C3%A1rolyi_Mih%C3%A1ly.jpg\",\"subtitle\":\"The estates\",\"newPage\":true,\"options\":[{\"id\":\"@e_land.distribute\",\"title\":\"Break up the large estates and give the land to the peasants.\"},{\"id\":\"@e_land.coop\",\"title\":\"Keep the large estates together, and turn them into cooperatives and state farms.\"},{\"id\":\"@e_land.delay\",\"title\":\"Postpone the decision until the Constituent Assembly meets.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The Land Question\"},{\"type\":\"paragraph\",\"content\":\"In January, Károlyi becomes President of the Republic, and Dénes Berinkey forms a new government. The peasants want land, and the agricultural laborers on the large estates want to be paid. A great deal of the land is not being planted. Most of it belongs to a small number of aristocratic families and to the Catholic Church.\"},{\"type\":\"paragraph\",\"content\":\"Károlyi has said that he will divide his own estate at Kápolna. The government has not decided what to do with the rest. Within our party, some want to give the land to the peasants, and others want to keep the large estates intact as cooperatives.\"}]},\"e_hunger.crack_communists\":{\"id\":\"e_hunger.crack_communists\",\"onArrival\":[{\"$code\":\"Q['legitimacy'] = (Q['legitimacy'] || 0) + 1;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 2;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We publish a statement blaming the Communists for the violence. The Károlyi government and the liberal press quote it approvingly.\",\"type\":\"paragraph\"}},\"v_decrees.landcall\":{\"id\":\"v_decrees.landcall\",\"viewIf\":{\"$code\":\"return ((Q['land'] || 0)===0);\"},\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['peasants'] = (Q['peasants'] || 0) + 2;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) + 1;\\nQ['kmp'] = (Q['kmp'] || 0) - 1;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 6;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 3;\"}],\"options\":[{\"id\":\"@local_election\",\"title\":\"Turn to the council elections.\"}],\"content\":{\"content\":\"The peasant delegates back us. In the Council the Communists ask how we propose to build socialism on small private farms.\",\"type\":\"paragraph\"}},\"e_vix.unconditional\":{\"id\":\"e_vix.unconditional\",\"chooseIf\":{\"$code\":\"return ((((Q['left_strength'] || 0) >= 35) && ((Q['left_strength'] || 0) > (Q['right_strength'] || 0))) && ((Q['left_strength'] || 0) > (Q['center_strength'] || 0)));\"},\"unavailableSubtitle\":\"The Left needs more support and must lead the party.\",\"onArrival\":[{\"$code\":\"Q.path = 3;\\nQ.path_sd = 0;\\nQ.sd_influence = 2;\\nQ.army += 2;\\nQ.workers += 1;\\nQ.entente -= 2;\\nQ.legitimacy -= 1;\\nQ.right_dissent += 20;\\nQ.center_dissent += 8;\\nQ.left_dissent -= 10;\\nQ.left_strength += 5;\\nQ.right_strength -= 4;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":[{\"type\":\"paragraph\",\"content\":\"On March 21, the merger agreement is only a few lines long. The Hungarian Soviet Republic is proclaimed, and the prison where Kun and the other Communists are held becomes a cabinet room within a few hours. We have several seats on the Governing Council.\"},{\"type\":\"paragraph\",\"content\":\"We begin recruiting for a Red Army and ask Russia for help. The Entente has stopped talking to us. Garami and the right wing of the party say that they will not take part in it.\"}]},\"june_congress.kun\":{\"id\":\"june_congress.kun\",\"onArrival\":[{\"$code\":\"window.Ballot.chair(Q,3);\"}],\"options\":[{\"id\":\"@v_summer\",\"title\":\"Hear the news from the military academy.\"}],\"content\":{\"content\":\"Kun’s supporters take charge of the executive. The first order they sign gives the army priority on the railways. Our commissars are to see that it goes through.\",\"type\":\"paragraph\"}},\"june_congress\":{\"id\":\"june_congress\",\"type\":\"scene\",\"title\":\"The Congress of Councils\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/6/62/Parlamento-budapest--outlawsdiary00tormuoft.jpg\",\"onArrival\":[{\"$code\":\"window.Ballot.congress(Q);\"}],\"options\":[{\"id\":\"@june_congress.union\",\"title\":\"Elect an executive led by the unions.\"},{\"id\":\"@june_congress.share\",\"title\":\"Divide the commissariats between the two groups.\"},{\"id\":\"@june_congress.kun\",\"title\":\"Give Kun the executive. Keep our men at the War Commissariat.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The Congress of Councils\"},{\"type\":\"paragraph\",\"content\":[\"On June 14 the delegates take their seats in Parliament. The unions have counted the votes for the new executive. For every hundred delegates, \",{\"type\":\"insert\",\"insert\":0},\" back us and \",{\"type\":\"insert\",\"insert\":1},\" back Kun.\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"We can elect the executive on our own. Kun offers to keep the Communists in the government if we share the appointments. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"The two lists have exactly the same support. Neither side can elect a chairman. \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"Kun has the votes. He still needs the railwaymen to move troops, and their delegates have offered to bargain for us.\",\"predicate\":4}]}],\"stateDependencies\":[{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['unionDelegates'] || 0);\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['kunDelegates'] || 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['unionDelegates'] || 0) > 50);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['unionDelegates'] || 0)===50);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['unionDelegates'] || 0) < 50);\"}}]}},\"v_summer.prepare_tu\":{\"id\":\"v_summer.prepare_tu\",\"chooseIf\":{\"$code\":\"return ((Q['center_strength'] || 0) >= 25);\"},\"unavailableSubtitle\":\"The Center lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['trade_union_gov'] = 1;\\nQ['kmp'] = (Q['kmp'] || 0) - 1;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) - 5;\\nQ['center_strength'] = (Q['center_strength'] || 0) + 2;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 2;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Union leaders prepare a list of men who can take over the administration if the Council collapses.\",\"type\":\"paragraph\"}},\"v_summer\":{\"id\":\"v_summer\",\"type\":\"scene\",\"title\":\"Summer\",\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/4/49/Miklos_Horthy_in_Budapest_in_1919.png\",\"subtitle\":\"Counter-revolution\",\"newPage\":true,\"options\":[{\"id\":\"@v_summer.harsh\",\"title\":\"Crack down hard on the counter-revolution.\"},{\"id\":\"@v_summer.mod\",\"title\":\"Declare an amnesty, and limit the powers of the tribunals.\"},{\"id\":\"@v_summer.prepare_tu\",\"title\":\"Prepare a trade union government to take over if the Council falls.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Summer\"},{\"type\":\"paragraph\",\"content\":\"On June 23, the Soviet Republic adopts a constitution. The next day, cadets of the Ludovika Academy rise in Budapest, and the uprising is put down. Most of the villages are hostile to the Council. Shortages, paper money and the black market make everyday life difficult.\"},{\"type\":\"paragraph\",\"content\":\"At the next meeting our delegates demand a vote on the arrests.\"}]},\"local_election.joint\":{\"id\":\"local_election.joint\",\"onArrival\":[{\"$code\":\"window.Ballot.local(Q,3);\"}],\"goTo\":[{\"id\":\"local_election.returns\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"v_july.flee\":{\"id\":\"v_july.flee\",\"onArrival\":[{\"$code\":\"Q['stance'] = 4;\\nQ['exile_prep'] = 1;\\nQ['workers'] = (Q['workers'] || 0) - 1;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) - 3;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We prepare funds, papers and routes to Vienna in secret.\",\"type\":\"paragraph\"}},\"v_july\":{\"id\":\"v_july\",\"type\":\"scene\",\"title\":\"The Collapse\",\"faceImage\":\"https://www.marxists.org/subject/art/posters/hungary/red-soldiers-advance-2.jpg\",\"subtitle\":\"The Tisza front breaks\",\"newPage\":true,\"options\":[{\"id\":\"@v_july.resist\",\"title\":\"Keep fighting, and defend the city.\"},{\"id\":\"@v_july.resign\",\"title\":\"Let the Council government resign, and hand power to a trade union government.\"},{\"id\":\"@v_july.flee\",\"title\":\"Move the party to Vienna and underground in an organized way.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The Tisza Is Crossed\"},{\"type\":\"paragraph\",\"content\":\"Our offensive across the Tisza began on July 20. Within days our troops were back on the west bank. The Romanians have now crossed in pursuit. Soldiers are leaving the front. The Governing Council meets in Budapest.\"}]},\"v_front.clemenceau\":{\"id\":\"v_front.clemenceau\",\"chooseIf\":{\"$code\":\"return ((Q['right_strength'] || 0) >= 25);\"},\"unavailableSubtitle\":\"The Right lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['entente'] = (Q['entente'] || 0) + 1;\\nQ['army'] = (Q['army'] || 0) - 2;\\nQ['workers'] = (Q['workers'] || 0) - 1;\\nQ['north'] = 0;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 10;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 3;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We order the army to withdraw from Slovakia. The soldiers are angry, and morale falls sharply. It is not clear whether the Romanians will withdraw from the Tisza as promised. The left wing of the party calls it a betrayal.\",\"type\":\"paragraph\"}},\"v_front\":{\"id\":\"v_front\",\"type\":\"scene\",\"title\":\"The Fronts\",\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/7/71/Fegyverbe!.png\",\"subtitle\":\"The Red Army\",\"newPage\":true,\"options\":[{\"id\":\"@v_front.north\",\"title\":\"Continue the northern campaign.\"},{\"id\":\"@v_front.hold\",\"title\":\"Stay on the defensive, and keep negotiating with the Entente.\"},{\"id\":\"@v_front.clemenceau\",\"title\":\"Accept Clemenceau's condition, and withdraw from Slovakia.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The Red Army\"},{\"type\":\"paragraph\",\"content\":\"The Romanian and Czechoslovak armies are pressing on Hungary. War Commissar Vilmos Böhm has recruited union guards and former army officers into the Red Army. At the end of May, the northern campaign begins. Hungarian troops push the Czechoslovak army back, and in June the Slovak Soviet Republic is proclaimed.\"},{\"type\":\"paragraph\",\"content\":\"On June 13, a note arrives from French Prime Minister Clemenceau. If the Hungarian army withdraws from Slovakia, the Romanians will also withdraw from the Tisza.\"}]},\"army_bill.accept\":{\"id\":\"army_bill.accept\",\"viewIf\":{\"$code\":\"return ((Q['cabinet'] || 0) != 6);\"},\"chooseIf\":{\"$code\":\"return !Q.augustTreaty;\"},\"unavailableSubtitle\":\"We agreed to disband these units under the August armistice.\",\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,3,2);\"}],\"options\":[{\"id\":\"@tenancy\",\"title\":\"Continue\"}],\"content\":{\"content\":[{\"type\":\"paragraph\",\"content\":\"The National Army takes over the southern garrisons. Several of our branch secretaries cross the Tisza to sleep at night.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Communist ministers resign as the first troop train leaves Szeged. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"We lose the confidence vote and go into opposition. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"We have enough seats to carry on alone.\",\"predicate\":2}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['redBreak'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['redBreak'] || 0)===3) && ((Q['cabinet'] || 0)===6));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['redBreak'] || 0)===3) && ((Q['cabinet'] || 0)===1));\"}}]}},\"assembly_vote.radicals\":{\"id\":\"assembly_vote.radicals\",\"viewIf\":{\"$code\":\"return ((Q['majority'] || 0)===0);\"},\"chooseIf\":{\"$code\":\"return (((Q['radSeats'] || 0) >= 101) && ((Q['radicalRefusal'] || 0)===0));\"},\"unavailableSubtitle\":{\"content\":[{\"type\":\"conditional\",\"content\":\"We lack a majority. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The Radicals refuse to serve after we struck the lodgers off the rolls.\",\"predicate\":1}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['radSeats'] || 0) < 101);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['radSeats'] || 0) >= 101);\"}}]},\"onArrival\":[{\"$code\":\"Q['talks'] = 2;\"}],\"goTo\":[{\"id\":\"assembly_vote.talks_table\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"campaign_vote.town\":{\"id\":\"campaign_vote.town\",\"onArrival\":[{\"$code\":\"window.Ballot.count(Q,1919,3);\"}],\"goTo\":[{\"id\":\"assembly_vote\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"campaign_vote\":{\"id\":\"campaign_vote\",\"type\":\"scene\",\"title\":\"The first campaign\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/f/fb/19091228_budapest_parlament.jpg\",\"onArrival\":[{\"$code\":\"window.Ballot.open(Q);\"}],\"options\":[{\"id\":\"@campaign_vote.factory\",\"title\":\"Hold meetings at the factory gates.\"},{\"id\":\"@campaign_vote.rural\",\"title\":\"Tour the villages with the farm workers.\"},{\"id\":\"@campaign_vote.town\",\"title\":\"Send our speakers to the county towns.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The first campaign\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"In the market towns we can hardly get a meeting under way before someone asks who signed away Transylvania. We have had to borrow to pay the men we sent home. \",\"predicate\":0},\"\"]},{\"type\":\"paragraph\",\"content\":\"For the first time most of the men and women at our meetings have a vote. The county branches have asked for every speaker we can spare. The Budapest unions want them for the factories.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Smallholders claim the credit for dividing the estates. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"On the estates the Smallholders are promising each family a plot if they win. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"Károlyi has divided his own estate. The other landowners are waiting for the Assembly to meet. \",\"predicate\":3},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Communists have called off their boycott and put up candidates in the industrial districts. \",\"predicate\":4},{\"type\":\"conditional\",\"content\":\"The Communist Party is still banned. Its candidates have been refused registration. \",\"predicate\":5},{\"type\":\"conditional\",\"content\":\"The moderate Communists are sharing our platforms in Budapest. Kun’s men are running against us. \",\"predicate\":6},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The farm workers’ union has offered us the use of its branch halls. \",\"predicate\":7},{\"type\":\"conditional\",\"content\":\"The shop stewards who won the eight-hour day have agreed to speak for us.\",\"predicate\":8}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['augustTreaty'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['mayPolicy'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['mayPolicy'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['mayPolicy'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['ruralBranch'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['hours'] || 0)===1);\"}}]}},\"electoral_roll.clerks\":{\"id\":\"electoral_roll.clerks\",\"viewIf\":{\"$code\":\"return ((Q['interiorOurs'] || 0)===1);\"},\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,6,4);\"}],\"options\":[{\"id\":\"@second_campaign\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The clerks start in the tenements near the works. By Sunday they have run out of forms and the ministry has to pay the printers overtime.\",\"type\":\"paragraph\"}},\"s_july.exile_prep\":{\"id\":\"s_july.exile_prep\",\"onArrival\":[{\"$code\":\"Q['exile_prep'] = 1;\\nQ['stance'] = 4;\\nQ['workers'] = (Q['workers'] || 0) - 1;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) - 4;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We prepare funds, papers and routes to Vienna in secret, so that our comrades can cross the border without being arrested.\",\"type\":\"paragraph\"}},\"s_july\":{\"id\":\"s_july\",\"type\":\"scene\",\"title\":\"July\",\"faceImage\":\"https://www.marxists.org/subject/art/posters/hungary/defender-1.jpg\",\"subtitle\":\"The Romanians cross the Tisza\",\"newPage\":true,\"options\":[{\"id\":\"@s_july.stand\",\"title\":\"Keep fighting, and hold the front.\"},{\"id\":\"@s_july.transition\",\"title\":\"Ask the Allies to arrange an armistice with Romania.\"},{\"id\":\"@s_july.exile_prep\",\"title\":\"Prepare to move the party to Vienna and underground.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"July\"},{\"type\":\"paragraph\",\"content\":[\"The Romanian army has crossed the Tisza. \",{\"type\":\"conditional\",\"content\":\"We have heard nothing more from Paris about a withdrawal. \",\"predicate\":0},\" Our railwaymen report that the road to Budapest is open. The factory guards are waiting for orders.\"]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['talks_text'] || 0)===1);\"}}]}},\"constitution_vote.unions\":{\"id\":\"constitution_vote.unions\",\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,10,3);\"}],\"options\":[{\"id\":\"@army_bill\",\"title\":\"Read the officers’ petition.\"}],\"content\":{\"content\":\"The printers’ secretary takes the first seat. The Smallholders ask why no one thought of inviting the farmers.\",\"type\":\"paragraph\"}},\"constitution_vote\":{\"id\":\"constitution_vote\",\"type\":\"scene\",\"title\":\"The constitution\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['repStage'] = 10;\"}],\"options\":[{\"id\":\"@constitution_vote.limit\",\"title\":\"Have the Assembly confirm every decree within a week.\"},{\"id\":\"@constitution_vote.powers\",\"title\":\"Leave the decision to the president.\"},{\"id\":\"@constitution_vote.unions\",\"title\":\"Give the unions a seat on the emergency committee.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The constitution\"},{\"type\":\"paragraph\",\"content\":\"The Assembly has voted to keep the republic. The draft gives the president power to rule by decree when Parliament cannot meet. A deputy asks who is to decide when that is.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The ministry is divided. Our amendment may carry. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Jászi has drawn up an amendment requiring a vote of the Assembly within a week.\",\"predicate\":1}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cabinet'] || 0)===6);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['cabinet'] || 0)===2) || ((Q['cabinet'] || 0)===5));\"}}]}},\"housing_bill.timber\":{\"id\":\"housing_bill.timber\",\"viewIf\":{\"$code\":\"return ((Q['agricultureOurs'] || 0)===1);\"},\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,8,4);\"}],\"options\":[{\"id\":\"@oath\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The Agriculture Ministry sends the first wagons to Újpest. The villages that ordered the timber for barn repairs have to wait until spring.\",\"type\":\"paragraph\"}},\"oath.police\":{\"id\":\"oath.police\",\"viewIf\":{\"$code\":\"return ((Q['interiorOurs'] || 0)===1);\"},\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,9,4);\"}],\"goTo\":[{\"id\":\"republic_end\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"short_time.rotate\":{\"id\":\"short_time.rotate\",\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,5,3);\"}],\"options\":[{\"id\":\"@electoral_roll\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The engineers vote to take turns on short time. Each week a different crew draws relief from the union fund.\",\"type\":\"paragraph\"}},\"second_campaign.town\":{\"id\":\"second_campaign.town\",\"onArrival\":[{\"$code\":\"window.Ballot.count(Q,1922,3);\"}],\"goTo\":[{\"id\":\"assembly_vote\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"second_campaign\":{\"id\":\"second_campaign\",\"type\":\"scene\",\"title\":\"The May election\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['repStage'] = 7;\\nQ['pollOpen'] = 1;\"}],\"options\":[{\"id\":\"@second_campaign.factory\",\"title\":\"Have the shop stewards canvass the industrial suburbs.\"},{\"id\":\"@second_campaign.rural\",\"title\":\"Send the farm workers’ union into the villages.\"},{\"id\":\"@second_campaign.town\",\"title\":\"Contest the county towns.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The May election\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"In the towns our opponents are handing out copies of the armistice again. They have underlined the clause on Transylvania. \",\"predicate\":0},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Our deputies take the floor for the last time before the dissolution. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"The ministry has presented its last budget before the election. \",\"predicate\":2},\" In 1919 we won \",{\"type\":\"insert\",\"insert\":3},\" seats.\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"At Csepel the men have hung our posters over the factory gate. \",\"predicate\":4},{\"type\":\"conditional\",\"content\":\"The men laid off at Csepel follow our speakers from meeting to meeting. \",\"predicate\":5},{\"type\":\"conditional\",\"content\":\"The farmhands’ branches offer to put us up for the night on our tour of the villages. \",\"predicate\":6},{\"type\":\"conditional\",\"content\":\"In some factory districts half the chairs at the voters’ meetings are empty.\",\"predicate\":7}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['augustTreaty'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cabinet'] || 0)===6);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cabinet'] || 0) != 6);\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['firstSeats'] || 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['strikeLaw'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['strikeLaw'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['landBill'] || 0)===4);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['rolls'] || 0)===2);\"}}]}},\"s_romania.szeged\":{\"id\":\"s_romania.szeged\",\"chooseIf\":{\"$code\":\"return ((((Q['right_strength'] || 0) >= 40) && ((Q['right_strength'] || 0) > (Q['center_strength'] || 0))) && ((Q['right_strength'] || 0) > (Q['left_strength'] || 0)));\"},\"unavailableSubtitle\":\"The Right needs more support and must lead the party.\",\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 1;\\nQ['workers'] = (Q['workers'] || 0) - 2;\\nQ['entente'] = (Q['entente'] || 0) + 2;\\nQ['kmp'] = (Q['kmp'] || 0) + 1;\\nQ['szeged_deal'] = 1;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 14;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) + 6;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 6;\\nQ['right_strength'] = (Q['right_strength'] || 0) + 3;\\nQ['left_strength'] = (Q['left_strength'] || 0) - 3;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Representatives of the Szeged government give us their conditions for a coalition. The Entente representatives are pleased. In the unions and on the left wing of the party, people say that we are making a deal with the counter-revolution.\",\"type\":\"paragraph\"}},\"s_romania\":{\"id\":\"s_romania\",\"type\":\"scene\",\"title\":\"The Romanian Ultimatum\",\"faceImage\":\"https://www.marxists.org/subject/art/posters/hungary/to-arms.jpg\",\"subtitle\":\"The Romanian army on the Tisza\",\"newPage\":true,\"options\":[{\"id\":\"@s_romania.negotiate\",\"title\":\"Send a delegation to Paris and Bucharest to negotiate.\"},{\"id\":\"@s_romania.defend\",\"title\":\"Call for national defense, and send the union guards and volunteers to the front.\"},{\"id\":\"@s_romania.szeged\",\"title\":\"Open talks with Szeged about a coalition government.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The Romanian Ultimatum\"},{\"type\":\"paragraph\",\"content\":\"The Romanian army is on the Tisza. In Szeged, the counter-revolutionary government is gaining the Entente's attention. There is still not enough food in Budapest.\"},{\"type\":\"paragraph\",\"content\":\"The Entente representatives have told us that we can come to an arrangement with Szeged, or deal with the Romanians on our own.\"}]},\"s_gov.reject\":{\"id\":\"s_gov.reject\",\"chooseIf\":{\"$code\":\"return ((Q['left_strength'] || 0) >= 25);\"},\"unavailableSubtitle\":\"The Left lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 1;\\nQ['entente'] = (Q['entente'] || 0) - 2;\\nQ['army'] = (Q['army'] || 0) + 1;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['smuts'] = 0;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 6;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 4;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Thousands turn out in Budapest at our call for resistance. Garami comes back from the French mission. They refused to see him this morning.\",\"type\":\"paragraph\"}},\"s_gov\":{\"id\":\"s_gov\",\"type\":\"scene\",\"title\":\"The Smuts Mission\",\"faceImage\":\"https://www.marxists.org/subject/art/posters/hungary/proles-unite.jpg\",\"subtitle\":\"An envoy from the Entente\",\"newPage\":true,\"options\":[{\"id\":\"@s_gov.accept\",\"title\":\"Accept Smuts's proposal.\"},{\"id\":\"@s_gov.counter\",\"title\":\"Make a counterproposal: we will accept the neutral zone if the Romanian army withdraws behind its own line.\"},{\"id\":\"@s_gov.reject\",\"title\":\"Reject the proposal, and call for national resistance.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The Smuts Mission\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Our government has been formed, and the Communist leaders are still in prison. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"We have called for a Constituent Assembly, and the union committees are trying to fill the gap left by the government. \",\"predicate\":1},\"\"]},{\"type\":\"paragraph\",\"content\":\"At the beginning of April, the South African general Jan Smuts arrives in Budapest as an envoy of the Entente. He proposes that Hungary accept the neutral zone from the Vix Note, in return for lifting the blockade and sending food. He makes no promises about the Romanian army.\"}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['path'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['path'] || 0)===4);\"}}]}},\"tenancy.loans\":{\"id\":\"tenancy.loans\",\"viewIf\":{\"$code\":\"return (((Q['land'] || 0) != 0) && ((Q['cabinet'] || 0) != 6));\"},\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,4,3);\"}],\"options\":[{\"id\":\"@short_time\",\"title\":\"Continue\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[\"With the treasury standing surety, the banks advance the money in time for sowing. \",{\"type\":\"conditional\",\"content\":\"Szabó gets the banks to wait until harvest for the first payment.\",\"predicate\":0}]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['cabinet'] || 0)===4) && ((Q['agricultureOurs'] || 0)===0));\"}}]}},\"carpathian_railway.a2\":{\"id\":\"carpathian_railway.a2\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['front'] = (Q['front'] || 0) - 1;\\nQ['bread'] = (Q['bread'] || 0) + 2;\\nQ['army'] = (Q['army'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"For the first time in months every company on the Tisza draws its full ration.\",\"type\":\"paragraph\"}},\"carpathian_railway\":{\"id\":\"carpathian_railway\",\"type\":\"scene\",\"title\":\"The eastern timetable\",\"newPage\":true,\"options\":[{\"id\":\"@carpathian_railway.a0\",\"title\":\"Give the engineers the wagons.\"},{\"id\":\"@carpathian_railway.a1\",\"title\":\"Bring in the Slovak volunteer battalion.\"},{\"id\":\"@carpathian_railway.a2\",\"title\":\"Keep the wagons on the southern line.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The eastern timetable\"},{\"type\":\"paragraph\",\"content\":\"An engine from the north brings a handwritten timetable for the line over the mountains. One of the tunnels has fallen in. The engineers say they can get the line open by August if we let them have every available wagon.\"},{\"type\":\"paragraph\",\"content\":\"For a crossing we need 3 railway, 2 Slovak support, 5 army and 2 food.\"}]},\"s_strikes.bloc\":{\"id\":\"s_strikes.bloc\",\"chooseIf\":{\"$code\":\"return ((Q['left_strength'] || 0) >= 25);\"},\"unavailableSubtitle\":\"The Left lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['mayPolicy'] = 3;\\nQ['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['workers'] = (Q['workers'] || 0) + 2;\\nQ['entente'] = (Q['entente'] || 0) - 1;\\nQ['kmp'] = (Q['kmp'] || 0) + 1;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 5;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 8;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We form a bloc with the moderate Communists, who agree to stop calling for the overthrow of the government. The working-class districts are calmer. The Entente representatives warn us that we are letting the Bolsheviks in. Garami asks for a vote on the agreement.\",\"type\":\"paragraph\"}},\"s_strikes\":{\"id\":\"s_strikes\",\"type\":\"scene\",\"title\":\"Strikes\",\"faceImage\":\"https://www.marxists.org/subject/art/posters/hungary/may-day-hungary.jpg\",\"subtitle\":\"Unrest in the factories\",\"newPage\":true,\"options\":[{\"id\":\"@s_strikes.assembly\",\"title\":\"Set a date for the Constituent Assembly elections.\"},{\"id\":\"@s_strikes.ban\",\"title\":\"Ban the Communist Party and arrest its leaders.\"},{\"id\":\"@s_strikes.bloc\",\"title\":\"Form a bloc with the moderate Communists.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"Strikes\"},{\"type\":\"paragraph\",\"content\":\"There is a wave of strikes in the factories. The Communists are calling for all power to the workers' councils. The Romanian army is advancing toward the Tisza and Czechoslovak troops hold the north. In Szeged, Count Gyula Károlyi, a relative of the president, has set up a counter-revolutionary government. Admiral Miklós Horthy is its war minister.\"},{\"type\":\"paragraph\",\"content\":{\"type\":\"conditional\",\"content\":\"Nationalist circles are angry that we accepted Smuts's proposal.\",\"predicate\":0}}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['smuts'] || 0)===1);\"}}]}},\"armored_train.a2\":{\"id\":\"armored_train.a2\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['train'] = 3;\\nQ['army'] = (Q['army'] || 0) + 2;\\nQ['workers'] = (Q['workers'] || 0) + 1;\\nQ['wounded'] = 0;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The first men to return to duty ask to be sent back to their old companies.\",\"type\":\"paragraph\"}},\"armored_train\":{\"id\":\"armored_train\",\"type\":\"scene\",\"title\":\"One train, two orders\",\"newPage\":true,\"options\":[{\"id\":\"@armored_train.a0\",\"title\":\"South. Clear the line to Szeged.\"},{\"id\":\"@armored_train.a1\",\"title\":\"North. Put the train at the disposal of the Slovak railwaymen.\"},{\"id\":\"@armored_train.a2\",\"title\":\"Take off the armor. We need a hospital train.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"One train, two orders\"},{\"type\":\"paragraph\",\"content\":\"The armored train is ready. The War Commissariat has ordered it south. Kun has sent the driver a signed order to proceed north. The driver has handed both orders to his union secretary.\"}]},\"danube_rescue.a2\":{\"id\":\"danube_rescue.a2\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['front'] = (Q['front'] || 0) - 1;\\nQ['bread'] = (Q['bread'] || 0) + 2;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The patrol boats are back on duty at the railway bridge.\",\"type\":\"paragraph\"}},\"danube_rescue\":{\"id\":\"danube_rescue\",\"type\":\"scene\",\"title\":\"Gunfire on the Danube\",\"newPage\":true,\"options\":[{\"id\":\"@danube_rescue.a0\",\"title\":\"Send the river patrol.\"},{\"id\":\"@danube_rescue.a1\",\"title\":\"Let the dockers bring the crew off.\"},{\"id\":\"@danube_rescue.a2\",\"title\":\"Recall the flotilla to Budapest.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"Gunfire on the Danube\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The last flour barge has grounded within sight of the Vienna docks. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"A Hungarian tug has run aground on the way home from Vienna. \",\"predicate\":1},\" Somebody on the bank has opened fire. The crew have taken shelter behind the boiler.\"]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['congress'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['congress'] || 0)===0);\"}}]}},\"cegled_mutiny.a2\":{\"id\":\"cegled_mutiny.a2\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['army'] = (Q['army'] || 0) - 1;\\nQ['bread'] = (Q['bread'] || 0) + 2;\\nQ['slovak'] = (Q['slovak'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The Slovak railwaymen find work for most of the discharged men.\",\"type\":\"paragraph\"}},\"cegled_mutiny\":{\"id\":\"cegled_mutiny\",\"type\":\"scene\",\"title\":\"A mutiny at Cegléd\",\"newPage\":true,\"options\":[{\"id\":\"@cegled_mutiny.a0\",\"title\":\"Pay the men in flour.\"},{\"id\":\"@cegled_mutiny.a1\",\"title\":\"Elect a soldiers’ council and hear the grievances.\"},{\"id\":\"@cegled_mutiny.a2\",\"title\":\"Give the men their discharge.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"A mutiny at Cegléd\"},{\"type\":\"paragraph\",\"content\":\"The replacements have refused to board their train. Their last pay was in notes which the market traders no longer accept. The men have detained an officer who tried to arrest their leaders.\"}]},\"defend_szolnok.a2\":{\"id\":\"defend_szolnok.a2\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['front'] = (Q['front'] || 0) + 1;\\nQ['track'] = (Q['track'] || 0) + 2;\\nQ['bread'] = (Q['bread'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The rolling stock reaches the yard at Cegléd.\",\"type\":\"paragraph\"}},\"defend_szolnok\":{\"id\":\"defend_szolnok\",\"type\":\"scene\",\"title\":\"The bridge at Szolnok\",\"newPage\":true,\"options\":[{\"id\":\"@defend_szolnok.a0\",\"title\":\"Give the railwaymen the keys to the armoury.\"},{\"id\":\"@defend_szolnok.a1\",\"title\":\"Send our regulars across before daylight.\"},{\"id\":\"@defend_szolnok.a2\",\"title\":\"Pull back to the junction and take the rolling stock with us.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The bridge at Szolnok\"},{\"type\":\"paragraph\",\"content\":\"The bridge guard has gone over to the National Army. A railway clerk got through on the telephone before the exchange changed hands. He says the men on the bridge are still wearing our armbands.\"},{\"type\":\"paragraph\",\"content\":\"Böhm can have a battalion there by morning. The railwaymen are already on the spot.\"}]},\"officers_plot.a2\":{\"id\":\"officers_plot.a2\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['sd_influence'] = (Q['sd_influence'] || 0) - 2;\\nQ['front'] = 0;\\nQ['army'] = (Q['army'] || 0) + 2;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The arrests continue well into February. Our party secretary is released after a personal appeal to Kun.\",\"type\":\"paragraph\"}},\"pass.a2\":{\"id\":\"pass.a2\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((Q['army'] || 0) >= 7);\"},\"unavailableSubtitle\":\"We cannot spare enough men to hold the pass.\",\"onArrival\":[{\"$code\":\"Q['army'] = (Q['army'] || 0) - 3;\\nQ['link'] = 1;\\nQ['front'] = (Q['front'] || 0) + 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Read the next dispatch.\"}],\"content\":{\"content\":\"The two columns meet shortly before dark. We have to draw replacements from the Tisza garrison.\",\"type\":\"paragraph\"}},\"spring_offensive.a2\":{\"id\":\"spring_offensive.a2\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return (((Q['army'] || 0) >= 6) || ((((Q['army'] || 0) >= 5) && ((Q['wounded'] || 0)===0))));\"},\"unavailableSubtitle\":\"We need more troops, especially if we left the wounded at Szolnok.\",\"onArrival\":[{\"$code\":\"Q['army'] = (Q['army'] || 0) - 2;\\nQ['front'] = (Q['front'] || 0) - 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The line holds. Böhm amalgamates the two battalions after the roll call.\",\"type\":\"paragraph\"}},\"kosice.a2\":{\"id\":\"kosice.a2\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['partner'] = 0;\\nQ['vienna'] = (Q['vienna'] || 0) + 2;\\nQ['workers'] = (Q['workers'] || 0) - 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The council goes into exile in Vienna. The post office is back in government hands.\",\"type\":\"paragraph\"}},\"kosice\":{\"id\":\"kosice\",\"type\":\"scene\",\"title\":\"Street fighting in Košice\",\"newPage\":true,\"options\":[{\"id\":\"@kosice.a0\",\"title\":\"Send the railway battalion.\"},{\"id\":\"@kosice.a1\",\"title\":\"Relieve the city with regular troops.\"},{\"id\":\"@kosice.a2\",\"title\":\"Arrange safe conduct for the delegates.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Street fighting in Košice\"},{\"type\":\"paragraph\",\"content\":\"The new council has held its first meeting in the post office. Government troops have occupied the square outside. The telephone operator is passing us messages between calls from the besieging officers.\"}]},\"offensive.a2\":{\"id\":\"offensive.a2\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['front'] = 1;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The first men across the bridge are the two union secretaries we lost in 1919.\",\"type\":\"paragraph\"}},\"offensive\":{\"id\":\"offensive\",\"type\":\"scene\",\"title\":\"The garrison at Szeged\",\"newPage\":true,\"options\":[{\"id\":\"@offensive.a0\",\"title\":\"Accept the surrender of the rank and file.\"},{\"id\":\"@offensive.a1\",\"title\":\"Demand an unconditional surrender.\"},{\"id\":\"@offensive.a2\",\"title\":\"Exchange the officers for our prisoners.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The garrison at Szeged\"},{\"type\":\"paragraph\",\"content\":\"The last substantial White force has asked for an armistice. Its officers want safe passage to the frontier. A deputation of soldiers arrives separately to ask what terms we can offer them without the officers.\"}]},\"siege.a2\":{\"id\":\"siege.a2\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return (((Q['workers'] || 0) >= 7) && ((Q['bread'] || 0) >= 2));\"},\"unavailableSubtitle\":\"We need the unions behind us and enough food for their men.\",\"onArrival\":[{\"$code\":\"Q['workers'] = (Q['workers'] || 0) - 3;\\nQ['front'] = 1;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"For two days the district councils run the capital. On the third they agree to return the keys to the ministries.\",\"type\":\"paragraph\"}},\"brno_conference.a2\":{\"id\":\"brno_conference.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"brno_conference\":{\"id\":\"brno_conference\",\"type\":\"scene\",\"title\":\"The armistice commission\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/3/3a/TGM_Tabor_21.12.1918_3462a.jpg\",\"options\":[{\"id\":\"@brno_conference.a0\",\"title\":\"Motion0\"},{\"id\":\"@brno_conference.a1\",\"title\":\"Motion1\"},{\"id\":\"@brno_conference.a2\",\"title\":\"Motion2\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The armistice commission\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"border.a2\":{\"id\":\"border.a2\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['link'] = 0;\\nQ['front'] = (Q['front'] || 0) - 1;\\nQ['army'] = (Q['army'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The mountain battalion arrives back on the Tisza in time to take over the night watch.\",\"type\":\"paragraph\"}},\"border\":{\"id\":\"border\",\"type\":\"scene\",\"title\":\"A mile of frontier\",\"newPage\":true,\"options\":[{\"id\":\"@border.a0\",\"title\":\"Send a second battalion to relieve the first.\"},{\"id\":\"@border.a1\",\"title\":\"Let the Ukrainian staff take command.\"},{\"id\":\"@border.a2\",\"title\":\"Evacuate the salient while we still can.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"A mile of frontier\"},{\"type\":\"paragraph\",\"content\":\"The Soviet advance has stalled. For the moment our common frontier consists of a customs house, a sawmill and about a mile of road. The sawmill has changed hands twice during the fighting.\"}]},\"morava.terms\":{\"id\":\"morava.terms\",\"onArrival\":[{\"$code\":\"window.Line.crossing(Q,3);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"morava\":{\"id\":\"morava\",\"type\":\"scene\",\"title\":\"The Morava crossings\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/b/bc/%C4%8Cs._panc%C3%A9%C5%99ov%C3%BD_vlak_pou%C5%BEit%C3%BD_v_boj%C3%ADch_s_Ma%C4%8Fary_na_Slovensku_1919.jpg\",\"options\":[{\"id\":\"@morava.hold\",\"title\":\"Send a battalion to dig in on the Slovak bank.\"},{\"id\":\"@morava.strike\",\"title\":\"Ask the railwaymen in Brno to stop the ammunition train.\"},{\"id\":\"@morava.terms\",\"title\":\"Agree to an armistice and leave the border to the Slovak guards.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The Morava crossings\"},{\"type\":\"paragraph\",\"content\":\"A Czech armored train from Brno has opened fire on the station at Hodonín, where our supply trains from Budapest and Žilina meet. We still hold the Slovak end of the bridge.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Czechs have brought up French guns. \",\"predicate\":0},\" An officer crosses the bridge under a white flag. He wants to discuss an armistice with the Slovak guards. \",{\"type\":\"conditional\",\"content\":\"Our sentries tell him that orders here come from Budapest.\",\"predicate\":1}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['pragueAid'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['sk'] || 0)===2);\"}}]}},\"verecke_pass.a2\":{\"id\":\"verecke_pass.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"verecke_pass\":{\"id\":\"verecke_pass\",\"type\":\"scene\",\"title\":\"Verecke Pass\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/2/20/Former_Bender_bridge_after_its_destruction_in_WWI.jpg\",\"options\":[{\"id\":\"@verecke_pass.a0\",\"title\":\"Motion0\"},{\"id\":\"@verecke_pass.a1\",\"title\":\"Motion1\"},{\"id\":\"@verecke_pass.a2\",\"title\":\"Motion2\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Verecke Pass\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"czech_counterattack.a2\":{\"id\":\"czech_counterattack.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"zilina.a2\":{\"id\":\"zilina.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"zilina\":{\"id\":\"zilina\",\"type\":\"scene\",\"title\":\"The junction at Žilina\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/2/29/Development_of_Hungarian_railways_1846-1913.png\",\"options\":[{\"id\":\"@zilina.a0\",\"title\":\"Motion0\"},{\"id\":\"@zilina.a1\",\"title\":\"Motion1\"},{\"id\":\"@zilina.a2\",\"title\":\"Motion2\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The junction at Žilina\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"northern_line.a2\":{\"id\":\"northern_line.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"northern_line\":{\"id\":\"northern_line\",\"type\":\"scene\",\"title\":\"The railway to Munkács\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/5/53/Hungarian-Romanian_War_of_1919_%28National_Military_Museum_Collection%29_03.jpg\",\"options\":[{\"id\":\"@northern_line.a0\",\"title\":\"Motion0\"},{\"id\":\"@northern_line.a1\",\"title\":\"Motion1\"},{\"id\":\"@northern_line.a2\",\"title\":\"Motion2\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The railway to Munkács\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"szolnok_bridge.a2\":{\"id\":\"szolnok_bridge.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"szolnok_bridge\":{\"id\":\"szolnok_bridge\",\"type\":\"scene\",\"title\":\"The bridge at Szolnok\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/8/89/Romanian_troops_in_Budapest_1919.JPG\",\"options\":[{\"id\":\"@szolnok_bridge.a0\",\"title\":\"Motion0\"},{\"id\":\"@szolnok_bridge.a1\",\"title\":\"Motion1\"},{\"id\":\"@szolnok_bridge.a2\",\"title\":\"Motion2\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The bridge at Szolnok\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"predeal.trap\":{\"id\":\"predeal.trap\",\"chooseIf\":{\"$code\":\"return (((((Q['guides'] || 0)===1) && ((Q['spent'] || 0)===0)) && ((Q['votes'] || 0) > 1)) && ((Q['r'] || 0) > 0));\"},\"unavailableSubtitle\":\"We need local guides, rested troops, a reserve battalion and union support.\",\"onArrival\":[{\"$code\":\"window.Line.passOrder(Q,'trap');\"}],\"options\":[{\"id\":\"@danube_route\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The railwaymen stop the ammunition train while our reserves occupy the tunnel. The Romanian advance guard surrenders when its cartridges run out.\",\"type\":\"paragraph\"}},\"iasi.retreat\":{\"id\":\"iasi.retreat\",\"onArrival\":[{\"$code\":\"window.Line.resolveCounter(Q,'retreat');\"}],\"options\":[{\"id\":\"@danube_route\",\"title\":\"Continue\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[\"The royal army retakes Bucharest. \",{\"type\":\"conditional\",\"content\":\"Our troops abandon Cluj as well. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The local guards hold the passes into Transylvania. \",\"predicate\":1},\" Meanwhile the Whites advance along the Tisza.\"]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['lostCluj'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['lostCluj'] || 0)===0);\"}}]}},\"iasi\":{\"id\":\"iasi\",\"type\":\"scene\",\"title\":\"The royal counterattack\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q.clujGuard = window.Line.holdsCluj(Q) ? 1 : 0;\"}],\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/1/1b/Romanian_troops_at_Marasesti_in_1917.jpg\",\"options\":[{\"id\":\"@iasi.army\",\"title\":\"Bring the guns down from Brașov.\"},{\"id\":\"@iasi.strike\",\"title\":\"Ask the railwaymen to stop the trains.\"},{\"id\":\"@iasi.retreat\",\"title\":\"Withdraw from Bucharest by rail.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The royal counterattack\"},{\"type\":\"paragraph\",\"content\":\"Three trains carrying royal troops have left Iași. The first is due tonight at Ploiești, the junction on the line to Bucharest.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The women from our relief kitchens are serving soup to the pickets at the station. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The engine crews ask how their families will get bread during a strike. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"When our officers ask the railwaymen for help, the men ask how long we intend to occupy Bucharest. \",\"predicate\":2},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The commander at Cluj has no men to send to the passes. \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"Local guards have taken up positions in the passes leading to Cluj.\",\"predicate\":4}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['kitchens'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['kitchens'] || 0)===0) && ((Q['ro'] || 0)===3));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['ro'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['clujGuard'] || 0)===0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['clujGuard'] || 0)===1);\"}}]}},\"bucharest_garrison.a2\":{\"id\":\"bucharest_garrison.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"romanian_fields\",\"predicate\":{\"$code\":\"return (((Q['ro'] || 0) >= 2) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"danube_route\",\"predicate\":{\"$code\":\"return (((Q['ro'] || 0) < 2) || ((Q['ended'] || 0)===1));\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"bucharest_garrison\":{\"id\":\"bucharest_garrison\",\"type\":\"scene\",\"title\":\"The Bucharest garrison\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/8/8c/1919_-_Regimentul_27_Infanterie_in_fata_Palatului_Parlamentului_din_Budapesta.jpg\",\"options\":[{\"id\":\"@bucharest_garrison.a0\",\"title\":\"Motion0\"},{\"id\":\"@bucharest_garrison.a1\",\"title\":\"Motion1\"},{\"id\":\"@bucharest_garrison.a2\",\"title\":\"Motion2\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The Bucharest garrison\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"western_front.a2\":{\"id\":\"western_front.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"white_cavalry.a2\":{\"id\":\"white_cavalry.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"white_cavalry\":{\"id\":\"white_cavalry\",\"type\":\"scene\",\"title\":\"White cavalry on the Tisza\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/9/9c/Hungarian-Romanian_War_of_1919_%28National_Military_Museum_Collection%29_32.jpg\",\"options\":[{\"id\":\"@white_cavalry.a0\",\"title\":\"Motion0\"},{\"id\":\"@white_cavalry.a1\",\"title\":\"Motion1\"},{\"id\":\"@white_cavalry.a2\",\"title\":\"Motion2\"}],\"content\":[{\"type\":\"heading\",\"content\":\"White cavalry on the Tisza\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"austrian_coal.vote2\":{\"id\":\"austrian_coal.vote2\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['bread'] = (Q['bread'] || 0) + 2;\\nQ['workers'] = (Q['workers'] || 0) + 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The bakers resume the sale of white bread on Sundays.\",\"type\":\"paragraph\"}},\"austrian_coal\":{\"id\":\"austrian_coal\",\"type\":\"scene\",\"title\":\"The price of coal\",\"newPage\":true,\"options\":[{\"id\":\"@austrian_coal.vote0\",\"title\":\"Give the railwaymen the contract.\"},{\"id\":\"@austrian_coal.vote1\",\"title\":\"Let the two cities deal directly with one another.\"},{\"id\":\"@austrian_coal.vote2\",\"title\":\"Keep the grain in Budapest.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The price of coal\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-1\",\"content\":\"September 1919\"},\"\"]},{\"type\":\"paragraph\",\"content\":\"The Austrians can get us coal on credit, provided we deliver grain before Christmas. The Budapest bakers have already paid for a good part of the grain in question.\"}]},\"galicia.vote2\":{\"id\":\"galicia.vote2\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['bread'] = (Q['bread'] || 0) + 2;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) + 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The advance has stalled. Böhm cancels the requisition of horses for the mountain batteries.\",\"type\":\"paragraph\"}},\"galicia\":{\"id\":\"galicia\",\"type\":\"scene\",\"title\":\"The other side of the mountains\",\"newPage\":true,\"options\":[{\"id\":\"@galicia.vote0\",\"title\":\"Order Böhm to cross the pass.\"},{\"id\":\"@galicia.vote1\",\"title\":\"Bring the Galician organizers to safety.\"},{\"id\":\"@galicia.vote2\",\"title\":\"Keep the army out of Galicia.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The other side of the mountains\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-1\",\"content\":\"August 1920\"},\"\"]},{\"type\":\"paragraph\",\"content\":\"A revolutionary committee has set up a government in Tarnopol. Soviet troops are advancing in Galicia. For a few days we can get a message through to them by telegraph.\"},{\"type\":\"paragraph\",\"content\":\"If we are ever to have a common frontier with Soviet Ukraine, we must secure the passes now.\"}]},\"kosice_congress.vote2\":{\"id\":\"kosice_congress.vote2\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) + 1;\\nQ['bread'] = (Q['bread'] || 0) + 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Our delegation returns with an invitation to next year’s congress.\",\"type\":\"paragraph\"}},\"kosice_congress\":{\"id\":\"kosice_congress\",\"type\":\"scene\",\"title\":\"A congress in Košice\",\"newPage\":true,\"options\":[{\"id\":\"@kosice_congress.vote0\",\"title\":\"Recognize an independent Slovak council government.\"},{\"id\":\"@kosice_congress.vote1\",\"title\":\"Offer to pay the strike benefit out of our union funds.\"},{\"id\":\"@kosice_congress.vote2\",\"title\":\"Let the Slovaks conduct their own affairs.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"A congress in Košice\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-1\",\"content\":\"October 1921\"},\"\"]},{\"type\":\"paragraph\",\"content\":\"Our Slovak comrades have called a congress of factory councils. They have invited us to attend in an advisory capacity, though our Foreign Commissariat expects a greater role.\"}]},\"may_day.vote2\":{\"id\":\"may_day.vote2\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['bread'] = (Q['bread'] || 0) + 2;\\nQ['vienna'] = (Q['vienna'] || 0) - 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The municipality signs a new contract with us. The strike committee learns of it from the evening edition.\",\"type\":\"paragraph\"}},\"may_day\":{\"id\":\"may_day\",\"type\":\"scene\",\"title\":\"May Day in Vienna\",\"newPage\":true,\"options\":[{\"id\":\"@may_day.vote0\",\"title\":\"Put the Danube barges at the disposal of the strike committee.\"},{\"id\":\"@may_day.vote1\",\"title\":\"Have the unions take up a collection.\"},{\"id\":\"@may_day.vote2\",\"title\":\"Invite the municipal authorities to Budapest.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"May Day in Vienna\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-1\",\"content\":\"May 1922\"},\"\"]},{\"type\":\"paragraph\",\"content\":\"A dispute over tramway wages has brought out most of the municipal employees in Vienna. The strike committee wants bread. One of our younger comrades has offered to send a speaker.\"}]},\"october_congress.vote2\":{\"id\":\"october_congress.vote2\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['center_strength'] = (Q['center_strength'] || 0) + 5;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) + 1;\\nQ['workers'] = (Q['workers'] || 0) + 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The congress debates the government’s record for six days, including the distribution of boots.\",\"type\":\"paragraph\"}},\"october_congress\":{\"id\":\"october_congress\",\"type\":\"scene\",\"title\":\"October\",\"newPage\":true,\"options\":[{\"id\":\"@october_congress.vote0\",\"title\":\"Support the Vienna councils in taking over the city administration.\"},{\"id\":\"@october_congress.vote1\",\"title\":\"Sign a treaty of mutual assistance with the Slovak republic.\"},{\"id\":\"@october_congress.vote2\",\"title\":\"Submit the government’s record to a congress of Hungarian unions.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"October\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-1\",\"content\":\"October 1923\"},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Böhm has sent us a map of the approaches to Budapest. If the Slovaks sign a mutual assistance treaty today, we can call on them before the National Army reaches the city. \",\"predicate\":0},\"\"]},{\"type\":\"paragraph\",\"content\":\"Delegates from Vienna and Košice have come to Budapest. On the agenda is a proposal to give the workers’ councils control of the railways, the municipal food depots and the post. The Austrian delegates insist on putting the proposal to a vote at home.\"}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['front'] || 0) >= 2);\"}}]}},\"party_rolls.vote2\":{\"id\":\"party_rolls.vote2\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) - 2;\\nQ['bread'] = (Q['bread'] || 0) + 2;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The trade commissariat, vacant since November, goes to a nominee of Kun’s. He promptly releases the grain held in the army stores.\",\"type\":\"paragraph\"}},\"party_rolls\":{\"id\":\"party_rolls\",\"type\":\"scene\",\"title\":\"The party rolls\",\"newPage\":true,\"options\":[{\"id\":\"@party_rolls.vote0\",\"title\":\"Appeal to the factory delegates.\"},{\"id\":\"@party_rolls.vote1\",\"title\":\"Call a separate meeting of the old MSZDP.\"},{\"id\":\"@party_rolls.vote2\",\"title\":\"Accept the committee’s ruling.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The party rolls\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-1\",\"content\":\"January 1923\"},\"\"]},{\"type\":\"paragraph\",\"content\":\"The credentials committee has struck a number of former Social Democrats off the rolls for belonging to a second political organization. The organization in question is the metalworkers’ union.\"},{\"type\":\"paragraph\",\"content\":{\"type\":\"conditional\",\"content\":\"Kun has circulated the Russian delegation’s opinion on the matter.\",\"predicate\":0}}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['russian'] || 0)===1);\"}}]}},\"peace_talks.vote2\":{\"id\":\"peace_talks.vote2\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['link'] = 0;\\nQ['vienna'] = (Q['vienna'] || 0) + 2;\\nQ['bread'] = (Q['bread'] || 0) + 2;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Some of the locomotives intended for the eastern line are already working the Vienna run. \",\"predicate\":0},\" The municipal warehouses have taken delivery of the first shipment of boots.\"]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['track'] || 0) >= 3);\"}}]}},\"peace_talks\":{\"id\":\"peace_talks\",\"type\":\"scene\",\"title\":\"The peace negotiations\",\"newPage\":true,\"options\":[{\"id\":\"@peace_talks.vote0\",\"title\":\"Undertake to supply the frontier garrisons ourselves.\"},{\"id\":\"@peace_talks.vote1\",\"title\":\"Accept a Soviet military mission.\"},{\"id\":\"@peace_talks.vote2\",\"title\":\"Concentrate on trade with Austria.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The peace negotiations\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-1\",\"content\":\"March 1921\"},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Polish and Soviet delegations at Riga are discussing a settlement which would cut our railway in two. The Ukrainian delegation asks what we can contribute to the upkeep of the frontier. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The terms agreed at Riga leave us a very long way from Soviet Ukraine. Several of the refugees from Galicia have found work on the railways.\",\"predicate\":1}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['link'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['link'] || 0)===0);\"}}]}},\"ruthenian_railways.vote2\":{\"id\":\"ruthenian_railways.vote2\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['track'] = (Q['track'] || 0) + 1;\\nQ['army'] = (Q['army'] || 0) + 1;\\nQ['slovak'] = (Q['slovak'] || 0) - 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The army runs its own trains. Civilian passengers have to make their arrangements with the commanding officer.\",\"type\":\"paragraph\"}},\"ruthenian_railways\":{\"id\":\"ruthenian_railways\",\"type\":\"scene\",\"title\":\"Who owns the railway?\",\"newPage\":true,\"options\":[{\"id\":\"@ruthenian_railways.vote0\",\"title\":\"Recognize the committees and pay the arrears in flour.\"},{\"id\":\"@ruthenian_railways.vote1\",\"title\":\"Ask the Slovak unions to arbitrate.\"},{\"id\":\"@ruthenian_railways.vote2\",\"title\":\"Leave the matter to Böhm.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Who owns the railway?\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-1\",\"content\":\"April 1920\"},\"\"]},{\"type\":\"paragraph\",\"content\":\"The line to the Carpathian passes runs through Ruthenia. The local railway committees have received instructions from Prague and from Budapest. They have obeyed neither.\"}]},\"second_congress.vote2\":{\"id\":\"second_congress.vote2\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['track'] = (Q['track'] || 0) + 1;\\nQ['slovak'] = (Q['slovak'] || 0) + 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We meet the Ukrainian delegates to discuss the railway.\",\"type\":\"paragraph\"}},\"second_congress\":{\"id\":\"second_congress\",\"type\":\"scene\",\"title\":\"The Second Congress\",\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/3/37/LeninSecCom.jpg\",\"newPage\":true,\"options\":[{\"id\":\"@second_congress.vote0\",\"title\":\"Vote with the Russian delegation.\"},{\"id\":\"@second_congress.vote1\",\"title\":\"Insist that the unions choose their own officers.\"},{\"id\":\"@second_congress.vote2\",\"title\":\"Concentrate on arranging a meeting with the Ukrainian delegates.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The Second Congress\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-1\",\"content\":\"July 1920\"},\"\"]},{\"type\":\"paragraph\",\"content\":\"Our delegates have arrived in Russia for the congress of the Communist International. One of the proposed conditions of membership concerns the expulsion of reformists. Several members of our delegation would be obliged to expel themselves.\"}]},\"winter_quarters.vote2\":{\"id\":\"winter_quarters.vote2\",\"newPage\":true,\"chooseIf\":{\"$code\":\"return ((((Q['slovak'] || 0) >= 1)) && ((Q['left_strength'] || 0) >= 25));\"},\"unavailableSubtitle\":\"The Left lacks the support to carry this motion. We lost touch with the Slovak units after the withdrawal.\",\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['slovak'] = (Q['slovak'] || 0) + 2;\\nQ['army'] = (Q['army'] || 0) + 1;\\nQ['bread'] = (Q['bread'] || 0) - 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The Slovaks elect their own officers. Böhm has his doubts about this arrangement.\",\"type\":\"paragraph\"}},\"winter_quarters\":{\"id\":\"winter_quarters\",\"type\":\"scene\",\"title\":\"Winter quarters\",\"newPage\":true,\"options\":[{\"id\":\"@winter_quarters.vote0\",\"title\":\"Retain the railway battalions.\"},{\"id\":\"@winter_quarters.vote1\",\"title\":\"Send the older men home.\"},{\"id\":\"@winter_quarters.vote2\",\"title\":\"Accept volunteers from Slovakia.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Winter quarters\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-1\",\"content\":\"December 1919\"},\"\"]},{\"type\":\"paragraph\",\"content\":\"Böhm wants to know how many men he can keep under arms over the winter. Most of the reservists have jobs to go back to, at least on paper.\"}]},\"root.picture_credits\":{\"id\":\"root.picture_credits\",\"newPage\":true,\"options\":[{\"id\":\"@root.credits\",\"title\":\"Back\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Picture & Music Credits\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"Music\"},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"Soviet March\"},\"\"]},{\"type\":\"paragraph\",\"content\":[\"Music: Soviet March by Shane Ivers - \",{\"type\":\"magic\",\"content\":\"<a href=\\\"https://www.silvermansound.com\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">https://www.silvermansound.com</a>\"},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"magic\",\"content\":\"<a href=\\\"https://www.silvermansound.com/free-music/soviet-march\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">© 2016 Shane Ivers</a>\"},\" · \",{\"type\":\"magic\",\"content\":\"<a href=\\\"https://creativecommons.org/licenses/by/4.0/\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">CC BY 4.0</a>\"},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"Bánk bán\"},\"\"]},{\"type\":\"paragraph\",\"content\":\"Music by Ferenc Erkel. The Zuglói Filharmónia, Szent István Szimfonikus Zenekar, conducted by Gábor Horváth. Recorded at the Pesti Vigadó in Budapest on 7 June 2015. Audio extracted from the concert videos and adjusted for volume.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"magic\",\"content\":\"<a href=\\\"https://www.youtube.com/watch?v=8loVfYg81hY\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">Előjáték</a>\"},\" · Magyar Művészeti Akadémia MMA · \",{\"type\":\"magic\",\"content\":\"<a href=\\\"https://creativecommons.org/licenses/by/3.0/\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">CC BY 3.0</a>\"},\" · \",{\"type\":\"magic\",\"content\":\"<a href=\\\"https://commons.wikimedia.org/wiki/File:Erkel_Ferenc-_B%C3%A1nk_b%C3%A1n_%E2%80%93_El%C5%91j%C3%A1t%C3%A9k.webm\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">License record</a>\"},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"magic\",\"content\":\"<a href=\\\"https://www.youtube.com/watch?v=bJ8mSViOesU\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">Csárdás</a>\"},\" · Magyar Művészeti Akadémia MMA · \",{\"type\":\"magic\",\"content\":\"<a href=\\\"https://creativecommons.org/licenses/by/3.0/\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">CC BY 3.0</a>\"},\" · \",{\"type\":\"magic\",\"content\":\"<a href=\\\"https://commons.wikimedia.org/wiki/File:Erkel_Ferenc-_B%C3%A1nk_b%C3%A1n_%E2%80%93_Cs%C3%A1rd%C3%A1s.webm\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">License record</a>\"},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"Workers' Marseillaise\"},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"magic\",\"content\":\"<a href=\\\"https://commons.wikimedia.org/wiki/File:Рабочая_Марсельеза.ogg\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">Рабочая Марсельеза</a>\"},\". Music credited to Claude Joseph Rouget de Lisle, arranged by Alexander Glazunov. Piano sequence and recording by Paulina Emilia, released into the public domain. Salamander Grand Piano v3 by Alexander Holm · \",{\"type\":\"magic\",\"content\":\"<a href=\\\"https://creativecommons.org/licenses/by/3.0/\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">CC BY 3.0</a>\"},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"Song of the Volga Boatmen\"},\"\"]},{\"type\":\"paragraph\",\"content\":[\"Traditional Russian song. \",{\"type\":\"magic\",\"content\":\"<a href=\\\"https://incompetech.com/music/royalty-free/index.html?Search=Search&isrc=USUAN1100688\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">Song of the Volga Boatmen</a>\"},\" by Kevin MacLeod (incompetech.com) · \",{\"type\":\"magic\",\"content\":\"<a href=\\\"https://creativecommons.org/licenses/by/4.0/\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">CC BY 4.0</a>\"},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"Whirlwinds of Danger\"},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"magic\",\"content\":\"<a href=\\\"https://www.youtube.com/watch?v=CaSfXV_EaNA\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">Warszawianka 1905</a>\"},\". Piano and vocals by Monsieur Jack. Converted to MP3. Listed on \",{\"type\":\"magic\",\"content\":\"<a href=\\\"https://commons.wikimedia.org/wiki/File:Whirlwinds_of_Danger_-_Warszawianka_1905_(piano-vocals).opus\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">Wikimedia Commons</a>\"},\" under \",{\"type\":\"magic\",\"content\":\"<a href=\\\"https://creativecommons.org/licenses/by/3.0/\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">CC BY 3.0</a>\"},\". License review pending.\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"Pictures\"},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"Czechoslovak Legion, Wenceslas Square, 1918.\"},\" Unknown photographer. Unmodified. \",{\"type\":\"magic\",\"content\":\"<a href=\\\"https://commons.wikimedia.org/wiki/File:Cseh_L%C3%A9gi%C3%B3_-_Vencel_t%C3%A9r%2C_Pr%C3%A1ga_-_1918._december_21.png\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">Wikimedia Commons</a> · <a href=\\\"https://creativecommons.org/licenses/by/4.0/\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">CC BY 4.0</a>\"},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"T. G. Masaryk at Tábor, 1918.\"},\" Josef Jindřich Šechtl. Unmodified. \",{\"type\":\"magic\",\"content\":\"<a href=\\\"https://commons.wikimedia.org/wiki/File:TGM_Tabor_21.12.1918_3462a.jpg\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">Wikimedia Commons</a> · <a href=\\\"https://creativecommons.org/licenses/by-sa/3.0/\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">CC BY-SA 3.0</a>\"},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"Lipscani Street, Bucharest.\"},\" Neoclassicism Enthusiast. Unmodified. \",{\"type\":\"magic\",\"content\":\"<a href=\\\"https://commons.wikimedia.org/wiki/File:Postal_card_of_the_Lipscani_Street_around_1900.jpg\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">Wikimedia Commons</a> · <a href=\\\"https://creativecommons.org/licenses/by-sa/4.0/\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">CC BY-SA 4.0</a>\"},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"Budapest, May Day 1919.\"},\" Posters photographed by László Péchy, Fortepan 75866. Unaltered photograph displayed at reduced size. \",{\"type\":\"magic\",\"content\":\"<a href=\\\"https://commons.wikimedia.org/wiki/File:Budapest_1919._m%C3%A1jus_1._fortepan_75866.jpg\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">Wikimedia Commons</a> · <a href=\\\"https://creativecommons.org/licenses/by-sa/3.0/\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">CC BY-SA 3.0</a>\"},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"emphasis-2\",\"content\":\"Winter Relief.\"},\" Food distribution at the Reichstag, Berlin, November 1918. Bundesarchiv, Bild 146-1970-051-41, photographer unknown. Unmodified. \",{\"type\":\"magic\",\"content\":\"<a href=\\\"https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_146-1970-051-41%2C_Revolution_in_Berlin%2C_Verpflegung_im_Reichstag.jpg\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">Wikimedia Commons</a> · <a href=\\\"https://creativecommons.org/licenses/by-sa/3.0/de/\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">CC BY-SA 3.0 DE</a>\"}]}]},\"conclusion.west\":{\"id\":\"conclusion.west\",\"newPage\":true,\"options\":[{\"id\":\"@conclusion.report\",\"title\":\"Read the party report.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Red Vienna\"},{\"type\":\"paragraph\",\"content\":\"The Vienna council has survived its first vote of confidence. Outside the city the Austrian government still collects the taxes. The two authorities deal with one another through our railwaymen.\"}]},\"roster.remove_kunfi\":{\"id\":\"roster.remove_kunfi\",\"title\":\"Zsigmond Kunfi (left)\",\"subtitle\":\"Workers’ schools and factory delegates\",\"viewIf\":{\"$code\":\"return (((Q['kunfi_advisor'] || 0)===1) && ((Q['candidates'] || 0) > 0));\"},\"onArrival\":[{\"$code\":\"Q.replacing = 'kunfi';\"}],\"goTo\":[{\"id\":\"roster.pick\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"final.refuse_terms\":{\"id\":\"final.refuse_terms\",\"onArrival\":[{\"$code\":\"Q.offerTerms=0;\\nQ.ending=Q.withoutTreaty || (Q.workers>=4 && Q.unity>=4 ? 3 : Q.exile_prep ? 4 : 5);\"}],\"options\":[{\"id\":\"@final.outcome\",\"title\":\"Report back to the party executive.\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"We send the draft back unsigned. Two days later our delegates in Paris wire us that the Allies have secured a halt to the advance. The frontier will be settled at the peace conference. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"We turn down the offer. By evening our railwaymen have brought up enough men to hold the crossings. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"We refuse to sign. The Romanian command orders the advance to resume. Our last companies fall back on Budapest.\",\"predicate\":2}]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['ending'] || 0)===1) && ((Q['rally'] || 0)===0));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['ending'] || 0)===1) && ((Q['rally'] || 0)===1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['ending'] || 0) != 1);\"}}]}},\"federal_capital.a3\":{\"id\":\"federal_capital.a3\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[3].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[3].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,3);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"federal_capital\":{\"id\":\"federal_capital\",\"type\":\"scene\",\"title\":\"A capital for the federation\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/f/ff/Hungarian_Government_1919.jpg\",\"options\":[{\"id\":\"@federal_capital.a0\",\"title\":\"Motion0\"},{\"id\":\"@federal_capital.a1\",\"title\":\"Motion1\"},{\"id\":\"@federal_capital.a2\",\"title\":\"Motion2\"},{\"id\":\"@federal_capital.a3\",\"title\":\"Motion3\"}],\"content\":[{\"type\":\"heading\",\"content\":\"A capital for the federation\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"federal_budget.a3\":{\"id\":\"federal_budget.a3\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[3].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[3].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,3);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"federal_budget\":{\"id\":\"federal_budget\",\"type\":\"scene\",\"title\":\"The first federal budget\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/f/f4/Pepperspeaks.jpg\",\"options\":[{\"id\":\"@federal_budget.a0\",\"title\":\"Motion0\"},{\"id\":\"@federal_budget.a1\",\"title\":\"Motion1\"},{\"id\":\"@federal_budget.a2\",\"title\":\"Motion2\"},{\"id\":\"@federal_budget.a3\",\"title\":\"Motion3\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The first federal budget\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"right_to_leave.a3\":{\"id\":\"right_to_leave.a3\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[3].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[3].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,3);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"csepel.a3\":{\"id\":\"csepel.a3\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[3].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[3].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,3);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"csepel\":{\"id\":\"csepel\",\"type\":\"scene\",\"title\":\"The siding at Csepel\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/f/f3/V50.jpg\",\"options\":[{\"id\":\"@csepel.a0\",\"title\":\"Motion0\"},{\"id\":\"@csepel.a1\",\"title\":\"Motion1\"},{\"id\":\"@csepel.a2\",\"title\":\"Motion2\"},{\"id\":\"@csepel.a3\",\"title\":\"Motion3\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The siding at Csepel\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"occupation_costs.a3\":{\"id\":\"occupation_costs.a3\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[3].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[3].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,3);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"railstrike.act4\":{\"id\":\"railstrike.act4\",\"onArrival\":[{\"$code\":\"window.Line.domestic(Q,4);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"railstrike\":{\"id\":\"railstrike\",\"type\":\"scene\",\"title\":\"The railwaymen’s strike\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/6/66/M%C3%81V_Class_601_steam_engine.jpg\",\"options\":[{\"id\":\"@railstrike.act1\",\"title\":\"Send Landler to negotiate priority for food trains.\"},{\"id\":\"@railstrike.act2\",\"title\":\"Send the oldest conscripts home and let the crews set the timetable.\"},{\"id\":\"@railstrike.act3\",\"title\":\"Order the garrison to clear the platforms.\"},{\"id\":\"@railstrike.act4\",\"title\":\"Let the workshops vote on the strike.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The railwaymen’s strike\"},{\"type\":\"paragraph\",\"content\":\"Railwaymen at the Eastern Station have stopped a troop train. Passenger trains and food shipments are still getting through.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Two timetables hang in the station. The crews follow the one their committee signed. The officers insist on the one from the War Commissariat. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Landler and the men who left the party with him are on the picket line. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"The strikers want the police out of the union offices. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"The crews have called a mass meeting. During the revolution our own paper urged them to do just that.\",\"predicate\":3}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['depotPledge'] || 0)===1) && ((Q['rail'] || 0)===2));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['strikeLeader'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['petition'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['massMeetings'] || 0)===1);\"}}]}},\"peasant_congress.prices\":{\"id\":\"peasant_congress.prices\",\"viewIf\":{\"$code\":\"return ((Q['land'] || 0)===2);\"},\"onArrival\":[{\"$code\":\"Q['actions_left'] = (Q['actions_left'] || 0) - 1;\\nQ['peasants'] = (Q['peasants'] || 0) + 2;\\nQ['workers'] = (Q['workers'] || 0) - 1;\"}],\"options\":[{\"id\":\"@after_card\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The estate committees have agreed on a price for grain. The bakers have asked to discuss the price with us.\",\"type\":\"paragraph\"}},\"peasant_congress\":{\"id\":\"peasant_congress\",\"type\":\"scene\",\"title\":\"Peasant Congress\",\"cardImage\":\"https://upload.wikimedia.org/wikipedia/commons/7/7f/ConferenciaCampesinaMariaSpiridonova19171125-19171208.jpg\",\"newPage\":true,\"isCard\":true,\"tags\":[\"party_affairs\"],\"frequency\":100,\"maxVisits\":1,\"viewIf\":{\"$code\":\"return ((Q['step'] || 0) >= 4);\"},\"options\":[{\"id\":\"@peasant_congress.invite\",\"title\":\"Invite peasant delegates, and give them a place in the party program.\"},{\"id\":\"@peasant_congress.promise\",\"title\":\"Promise the congress an early land reform.\"},{\"id\":\"@peasant_congress.seed\",\"title\":\"Send seed to the new smallholders.\"},{\"id\":\"@peasant_congress.prices\",\"title\":\"Let the cooperatives bargain collectively.\"},{\"id\":\"@easy_discard\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"Peasant Congress\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The district delegates want a date for the division of the estates. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The new smallholders have brought their deeds to Budapest. Several villages are still waiting for seed. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"The estate committees want a say in the price the state pays for grain.\",\"predicate\":2}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===2);\"}}]},\"countVisitsMax\":1},\"rent_strike.a3\":{\"id\":\"rent_strike.a3\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[3].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[3].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,3);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"rent_strike\":{\"id\":\"rent_strike\",\"type\":\"scene\",\"title\":\"The Vienna rent strike\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/d/d5/9.%2C_Liechtensteinstra%C3%9Fe_117_-_Hofansicht%2C_1904.jpg\",\"options\":[{\"id\":\"@rent_strike.a0\",\"title\":\"Motion0\"},{\"id\":\"@rent_strike.a1\",\"title\":\"Motion1\"},{\"id\":\"@rent_strike.a2\",\"title\":\"Motion2\"},{\"id\":\"@rent_strike.a3\",\"title\":\"Motion3\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The Vienna rent strike\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"border_offices.troops\":{\"id\":\"border_offices.troops\",\"viewIf\":{\"$code\":\"return ((Q['partium'] || 0)===2);\"},\"onArrival\":[{\"$code\":\"window.Line.borderOffice(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"cluj_press.oradea\":{\"id\":\"cluj_press.oradea\",\"newPage\":true,\"options\":[{\"id\":\"@cluj_press.march\",\"title\":\"Send the grain and take the first train to Cluj.\"},{\"id\":\"@cluj_press.hold_station\",\"title\":\"Hold Oradea and send one battalion back to Szolnok.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The line to Cluj\"},{\"type\":\"paragraph\",\"content\":\"Our battalions have taken Oradea. The Romanian patrols pulled up the rails before leaving. The railwaymen can put them back by morning if we feed the repair crews.\"}]},\"transylvanian_delegation.force\":{\"id\":\"transylvanian_delegation.force\",\"viewIf\":{\"$code\":\"return ((Q['tr'] || 0)===2);\"},\"chooseIf\":{\"$code\":\"return ((Q['votes'] || 0) > 1);\"},\"unavailableSubtitle\":\"Our last union delegate refuses to sign a military decree.\",\"onArrival\":[{\"$code\":\"window.Line.delegate(Q,'tr','forced');\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"transylvanian_delegation\":{\"id\":\"transylvanian_delegation\",\"type\":\"scene\",\"title\":\"The Transylvanian delegation\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/3/3b/Hermannstadt_-_Kempel_Kaserne.jpg\",\"options\":[{\"id\":\"@transylvanian_delegation.admit\",\"title\":\"Accept their terms and admit Transylvania.\"},{\"id\":\"@transylvanian_delegation.force\",\"title\":\"Sign with the commandant’s delegates.\"},{\"id\":\"@transylvanian_delegation.independent\",\"title\":\"Leave Transylvania outside the federation.\"},{\"id\":\"@transylvanian_delegation.romania\",\"title\":\"Agree to the union of all Transylvania with Romania.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The Transylvanian delegation\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The council in Sibiu \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The council in Cluj \",\"predicate\":1},\" has sent two schoolteachers to Budapest to discuss the charter. Neither has drawn a salary in six months.\"]},{\"type\":\"paragraph\",\"content\":[\"The districts will join if we pay what the teachers are owed and leave future appointments to the local councils. \",{\"type\":\"conditional\",\"content\":\"The railwaymen also insist on the withdrawal of our guards. \",\"predicate\":2},\" \",{\"type\":\"conditional\",\"content\":\"The tenants are still waiting for their deeds. \",\"predicate\":3},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Our commandant has sent a rival delegation. \",\"predicate\":4},\" \",{\"type\":\"conditional\",\"content\":\"The teachers ask us to seat the suspended delegates.\",\"predicate\":5}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['partition'] || 0) > 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['partition'] || 0)===0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['partition'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['local_land'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['tr'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cuts'] || 0) > 0);\"}}]}},\"transylvanian_question.recall_column\":{\"id\":\"transylvanian_question.recall_column\",\"onArrival\":[{\"$code\":\"if(Q.detachment){ Q.railhead=0; Q.r++; Q.army=Q.r; Q.detachment=0; }\"}],\"goTo\":[{\"id\":\"transylvanian_question\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"e_hunger.crack_police\":{\"id\":\"e_hunger.crack_police\",\"onArrival\":[{\"$code\":\"Q['workers'] = (Q['workers'] || 0) + 1;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) + 3;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 4;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We stand by the ban and condemn the beating of prisoners. In the working-class districts many take our statement as an admission that the arrests were a mistake.\",\"type\":\"paragraph\"}},\"v_decrees.limit\":{\"id\":\"v_decrees.limit\",\"chooseIf\":{\"$code\":\"return ((Q['right_strength'] || 0) >= 25);\"},\"unavailableSubtitle\":\"The Right lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 1;\\nQ['sd_influence'] = (Q['sd_influence'] || 0) + 2;\\nQ['order'] = (Q['order'] || 0) - 1;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 8;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 5;\\nQ['right_strength'] = (Q['right_strength'] || 0) + 2;\"}],\"options\":[{\"id\":\"@local_election\",\"title\":\"Turn to the council elections.\"}],\"content\":{\"content\":\"Kun refuses to limit the powers of the tribunals. The unions take up the cases of the men already under arrest.\",\"type\":\"paragraph\"}},\"v_decrees\":{\"id\":\"v_decrees\",\"type\":\"scene\",\"title\":\"The Decrees\",\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/0/0a/Bela-kun-republica-sovi%C3%A9tica--outlawsdiary00tormuoft.jpg\",\"subtitle\":\"The Soviet Republic begins to govern\",\"newPage\":true,\"options\":[{\"id\":\"@v_decrees.nationalize\",\"title\":\"Support the nationalizations and workers' control of the factories.\"},{\"id\":\"@v_decrees.landcall\",\"title\":\"Demand that the land be given to the peasants, and that the economic program be moderated.\"},{\"id\":\"@v_decrees.limit\",\"title\":\"Demand limits on the powers of the revolutionary tribunals.\"},{\"id\":\"@v_decrees.supervision\",\"title\":\"Ask the shop stewards to hear disputes over the decrees.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The Decrees\"},{\"type\":\"paragraph\",\"content\":[\"The Hungarian Soviet Republic has been proclaimed. Béla Kun is Commissar for Foreign Affairs, and in practice the most powerful man in it. Social Democrats hold most of the ministries and control the unions. The Council nationalizes the banks and large firms, takes over the church schools and bans the sale of alcohol. \",{\"type\":\"conditional\",\"content\":\"The new smallholders keep their land. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The cooperatives keep their elected boards. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"The Council has yet to decide what to do with the estates. \",\"predicate\":2},\"\"]},{\"type\":\"paragraph\",\"content\":\"Tibor Szamuely's detachment, the \\\"Lenin Boys\\\", travels through the provinces with revolutionary tribunals.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The conditions in our merger agreement are still on paper, but it is getting harder to enforce them. \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"We merged without conditions, so our objections carry little weight at the table.\",\"predicate\":4}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['path'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['path'] || 0)===3);\"}}]}},\"e_vix.refuse\":{\"id\":\"e_vix.refuse\",\"onArrival\":[{\"$code\":\"Q['right_strength'] = (Q['right_strength'] || 0) + 5;\\nQ['path'] = 4;\\nQ['path_sd'] = 1;\\nQ['sd_influence'] = 0;\\nQ['legitimacy'] = (Q['legitimacy'] || 0) + 1;\\nQ['order'] = (Q['order'] || 0) - 1;\\nQ['kmp'] = (Q['kmp'] || 0) + 2;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) + 8;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) + 5;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) - 5;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":[{\"type\":\"paragraph\",\"content\":\"We decline to form a government and call for elections to a Constituent Assembly. Károlyi has left office and the Communists are out in the streets demanding power for the councils.\"},{\"type\":\"paragraph\",\"content\":\"For a day Budapest has no government.\"}]},\"e_vix\":{\"id\":\"e_vix\",\"type\":\"scene\",\"title\":\"The Vix Note\",\"faceImage\":\"https://www.marxists.org/subject/art/posters/hungary/brother-help-1.jpg\",\"subtitle\":\"The Entente's demands\",\"newPage\":true,\"options\":[{\"id\":\"@e_vix.sd_gov\",\"title\":\"Form a Social Democratic government on our own, and keep negotiating with the Entente.\"},{\"id\":\"@e_vix.conditional\",\"title\":\"Merge with the Communists, on the condition that they accept a national assembly, the right of village assemblies to settle land disputes, and limits on the use of terror.\"},{\"id\":\"@e_vix.unconditional\",\"title\":\"Merge with the Communists without conditions. Only Russia and a Red Army can save the country now.\"},{\"id\":\"@e_vix.refuse\",\"title\":\"Refuse to take power, and call for elections to a Constituent Assembly.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The Vix Note\"},{\"type\":\"paragraph\",\"content\":\"On March 20, the Entente's representative in Budapest, Lieutenant Colonel Fernand Vix, delivers a note to the Károlyi government. The Entente demands that our army give up more of eastern Hungary to make way for a neutral zone. Few people in Budapest expect us to get the land back.\"},{\"type\":\"paragraph\",\"content\":\"Károlyi refuses to accept the terms. His government is resigning and we have been asked to form a new one. Can we govern alone? The Communist leaders are still in prison, but they have considerable support among the soldiers and the unemployed in Budapest.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Garami says that it would be suicide to rely on Russia against the Entente. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Landler and the factory delegates want us to reach an agreement with Kun.\",\"predicate\":1}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['right_strength'] || 0) > (Q['left_strength'] || 0)) && ((Q['right_strength'] || 0) > (Q['center_strength'] || 0)));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['left_strength'] || 0) > (Q['right_strength'] || 0)) && ((Q['left_strength'] || 0) > (Q['center_strength'] || 0)));\"}}]}},\"local_election.returns\":{\"id\":\"local_election.returns\",\"newPage\":true,\"options\":[{\"id\":\"@work\",\"title\":\"Return to the party office.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The local returns\"},{\"type\":\"paragraph\",\"content\":[\"Our secretaries have been going over the names. Of every hundred delegates elected, about \",{\"type\":\"insert\",\"insert\":0},\" will vote with the Social Democrats.\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"At the busiest works the men voted at the change of shift. The night crew insisted on hearing all the speeches again. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"In the villages our organizers found a ready audience among the families who got land this winter. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"At several estates the first question was when the men could expect plots of their own. \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"The joint list went through in time for the soldiers to leave for the front. Several of Kun’s men now sit for districts where we used to have every seat. \",\"predicate\":4},\"\"]},{\"type\":\"paragraph\",\"content\":\"The town and county councils must still choose their delegates to the national congress.\"}],\"stateDependencies\":[{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['councilShare'] || 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['localVote'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['localVote'] || 0)===2) && ((Q['land'] || 0)===1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['localVote'] || 0)===2) && ((Q['land'] || 0) != 1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['localVote'] || 0)===3);\"}}]}},\"local_election\":{\"id\":\"local_election\",\"type\":\"scene\",\"title\":\"The council elections\",\"newPage\":true,\"options\":[{\"id\":\"@local_election.shops\",\"title\":\"Ask each union to choose its own candidates.\"},{\"id\":\"@local_election.county\",\"title\":\"Send our organizers out to the villages.\"},{\"id\":\"@local_election.joint\",\"title\":\"Accept the list drawn up with Kun.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The council elections\"},{\"type\":\"paragraph\",\"content\":\"On April 7 the workers, soldiers and farm laborers elect their local councils. Women may vote on the same terms as men. Employers have been struck off the rolls.\"},{\"type\":\"paragraph\",\"content\":\"We have merged with the Communists. In the metalworkers’ hall the secretary reads out the party list. Someone asks who put it together.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The men who led the campaign for the eight-hour day have brought a list of their own. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The farm workers’ branches have sent in their nominations by post.\",\"predicate\":1}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['hours'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['ruralBranch'] || 0)===1);\"}}]}},\"army_bill.inquiry\":{\"id\":\"army_bill.inquiry\",\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,3,3);\"}],\"options\":[{\"id\":\"@tenancy\",\"title\":\"Continue\"}],\"content\":{\"content\":{\"type\":\"paragraph\",\"content\":[\"The hearings run on for weeks. Three railwaymen identify an officer who had them beaten at Szeged. His appointment is held up. \",{\"type\":\"conditional\",\"content\":\"Károlyi obtains copies of the French reports on the other officers.\",\"predicate\":0}]},\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['foreignOurs'] || 0)===0) && ((Q['cabinet'] || 0) != 6));\"}}]}},\"assembly_vote.independence\":{\"id\":\"assembly_vote.independence\",\"viewIf\":{\"$code\":\"return ((Q['majority'] || 0)===0);\"},\"chooseIf\":{\"$code\":\"return (((Q['indSeats'] || 0) >= 101) && ((Q['karolyiRefusal'] || 0)===0));\"},\"unavailableSubtitle\":{\"content\":[{\"type\":\"conditional\",\"content\":\"We lack a majority. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Károlyi refuses to work with the men who negotiated with Szeged.\",\"predicate\":1}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['indSeats'] || 0) < 101);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['indSeats'] || 0) >= 101);\"}}]},\"onArrival\":[{\"$code\":\"Q['talks'] = 3;\"}],\"goTo\":[{\"id\":\"assembly_vote.talks_table\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"electoral_roll.appeal\":{\"id\":\"electoral_roll.appeal\",\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,6,3);\"}],\"options\":[{\"id\":\"@second_campaign\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The printers work through the night to get the forms out. By the deadline most of our members are back on the register.\",\"type\":\"paragraph\"}},\"electoral_roll\":{\"id\":\"electoral_roll\",\"type\":\"scene\",\"title\":\"The electoral register\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['repStage'] = 6;\"}],\"options\":[{\"id\":\"@electoral_roll.equal\",\"title\":\"Restore the old rolls and let every party stand.\"},{\"id\":\"@electoral_roll.restrict\",\"title\":\"Accept the revised lists.\"},{\"id\":\"@electoral_roll.clerks\",\"title\":\"Send clerks from the Interior Ministry to register lodgers at home.\"},{\"id\":\"@electoral_roll.appeal\",\"title\":\"Have the union branches file an appeal for each lodger.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The electoral register\"},{\"type\":\"paragraph\",\"content\":\"The Assembly has called an election for May. In the industrial suburbs the clerks have struck the names of lodgers off the rolls. Some have lived in the same house since before the war.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The KMP has called its deputies back to Budapest. Several of them have lost their own votes. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The Communists have petitioned for the right to stand again. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"Jászi threatens to resign if we let the new lists stand. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"Two months’ pay is due to the railway shops. The opposition papers print the unpaid bills on the front page.\",\"predicate\":3}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cabinet'] || 0)===7);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['banned'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['cabinet'] || 0)===2) || ((Q['cabinet'] || 0)===5));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['repDebt'] || 0) >= 3);\"}}]}},\"housing_bill.lodgings\":{\"id\":\"housing_bill.lodgings\",\"viewIf\":{\"$code\":\"return ((Q['laborOurs'] || 0)===1);\"},\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,8,5);\"}],\"options\":[{\"id\":\"@oath\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Our labor inspectors find two empty office buildings beside the depot. The tram company agrees to convert them after a day’s strike.\",\"type\":\"paragraph\"}},\"oath.frontiers\":{\"id\":\"oath.frontiers\",\"viewIf\":{\"$code\":\"return ((Q['foreignOurs'] || 0)===1);\"},\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,9,5);\"}],\"goTo\":[{\"id\":\"republic_end\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"short_time.wages\":{\"id\":\"short_time.wages\",\"viewIf\":{\"$code\":\"return ((Q['laborOurs'] || 0)===1);\"},\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,5,5);\"}],\"options\":[{\"id\":\"@electoral_roll\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The foremen agree to keep all the men on the books. On Friday the pay clerk opens a second window for the state allowance.\",\"type\":\"paragraph\"}},\"tenancy.seed\":{\"id\":\"tenancy.seed\",\"viewIf\":{\"$code\":\"return ((Q['agricultureOurs'] || 0)===1);\"},\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,4,6);\"}],\"options\":[{\"id\":\"@short_time\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The Agriculture Ministry lends the seed until harvest. The mills in Budapest have to wait another week for their grain.\",\"type\":\"paragraph\"}},\"officers_plot.a3\":{\"id\":\"officers_plot.a3\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['workers'] = (Q['workers'] || 0) - 2;\\nQ['front'] = (Q['front'] || 0) + 1;\\nQ['vienna'] = (Q['vienna'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The streets empty. The conspirators have to walk to the barracks, where the men refuse to let them in.\",\"type\":\"paragraph\"}},\"officers_plot\":{\"id\":\"officers_plot\",\"type\":\"scene\",\"title\":\"The officers’ plot\",\"newPage\":true,\"options\":[{\"id\":\"@officers_plot.a0\",\"title\":\"Have the factory guards occupy the exchange.\"},{\"id\":\"@officers_plot.a1\",\"title\":\"Recall the best battalion from the front.\"},{\"id\":\"@officers_plot.a2\",\"title\":\"Give Kun emergency powers.\"},{\"id\":\"@officers_plot.a3\",\"title\":\"Call a general strike.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The officers’ plot\"},{\"type\":\"paragraph\",\"content\":\"A colonel has turned up at the telephone exchange with orders to disconnect the Council offices. The operator alerts us before carrying out the order.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":[\"White troops are already moving toward the capital. \",{\"type\":\"conditional\",\"content\":\"Böhm says that taking any men off the line now would leave the road into Budapest open. \",\"predicate\":1},\" \"],\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The nearest White troops are still some distance from the city.\",\"predicate\":2}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['front'] || 0) >= 2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['front'] || 0) >= 3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['front'] || 0) < 2);\"}}]}},\"pass.a3\":{\"id\":\"pass.a3\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['army'] = (Q['army'] || 0) - 1;\\nQ['workers'] = (Q['workers'] || 0) + 1;\"}],\"options\":[{\"id\":\"@committee_check\",\"title\":\"Read the next dispatch.\"}],\"content\":{\"content\":\"The last stretcher party comes in at midnight. We can still see the fires on the other side of the pass.\",\"type\":\"paragraph\"}},\"pass\":{\"id\":\"pass\",\"type\":\"scene\",\"title\":\"The Verecke Pass\",\"newPage\":true,\"options\":[{\"id\":\"@pass.a0\",\"title\":\"Send the armored train through the cutting.\"},{\"id\":\"@pass.a1\",\"title\":\"Ask the Slovak volunteers to take us round by the old customs path.\"},{\"id\":\"@pass.a2\",\"title\":\"Press on up the road.\"},{\"id\":\"@pass.a3\",\"title\":\"Break off the attack.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The Verecke Pass\"},{\"type\":\"paragraph\",\"content\":\"The fog has lifted. From the ridge our men can see the Ukrainian column in the valley below. A Polish detachment still holds the road between them. Our field telephone works well enough for us to hear the firing.\"}]},\"spring_offensive.a3\":{\"id\":\"spring_offensive.a3\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['front'] = (Q['front'] || 0) + 1;\\nQ['bread'] = (Q['bread'] || 0) + 2;\\nQ['army'] = (Q['army'] || 0) + 1;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The schools in the next town are requisitioned as billets.\",\"type\":\"paragraph\"}},\"spring_offensive\":{\"id\":\"spring_offensive\",\"type\":\"scene\",\"title\":\"The spring offensive\",\"newPage\":true,\"options\":[{\"id\":\"@spring_offensive.a0\",\"title\":\"Run the armored train up to the embankment.\"},{\"id\":\"@spring_offensive.a1\",\"title\":\"Call out the factory guards.\"},{\"id\":\"@spring_offensive.a2\",\"title\":\"Commit the regulars.\"},{\"id\":\"@spring_offensive.a3\",\"title\":\"Fall back and cover the evacuation.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The spring offensive\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The National Army is advancing along the embankment. Our left has lost contact with headquarters. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The National Army has come out of its winter quarters. The first shells have fallen in the goods yard at Szeged. \",\"predicate\":1},\" Böhm asks for the reserve.\"]},{\"type\":\"paragraph\",\"content\":{\"type\":\"conditional\",\"content\":\"The battalion that took the bridge is still short of officers.\",\"predicate\":2}}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['front'] || 0) > 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['front'] || 0) <= 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['wounded'] || 0)===1);\"}}]}},\"siege.a3\":{\"id\":\"siege.a3\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['front'] = 4;\"}],\"options\":[{\"id\":\"@interval\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We adjourn without setting a date for the next meeting.\",\"type\":\"paragraph\"}},\"siege\":{\"id\":\"siege\",\"type\":\"scene\",\"title\":\"The defense of Budapest\",\"newPage\":true,\"options\":[{\"id\":\"@siege.a0\",\"title\":\"Stay. Send the garrison forward.\"},{\"id\":\"@siege.a1\",\"title\":\"Ask Košice to honor the treaty.\"},{\"id\":\"@siege.a2\",\"title\":\"Arm the district councils.\"},{\"id\":\"@siege.a3\",\"title\":\"Evacuate the Council.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The defense of Budapest\"},{\"type\":\"paragraph\",\"content\":\"The National Army has reached the suburbs. The garrison at the eastern station has enough cartridges for one more engagement. Böhm asks whether the Council intends to stay in Budapest.\"}]},\"czech_counterattack.a3\":{\"id\":\"czech_counterattack.a3\",\"viewIf\":{\"$code\":\"return !!window.Line.card(Q).choices[3] && !window.Line.card(Q).choices[3].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[3].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,3);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"czech_counterattack\":{\"id\":\"czech_counterattack\",\"type\":\"scene\",\"title\":\"Discharge papers\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/1/12/Hungarian-Romanian_War_of_1919_%28National_Military_Museum_Collection%29_36.jpg\",\"options\":[{\"id\":\"@czech_counterattack.a0\",\"title\":\"Motion0\"},{\"id\":\"@czech_counterattack.a1\",\"title\":\"Motion1\"},{\"id\":\"@czech_counterattack.a2\",\"title\":\"Motion2\"},{\"id\":\"@czech_counterattack.a3\",\"title\":\"Motion3\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Discharge papers\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"predeal.back\":{\"id\":\"predeal.back\",\"onArrival\":[{\"$code\":\"window.Line.passOrder(Q,'back');\"}],\"options\":[{\"id\":\"@danube_route\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The wounded leave on the last train for Cluj. Romanian troops take the pass and the railway to Ploiești.\",\"type\":\"paragraph\"}},\"predeal\":{\"id\":\"predeal\",\"type\":\"scene\",\"title\":\"The Predeal Pass\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/3/34/Tropas-rumanas-c%C3%A1rpatos--rumaniassacrific00neguuoft.png\",\"onArrival\":[{\"$code\":\"window.Line.recon(Q);\"}],\"options\":[{\"id\":\"@predeal.storm\",\"title\":\"Storm the ridge before the second battery arrives.\"},{\"id\":\"@predeal.hold\",\"title\":\"Dig in above Brașov and wait for the Romanian attack.\"},{\"id\":\"@predeal.trap\",\"title\":\"Let the advance guard into the station, then cut the line behind it.\"},{\"id\":\"@predeal.back\",\"title\":\"Take the wounded with us and withdraw to Cluj.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The Predeal Pass\"},{\"type\":\"paragraph\",\"content\":\"Romanian mountain troops hold the ridge above the railway at Predeal. Their guns have forced our first train to stop short of the tunnel. A second battery is coming up the road.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The railwaymen have been on strike since we annexed Transylvania. Soldiers now guard every bridge. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The tunnel guards have joined the tenants in demanding title to the land they farm. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"None of the villagers will guide us around the ridge. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"Local shepherds have shown us a path behind the Romanian guns. \",\"predicate\":3},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The men from the Tisza have slept only two nights this week. \",\"predicate\":4},{\"type\":\"conditional\",\"content\":\"Our artillery has arrived at the station. \",\"predicate\":5},{\"type\":\"conditional\",\"content\":\"Our field guns are still waiting for a train.\",\"predicate\":6}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['annexed'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['annexed'] || 0)===1) && ((Q['local_land'] || 0)===3));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['guides'] || 0)===0) && ((Q['annexed'] || 0)===0));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['guides'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['spent'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['spent'] || 0)===0) && ((Q['rail'] || 0)===2));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['rail'] || 0) != 2);\"}}]}},\"western_front.a3\":{\"id\":\"western_front.a3\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[3].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[3].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,3);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"root.begin\":{\"id\":\"root.begin\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q.right_strength = 30;\\nQ.center_strength = 45;\\nQ.left_strength = 25;\\nQ.right_dissent = 12;\\nQ.center_dissent = 12;\\nQ.left_dissent = 12;\\nQ.crisis_cooldown = 0;\\nQ.right_crises = 0;\\nQ.center_crises = 0;\\nQ.left_crises = 0;\\nQ.started = 1;\\nQ.step = 1;\\nQ.workers = 5;\\nQ.peasants = 2;\\nQ.legitimacy = 5;\\nQ.entente = 4;\\nQ.army = 1;\\nQ.kmp = 1;\\nQ.unity = 7;\\nQ.order = 4;\\nQ.sd_influence = 0;\\nQ.path = 0;\\nQ.kun_contact = 0;\\nQ.trade_union_gov = 0;\\nQ.danube=0;Q.land = 0;\\nQ.kun_policy = 1;\\nQ.path_sd = 0;\\nQ.stance = 0;\\nQ.exile_prep = 0;\\nQ.smuts = 0;\\nQ.sentDelegation = 0;\\nQ.alliedSponsor = 0;\\nQ.north = 0;\\nQ.terror_hard = 0;\\nQ.szeged_deal = 0;\\nQ.ending = 0;\\nQ.talks_text = 0;\\nQ.actions_left = 1;\\nQ.advisor_timer = 0;\\nQ.peidl_advisor = 0;\\nQ.landler_advisor = 0;\\nQ.garami_advisor = 1;\\nQ.kunfi_advisor = 1;\\nQ.bohm_advisor = 1;\\nQ.weltner_advisor = 1;\\nwindow.Caucus.reset(Q);\\nwindow.Ballot.reset(Q);\"}],\"options\":[{\"id\":\"@tick\",\"title\":\"Open the meeting.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The party executive\"},{\"type\":\"paragraph\",\"content\":\"The party executive meets to consider Károlyi's offer. Garami wants to know which ministries we will receive. Kunfi, just back from a meeting of factory delegates, doubts that Károlyi is in a position to offer anything.\"},{\"type\":\"paragraph\",\"content\":\"Much depends on how the trade unions vote. So far, most of their delegates have said very little.\"}]},\"root\":{\"id\":\"root\",\"type\":\"scene\",\"title\":\"Root Scene\",\"newPage\":true,\"goTo\":[{\"id\":\"main\",\"predicate\":{\"$code\":\"return ((Q['started'] || 0)===1);\"}},{\"id\":\"root.start_menu\",\"predicate\":{\"$code\":\"return ((Q['started'] || 0)===0);\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"conclusion.north\":{\"id\":\"conclusion.north\",\"newPage\":true,\"options\":[{\"id\":\"@conclusion.report\",\"title\":\"Read the party report.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The Slovak councils\"},{\"type\":\"paragraph\",\"content\":[\"Once again the Slovak councils have made their own arrangements for fuel. \",{\"type\":\"conditional\",\"content\":\"Under the new treaty their delegates sit with ours on the joint defense council. \",\"predicate\":0},\" Prague still refuses to receive them.\"]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['partner'] || 0)===2);\"}}]}},\"roster.remove_weltner\":{\"id\":\"roster.remove_weltner\",\"title\":\"Jakab Weltner (center)\",\"subtitle\":\"The party paper and union shops\",\"viewIf\":{\"$code\":\"return (((Q['weltner_advisor'] || 0)===1) && ((Q['candidates'] || 0) > 0));\"},\"onArrival\":[{\"$code\":\"Q.replacing = 'weltner';\"}],\"goTo\":[{\"id\":\"roster.pick\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"final.failed\":{\"id\":\"final.failed\",\"newPage\":true,\"options\":[{\"id\":\"@final.outcome\",\"title\":\"Report back to the party executive.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The talks break down\"},{\"type\":\"paragraph\",\"content\":\"We ask the Allies to guarantee a ceasefire. The French mission will pass on our letters, but it refuses to press Bucharest for a halt to the advance.\"},{\"type\":\"paragraph\",\"content\":{\"type\":\"conditional\",\"content\":\"Our factory guards are still holding the line.\",\"predicate\":0}}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['rally'] || 0)===1);\"}}]}},\"right_to_leave.a4\":{\"id\":\"right_to_leave.a4\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[4].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[4].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,4);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"right_to_leave\":{\"id\":\"right_to_leave\",\"type\":\"scene\",\"title\":\"The right to leave\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/b/b7/Bela.Kun.Revolution.1919.jpg\",\"options\":[{\"id\":\"@right_to_leave.a0\",\"title\":\"Motion0\"},{\"id\":\"@right_to_leave.a1\",\"title\":\"Motion1\"},{\"id\":\"@right_to_leave.a2\",\"title\":\"Motion2\"},{\"id\":\"@right_to_leave.a3\",\"title\":\"Motion3\"},{\"id\":\"@right_to_leave.a4\",\"title\":\"Motion4\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The right to leave\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"occupation_costs.a4\":{\"id\":\"occupation_costs.a4\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[4].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[4].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,4);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"border_offices.timber\":{\"id\":\"border_offices.timber\",\"viewIf\":{\"$code\":\"return ((Q['partition'] || 0) > 0);\"},\"onArrival\":[{\"$code\":\"window.Line.borderOffice(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"cluj_press.march\":{\"id\":\"cluj_press.march\",\"chooseIf\":{\"$code\":\"return ((Q['grain'] || 0) >= 1);\"},\"unavailableSubtitle\":\"There is no grain for the repair crews.\",\"onArrival\":[{\"$code\":\"window.Line.oradea(Q,true);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"transylvanian_question.a2\":{\"id\":\"transylvanian_question.a2\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[2].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,2);\"}],\"goTo\":[{\"id\":\"cluj_land\",\"predicate\":{\"$code\":\"return (((Q['tr'] || 0)===2) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"predeal\",\"predicate\":{\"$code\":\"return ((((Q['tr'] || 0)===3) && ((Q['ended'] || 0)===0)) && ((Q['d'] || 0) >= 2));\"}},{\"id\":\"danube_route\",\"predicate\":{\"$code\":\"return ((((Q['tr'] || 0) < 2) || ((Q['ended'] || 0)===1)) || ((Q['d'] || 0) < 2));\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"e_hunger.crack_silent\":{\"id\":\"e_hunger.crack_silent\",\"onArrival\":[{\"$code\":\"Q['kmp'] = (Q['kmp'] || 0) + 1;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) + 4;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"We say nothing. The Communists circulate their account of the arrests, and the printers ask why we have left them to answer it alone.\",\"type\":\"paragraph\"}},\"army_bill.observers\":{\"id\":\"army_bill.observers\",\"viewIf\":{\"$code\":\"return ((Q['foreignOurs'] || 0)===1);\"},\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,3,5);\"}],\"options\":[{\"id\":\"@tenancy\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Our Foreign Ministry sends the list of officers to the Allied missions. Horthy agrees to separate interviews with each officer. Several refuse to attend.\",\"type\":\"paragraph\"}},\"assembly_vote.farms\":{\"id\":\"assembly_vote.farms\",\"viewIf\":{\"$code\":\"return ((Q['majority'] || 0)===0);\"},\"chooseIf\":{\"$code\":\"return (((Q['smallSeats'] || 0) >= 101) && ((Q['land'] || 0) != 2));\"},\"unavailableSubtitle\":{\"content\":[{\"type\":\"conditional\",\"content\":\"The Smallholders refuse to serve while the estates are run as cooperatives. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"We lack a majority.\",\"predicate\":1}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0) != 2);\"}}]},\"onArrival\":[{\"$code\":\"Q['talks'] = 4;\"}],\"goTo\":[{\"id\":\"assembly_vote.talks_table\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"housing_bill.bailiffs\":{\"id\":\"housing_bill.bailiffs\",\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,8,3);\"}],\"options\":[{\"id\":\"@oath\",\"title\":\"Continue\"}],\"content\":{\"content\":\"When the bailiff arrives, every tram on the street has stopped. The police commissioner asks the garrison for help.\",\"type\":\"paragraph\"}},\"housing_bill\":{\"id\":\"housing_bill\",\"type\":\"scene\",\"title\":\"Rooms to let\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['repStage'] = 8;\"}],\"options\":[{\"id\":\"@housing_bill.build\",\"title\":\"Build municipal flats with a loan from the treasury.\"},{\"id\":\"@housing_bill.release\",\"title\":\"Vote to lift the rent controls.\"},{\"id\":\"@housing_bill.timber\",\"title\":\"Divert timber from the state forests to finish the city flats.\"},{\"id\":\"@housing_bill.lodgings\",\"title\":\"Make the tram company house its employees.\"},{\"id\":\"@housing_bill.bailiffs\",\"title\":\"Have the unions block evictions.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"Rooms to let\"},{\"type\":\"paragraph\",\"content\":\"A tram conductor in Budapest pays more for his room than he did for a whole flat before the war. The tenants’ association has sent him to speak for the families facing eviction.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Communist ministers have signed the tenants’ petition to keep rents down. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The cabinet has refused to hear him. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"Szabó asks why the villages should pay to house the capital.\",\"predicate\":2}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cabinet'] || 0)===7);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cabinet'] || 0)===6);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cabinet'] || 0)===4);\"}}]}},\"oath.guarantee\":{\"id\":\"oath.guarantee\",\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,9,3);\"}],\"options\":[{\"id\":\"@republic_end\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The president receives the Allied representatives while the Assembly sits in closed session.\",\"type\":\"paragraph\"}},\"oath\":{\"id\":\"oath\",\"type\":\"scene\",\"title\":\"The oath\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['repStage'] = 9;\"}],\"options\":[{\"id\":\"@oath.army\",\"title\":\"Vote to dismiss the officers. Call up the reserves.\"},{\"id\":\"@oath.unions\",\"title\":\"Call a general strike until the officers resign.\"},{\"id\":\"@oath.police\",\"title\":\"Put the Budapest police in charge of the bridges and stations.\"},{\"id\":\"@oath.frontiers\",\"title\":\"Ask the neighboring governments to close the frontier to the officers.\"},{\"id\":\"@oath.guarantee\",\"title\":\"Ask the Allied missions to recognize only officers who take the oath.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The oath\"},{\"type\":\"paragraph\",\"content\":[\"Parliament has ordered every officer to swear allegiance to the republic. \",{\"type\":\"conditional\",\"content\":\"The regiments we took over from Horthy refuse as a body. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Several officers in the southern garrisons say their old oath to the king still binds them. \",\"predicate\":1},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The ministry needs our votes to dismiss the officers. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"The president asks whether he can rely on the Budapest garrison. \",\"predicate\":3},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"We still have the call-up papers for the brigade we formed at Szeged. \",\"predicate\":4},{\"type\":\"conditional\",\"content\":\"We ask the Allied commission for permission to call up the reserves. They refuse.\",\"predicate\":5}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['officers'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['officers'] || 0) != 2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cabinet'] || 0)===6);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cabinet'] || 0) != 6);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['augustTreaty'] || 0)===1) && ((Q['reservePermit'] || 0)===1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['augustTreaty'] || 0)===1) && ((Q['reservePermit'] || 0)===0));\"}}]}},\"short_time.out\":{\"id\":\"short_time.out\",\"viewIf\":{\"$code\":\"return ((Q['cabinet'] || 0)===6);\"},\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,5,4);\"}],\"options\":[{\"id\":\"@electoral_roll\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The foundries join the strike. By the second week the minister agrees to receive a delegation of the unemployed.\",\"type\":\"paragraph\"}},\"short_time\":{\"id\":\"short_time\",\"type\":\"scene\",\"title\":\"Short time at the works\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['repStage'] = 5;\"}],\"options\":[{\"id\":\"@short_time.orders\",\"title\":\"Place a public order for railway equipment.\"},{\"id\":\"@short_time.savings\",\"title\":\"Back the employers’ plan to lay off men.\"},{\"id\":\"@short_time.rotate\",\"title\":\"Ask the unions to share the work among all the men.\"},{\"id\":\"@short_time.wages\",\"title\":\"Have the Labor Ministry pay part of the lost wages.\"},{\"id\":\"@short_time.out\",\"title\":\"Call a strike against dismissals.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"Short time at the works\"},{\"type\":\"paragraph\",\"content\":\"The engineering works at Csepel have orders for three days a week. On Friday the men queue twice, once for their wages and once for bread on credit.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Communist deputies have joined the pickets outside the works. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The Communist Minister of Labor has promised the men that nobody will lose his job. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"We won the eight-hour day. The men ask what we can do about the three-day week. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"The ministry proposes to let the employers dismiss the newest hands first.\",\"predicate\":3}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['cabinet'] || 0)===7) && ((Q['laborOurs'] || 0)===1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['cabinet'] || 0)===7) && ((Q['laborOurs'] || 0)===0));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['hours'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cabinet'] || 0)===6);\"}}]}},\"tenancy.tenants\":{\"id\":\"tenancy.tenants\",\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,4,4);\"}],\"options\":[{\"id\":\"@short_time\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The farmhands agree to stay through the harvest for a share of the grain. In the next county the men have already asked for copies of the agreement.\",\"type\":\"paragraph\"}},\"western_front.a4\":{\"id\":\"western_front.a4\",\"viewIf\":{\"$code\":\"return !!window.Line.card(Q).choices[4] && !window.Line.card(Q).choices[4].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[4].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,4);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"western_front\":{\"id\":\"western_front\",\"type\":\"scene\",\"title\":\"The western line\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/6/6e/M%C3%81V_armoured_train.jpg\",\"options\":[{\"id\":\"@western_front.a0\",\"title\":\"Motion0\"},{\"id\":\"@western_front.a1\",\"title\":\"Motion1\"},{\"id\":\"@western_front.a2\",\"title\":\"Motion2\"},{\"id\":\"@western_front.a3\",\"title\":\"Motion3\"},{\"id\":\"@western_front.a4\",\"title\":\"Motion4\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The western line\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"conclusion.east\":{\"id\":\"conclusion.east\",\"newPage\":true,\"options\":[{\"id\":\"@conclusion.report\",\"title\":\"Read the party report.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The eastern line\"},{\"type\":\"paragraph\",\"content\":\"The railway now carries regular consignments from Budapest to Soviet Ukraine. Our comrades abroad have made little progress of their own.\"}]},\"roster.remove_peidl\":{\"id\":\"roster.remove_peidl\",\"title\":\"Gyula Peidl (right)\",\"subtitle\":\"Aid for the unemployed and the printers’ union\",\"viewIf\":{\"$code\":\"return (((Q['peidl_advisor'] || 0)===1) && ((Q['candidates'] || 0) > 0));\"},\"onArrival\":[{\"$code\":\"Q.replacing = 'peidl';\"}],\"goTo\":[{\"id\":\"roster.pick\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"final.outcome\":{\"id\":\"final.outcome\",\"goTo\":[{\"id\":\"final.end_sdrep\",\"predicate\":{\"$code\":\"return ((Q['ending'] || 0)===1);\"}},{\"id\":\"final.end_sovsurvive\",\"predicate\":{\"$code\":\"return ((Q['ending'] || 0)===2);\"}},{\"id\":\"final.end_peyer\",\"predicate\":{\"$code\":\"return ((Q['ending'] || 0)===3);\"}},{\"id\":\"final.end_exile\",\"predicate\":{\"$code\":\"return ((Q['ending'] || 0)===4);\"}},{\"id\":\"final.end_terror\",\"predicate\":{\"$code\":\"return ((Q['ending'] || 0)===5);\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"occupation_costs.cluj_vote\":{\"id\":\"occupation_costs.cluj_vote\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/3/35/Kolozsvar1900.jpg\",\"options\":[{\"id\":\"@occupation_costs.retain\",\"title\":\"Keep the current borders.\"},{\"id\":\"@occupation_costs.join_ro\",\"title\":\"Let Transylvania join Romania.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The Cluj congress\"},{\"type\":\"paragraph\",\"content\":\"The delegates in Cluj have voted to join the Romanian Socialist Republic. They want Bucharest to let the towns and villages run their schools and elect their judges.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The council in Sibiu supports the Romanian claim to the northern districts. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Bucharest also claims the towns along the border railway. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"Our prefect wants to know whether to pack up the county records.\",\"predicate\":2}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['partition'] || 0) > 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['partium'] || 0) > 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['annexed'] || 0)===1);\"}}]}},\"border_offices.seize\":{\"id\":\"border_offices.seize\",\"viewIf\":{\"$code\":\"return ((Q['partition'] || 0) > 0);\"},\"onArrival\":[{\"$code\":\"window.Line.borderOffice(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"cluj_press.hold_station\":{\"id\":\"cluj_press.hold_station\",\"onArrival\":[{\"$code\":\"window.Line.oradea(Q,false);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"cluj_press\":{\"id\":\"cluj_press\",\"type\":\"scene\",\"title\":\"The Cluj printing works\",\"newPage\":true,\"faceImage\":\"https://www.marxists.org/subject/art/posters/hungary/literacy-1.jpg\",\"options\":[{\"id\":\"@cluj_press.a0\",\"title\":\"Motion0\"},{\"id\":\"@cluj_press.a1\",\"title\":\"Motion1\"},{\"id\":\"@cluj_press.a2\",\"title\":\"Motion2\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The Cluj printing works\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"transylvanian_question.a3\":{\"id\":\"transylvanian_question.a3\",\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[3].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[3].why;\"},\"unavailableSubtitle\":\"Unavailable\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,3);\"}],\"goTo\":[{\"id\":\"cluj_land\",\"predicate\":{\"$code\":\"return (((Q['tr'] || 0)===2) && ((Q['ended'] || 0)===0));\"}},{\"id\":\"predeal\",\"predicate\":{\"$code\":\"return ((((Q['tr'] || 0)===3) && ((Q['ended'] || 0)===0)) && ((Q['d'] || 0) >= 2));\"}},{\"id\":\"danube_route\",\"predicate\":{\"$code\":\"return ((((Q['tr'] || 0) < 2) || ((Q['ended'] || 0)===1)) || ((Q['d'] || 0) < 2));\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"e_hunger.deal\":{\"id\":\"e_hunger.deal\",\"chooseIf\":{\"$code\":\"return ((Q['left_strength'] || 0) >= 25);\"},\"unavailableSubtitle\":\"The Left lacks the support to carry this motion.\",\"onArrival\":[{\"$code\":\"Q['left_strength'] = (Q['left_strength'] || 0) + 5;\\nQ['kun_contact'] = 1;\\nQ['right_dissent'] = (Q['right_dissent'] || 0) + 10;\\nQ['center_dissent'] = (Q['center_dissent'] || 0) + 3;\\nQ['left_dissent'] = (Q['left_dissent'] || 0) - 4;\"}],\"options\":[{\"id\":\"@work\",\"title\":\"Continue\"}],\"content\":{\"content\":\"Two members of the executive visit Kun at the Margit Boulevard prison after dark. By the next party meeting Garami has heard of the visit and wants to know who authorized it.\",\"type\":\"paragraph\"}},\"e_hunger\":{\"id\":\"e_hunger\",\"type\":\"scene\",\"title\":\"Violence at Népszava\",\"faceImage\":\"https://www.marxists.org/subject/art/posters/hungary/work.jpg\",\"subtitle\":\"Winter in Budapest\",\"newPage\":true,\"options\":[{\"id\":\"@e_hunger.fair\",\"title\":\"Protest the treatment of Kun in custody, and demand that the Communists be given a public trial.\"},{\"id\":\"@e_hunger.crack\",\"title\":\"Support the police, and ask the government to ban the Communist Party.\"},{\"id\":\"@e_hunger.deal\",\"title\":\"Arrange for some of our leaders to meet with Kun in prison.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Violence at Népszava\"},{\"type\":\"paragraph\",\"content\":\"The winter is a hard one. Most of the coal mines are in territory occupied by Czechoslovak troops, so there is no heating in the cities and many factories are closed. Unemployment is rising and the lines for bread are getting longer. The Communists are organizing demonstrations of the unemployed.\"},{\"type\":\"paragraph\",\"content\":[\"On February 20, a Communist demonstration marches on the \",{\"type\":\"emphasis-1\",\"content\":\"Népszava\"},\" building, which houses our party's newspaper. Shots are fired between the demonstrators, the newspaper's staff and the police, and several people are killed. The next day, Béla Kun and other Communist leaders are arrested. Newspapers report that detectives beat Kun in custody.\"]}]},\"army_bill.pickets\":{\"id\":\"army_bill.pickets\",\"viewIf\":{\"$code\":\"return ((Q['cabinet'] || 0)===6);\"},\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,3,4);\"}],\"options\":[{\"id\":\"@tenancy\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The trains stop outside the city. The cabinet finds barracks for the men in the provinces, well beyond the reach of the Budapest unions.\",\"type\":\"paragraph\"}},\"army_bill\":{\"id\":\"army_bill\",\"type\":\"scene\",\"title\":\"The officers from Szeged\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['repStage'] = 3;\"}],\"options\":[{\"id\":\"@army_bill.disband\",\"title\":\"Disband the units. Take men into the army one at a time.\"},{\"id\":\"@army_bill.accept\",\"title\":\"Accept Horthy’s offer.\"},{\"id\":\"@army_bill.brigade\",\"title\":\"Pay off the officers and register one reserve brigade.\"},{\"id\":\"@army_bill.inquiry\",\"title\":\"Have the Assembly investigate the officers before they take up their posts.\"},{\"id\":\"@army_bill.observers\",\"title\":\"Ask the Allied missions to send observers to Szeged.\"},{\"id\":\"@army_bill.pickets\",\"title\":\"Ask the railway unions to stop the troop trains.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The officers from Szeged\"},{\"type\":\"paragraph\",\"content\":\"Horthy offers to put his National Army at the disposal of the government. His officers insist on keeping their own commands.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Under the armistice we must break up these units. The Allied commission will let us keep one reserve brigade if we pay off the officers and hand over the rest of their guns. \",\"predicate\":0},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Communist ministers refuse to sign an order admitting Horthy’s men. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"They have brought a copy of the terms we discussed with them last June. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"We hear that the cabinet intends to ask for an exemption. \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"The cabinet has already agreed in principle. Our men in the railway yards know when the first train is due. \",\"predicate\":4},{\"type\":\"conditional\",\"content\":\"The Budapest garrison refuses to admit them to the capital without a written order.\",\"predicate\":5}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['augustTreaty'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cabinet'] || 0)===7);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['szeged_deal'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['cabinet'] || 0)===6) && ((Q['augustTreaty'] || 0)===1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['cabinet'] || 0)===6) && ((Q['augustTreaty'] || 0) != 1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cabinet'] || 0) != 6);\"}}]}},\"assembly_vote.october\":{\"id\":\"assembly_vote.october\",\"viewIf\":{\"$code\":\"return ((Q['majority'] || 0)===0);\"},\"chooseIf\":{\"$code\":\"return ((((Q['liberalSeats'] || 0) >= 101) && ((Q['radicalRefusal'] || 0)===0)) && ((Q['karolyiRefusal'] || 0)===0));\"},\"unavailableSubtitle\":{\"content\":[{\"type\":\"conditional\",\"content\":\"We lack a majority. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Jászi refuses to join us after the dispute over the electoral rolls. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"Károlyi has broken off talks over our dealings with Szeged.\",\"predicate\":2}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['liberalSeats'] || 0) < 101);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['liberalSeats'] || 0) >= 101) && ((Q['radicalRefusal'] || 0)===1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['liberalSeats'] || 0) >= 101) && ((Q['karolyiRefusal'] || 0)===1));\"}}]},\"onArrival\":[{\"$code\":\"Q['talks'] = 5;\"}],\"goTo\":[{\"id\":\"assembly_vote.talks_table\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"tenancy.wait\":{\"id\":\"tenancy.wait\",\"onArrival\":[{\"$code\":\"window.Ballot.policy(Q,4,5);\"}],\"options\":[{\"id\":\"@short_time\",\"title\":\"Continue\"}],\"content\":{\"content\":\"The budget passes without a farm credit. Several villages have sent their petitions straight to the Smallholders.\",\"type\":\"paragraph\"}},\"tenancy\":{\"id\":\"tenancy\",\"type\":\"scene\",\"title\":\"The spring sowing\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q['repStage'] = 4;\"}],\"options\":[{\"id\":\"@tenancy.deeds\",\"title\":\"Divide the estates and compensate the owners in bonds.\"},{\"id\":\"@tenancy.boards\",\"title\":\"Hand the estates to elected cooperatives.\"},{\"id\":\"@tenancy.loans\",\"title\":\"Guarantee loans for seed and tools.\"},{\"id\":\"@tenancy.seed\",\"title\":\"Send seed from the state farms to the villages.\"},{\"id\":\"@tenancy.tenants\",\"title\":\"Organize the farmhands and demand a share of the crop.\"},{\"id\":\"@tenancy.wait\",\"title\":\"Vote against the expense.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The spring sowing\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"A year has passed since the peasants petitioned us for land. At Kápolna they are already sowing their own fields. On the next estate the bailiff still collects the rent. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The new smallholders have their deeds. Many had to sell their horses to pay for seed. At the district bank the manager wants the farm itself as security. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"On the cooperatives the machines are working again. The farmhands who leave at the end of the season have no claim on the harvest. \",\"predicate\":2},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Szabó will take the Smallholders out of the cabinet if we turn the estates into cooperatives. \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"Our deputies can still amend the farm bill in committee.\",\"predicate\":4}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cabinet'] || 0)===4);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cabinet'] || 0)===6);\"}}]}},\"conclusion.home\":{\"id\":\"conclusion.home\",\"newPage\":true,\"options\":[{\"id\":\"@conclusion.report\",\"title\":\"Read the party report.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Socialism in Hungary\"},{\"type\":\"paragraph\",\"content\":\"The foreign delegates to our December congress have all gone home to opposition parties. Four years ago most of them expected to be receiving us in exile by now.\"}]},\"roster.remove_landler\":{\"id\":\"roster.remove_landler\",\"title\":\"Jenő Landler (left)\",\"subtitle\":\"Railways and strikes\",\"viewIf\":{\"$code\":\"return (((Q['landler_advisor'] || 0)===1) && ((Q['candidates'] || 0) > 0));\"},\"onArrival\":[{\"$code\":\"Q.replacing = 'landler';\"}],\"goTo\":[{\"id\":\"roster.pick\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"final.end_sdrep\":{\"id\":\"final.end_sdrep\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/e/e3/Declaration_of_the_Republic_of_Hungary_K%C3%A1rolyi_and_Hock.jpg\",\"options\":[{\"id\":\"@campaign_vote\",\"title\":\"Start the campaign.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The Republic Stands\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"We sign in August. The Romanian columns halt outside Budapest. At the Eastern Station we watch the reservists board the trains home. The Allied officers have already asked us for the keys to the depots. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"We are still in office in August. The Allies have recognized our government and the Romanian army has stayed out of Budapest. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"We have held Budapest through the summer. We still have no word of recognition from Paris. \",\"predicate\":2},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The printing office asks whether we still mean to hold the election on the date we gave them in May. \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"The county offices are at last ready to hold elections to the Constituent Assembly.\",\"predicate\":4}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['augustTreaty'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['augustTreaty'] || 0)===0) && ((Q['rally'] || 0)===0));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['rally'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['mayPolicy'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['mayPolicy'] || 0) != 1);\"}}]}},\"occupation_costs.retain\":{\"id\":\"occupation_costs.retain\",\"onArrival\":[{\"$code\":\"window.Line.settlement(Q,false);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"border_offices.towns\":{\"id\":\"border_offices.towns\",\"viewIf\":{\"$code\":\"return ((Q['annexed'] || 0)===1);\"},\"onArrival\":[{\"$code\":\"window.Line.borderOffice(Q,1);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"transylvanian_question.a4\":{\"id\":\"transylvanian_question.a4\",\"newPage\":true,\"viewIf\":{\"$code\":\"return !window.Line.card(Q).choices[4].hide;\"},\"chooseIf\":{\"$code\":\"return !window.Line.card(Q).choices[4].why;\"},\"unavailableSubtitle\":\"We need a local council and enough flour for the first train.\",\"options\":[{\"id\":\"@transylvanian_question.rail_towns\",\"title\":\"Take Oradea, Satu Mare and the railway between them.\"},{\"id\":\"@transylvanian_question.arad\",\"title\":\"Extend the border through the Partium to Arad.\"},{\"id\":\"@transylvanian_question.north\",\"title\":\"Annex northern Transylvania, including Cluj and Székelyföld.\"},{\"id\":\"@transylvanian_question.back\",\"title\":\"Return to the meeting.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The border with Hungary\"},{\"type\":\"paragraph\",\"content\":\"The railwaymen propose a narrow strip of land along the line from Oradea to Satu Mare. On the second map the strip widens and runs south to Arad.\"},{\"type\":\"paragraph\",\"content\":\"The Székely delegates have brought a third map. Their line passes south of Cluj and runs all the way to the Carpathians.\"}]},\"assembly_vote.oppose\":{\"id\":\"assembly_vote.oppose\",\"viewIf\":{\"$code\":\"return ((Q['majority'] || 0)===0);\"},\"onArrival\":[{\"$code\":\"window.Ballot.form(Q,6);\"}],\"goTo\":[{\"id\":\"assembly_vote.ministry\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"conclusion.report\":{\"id\":\"conclusion.report\",\"newPage\":true,\"options\":[{\"id\":\"@final.credits_end\",\"title\":\"End the game\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"December 1923\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"For the first time the Slovak army is represented at our congress. Its delegates receive a standing ovation. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The former White regiments have elected delegates of their own. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"The White general staff is awaiting trial in Szeged. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"Both sides still keep a guard on the bridge at Szolnok. \",\"predicate\":3},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":[\"We share a frontier with Soviet Ukraine. \",{\"type\":\"conditional\",\"content\":\"Kun can count on the Russian delegation at every congress. \",\"predicate\":5},\" \"],\"predicate\":4},{\"type\":\"conditional\",\"content\":\"Freight from Russia still has to cross a third country to reach us. \",\"predicate\":6},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The old Social Democratic delegates now elect the chairman of the executive. Kun has asked for proportional representation. \",\"predicate\":7},{\"type\":\"conditional\",\"content\":\"Kun retains the chair. The unions have secured two places on the executive for the former MSZDP.\",\"predicate\":8}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['relief'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['relief'] || 0)===4);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['relief'] || 0)===5);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['front'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['link'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['russian'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['link'] || 0)===0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['sd_influence'] || 0) >= 6);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['sd_influence'] || 0) < 6);\"}}]}},\"conclusion\":{\"id\":\"conclusion\",\"type\":\"scene\",\"title\":\"The Congress\",\"newPage\":true,\"onArrival\":[{\"$code\":\"Q.result=Q.sd_influence<=0?1:Q.workers<=0?2:Q.partner&&Q.congress===2?3:Q.congress===2?4:Q.partner?5:Q.link?6:7;\"}],\"goTo\":[{\"id\":\"conclusion.expelled\",\"predicate\":{\"$code\":\"return ((Q['result'] || 0)===1);\"}},{\"id\":\"conclusion.strike\",\"predicate\":{\"$code\":\"return ((Q['result'] || 0)===2);\"}},{\"id\":\"conclusion.danube\",\"predicate\":{\"$code\":\"return ((Q['result'] || 0)===3);\"}},{\"id\":\"conclusion.west\",\"predicate\":{\"$code\":\"return ((Q['result'] || 0)===4);\"}},{\"id\":\"conclusion.north\",\"predicate\":{\"$code\":\"return ((Q['result'] || 0)===5);\"}},{\"id\":\"conclusion.east\",\"predicate\":{\"$code\":\"return ((Q['result'] || 0)===6);\"}},{\"id\":\"conclusion.home\",\"predicate\":{\"$code\":\"return ((Q['result'] || 0)===7);\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"roster.pick\":{\"id\":\"roster.pick\",\"newPage\":true,\"options\":[{\"id\":\"@roster.hire_garami\"},{\"id\":\"@roster.hire_bohm\"},{\"id\":\"@roster.hire_kunfi\"},{\"id\":\"@roster.hire_weltner\"},{\"id\":\"@roster.hire_peidl\"},{\"id\":\"@roster.hire_landler\"},{\"id\":\"@roster\",\"title\":\"Go back.\"},{\"id\":\"@desk\",\"title\":\"Keep the advisors.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"Choose an advisor\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Replacing an advisor will upset his faction. \",\"predicate\":0},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"2 months until our advisors can act again. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"1 month until our advisors can act again.\",\"predicate\":2}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (Q['replacing'] != \\\"\\\");\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['advisor_timer'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['advisor_timer'] || 0)===1);\"}}]}},\"final.end_sovsurvive\":{\"id\":\"final.end_sovsurvive\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/f/f8/Bela-kun--outlawsdiary00tormuoft.png\",\"options\":[{\"id\":\"@autumn\",\"title\":\"Tell them to come.\"},{\"id\":\"@root.start_menu\",\"title\":\"Play again.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The Council Republic Stands\"},{\"type\":\"paragraph\",\"content\":[\"It is August 1919. The Red Army has stopped the Romanian advance on the Tisza. \",{\"type\":\"conditional\",\"content\":\"The families on the former estates have kept their plots. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The cooperatives are preparing for the harvest. \",\"predicate\":1},\" The Entente still refuses to recognize the Council Republic.\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The union majority elected in June has held together through the retreat. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"The Communists and Social Democrats still share the commissariats under the June agreement. \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"Kun controls the executive. We still run the War Commissariat. \",\"predicate\":4},\"\"]},{\"type\":\"paragraph\",\"content\":\"The railwaymen in Vienna have asked whether it is safe to send their delegation.\"}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['congressOutcome'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['congressOutcome'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['congressOutcome'] || 0)===3);\"}}]}},\"occupation_costs.join_ro\":{\"id\":\"occupation_costs.join_ro\",\"viewIf\":{\"$code\":\"return window.Line.canTransfer(Q);\"},\"onArrival\":[{\"$code\":\"window.Line.settlement(Q,true);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"occupation_costs\":{\"id\":\"occupation_costs\",\"type\":\"scene\",\"title\":\"The cost of occupation\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/c/cf/Postal_card_of_the_Lipscani_Street_around_1900.jpg\",\"options\":[{\"id\":\"@occupation_costs.a0\",\"title\":\"Motion0\"},{\"id\":\"@occupation_costs.a1\",\"title\":\"Motion1\"},{\"id\":\"@occupation_costs.a2\",\"title\":\"Motion2\"},{\"id\":\"@occupation_costs.a3\",\"title\":\"Motion3\"},{\"id\":\"@occupation_costs.a4\",\"title\":\"Motion4\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The cost of occupation\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"border_offices.prefect\":{\"id\":\"border_offices.prefect\",\"viewIf\":{\"$code\":\"return ((Q['annexed'] || 0)===1);\"},\"onArrival\":[{\"$code\":\"window.Line.borderOffice(Q,2);\"}],\"goTo\":[{\"id\":\"danube_route\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"border_offices\":{\"id\":\"border_offices\",\"type\":\"scene\",\"title\":\"The new border\",\"newPage\":true,\"options\":[{\"id\":\"@border_offices.mills\",\"title\":\"Let the millers appoint a clerk at Oradea.\"},{\"id\":\"@border_offices.freight\",\"title\":\"Give the army the empty cars.\"},{\"id\":\"@border_offices.repair\",\"title\":\"Hire interpreters and take the millers’ orders first.\"},{\"id\":\"@border_offices.troops\",\"title\":\"Repair the troop trains first.\"},{\"id\":\"@border_offices.timber\",\"title\":\"Accept the papers from Sibiu and send the timber west.\"},{\"id\":\"@border_offices.seize\",\"title\":\"Take the timber for the army.\"},{\"id\":\"@border_offices.towns\",\"title\":\"Let the towns issue their own papers.\"},{\"id\":\"@border_offices.prefect\",\"title\":\"Keep the prefect in charge. Send the seized goods to Budapest.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The new border\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The flour train from Satu Mare arrived empty. The booking office in Oradea had refused every order written in Romanian. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The mills along the Maros have sent their freight cars to Arad for repairs. The army has just asked the same shop to repair its troop trains. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"Timber is piling up in Székelyföld. The stationmaster in Cluj has orders to turn back any shipment with papers issued in Sibiu. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"Our prefect in Brașov refuses to honor permits issued before the annexation. The customs sheds are full of goods he has seized from local merchants. \",\"predicate\":3},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The millers offer to pay a Romanian clerk. Meanwhile the army has asked for the empty cars. \",\"predicate\":4},{\"type\":\"conditional\",\"content\":\"Orders in German and Romanian have been waiting a week for someone to translate them. \",\"predicate\":5},{\"type\":\"conditional\",\"content\":\"The army offers to take the timber for its bridges. \",\"predicate\":6},{\"type\":\"conditional\",\"content\":\"The town council offers to issue new permits if we give it back its seal.\",\"predicate\":7}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['partium'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['partium'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['partition'] || 0) > 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['annexed'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['partium'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['partium'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['partition'] || 0) > 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['annexed'] || 0)===1);\"}}]}},\"transylvanian_question.rail_towns\":{\"id\":\"transylvanian_question.rail_towns\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,4,1);\"}],\"goTo\":[{\"id\":\"predeal\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"assembly_vote.talks_table\":{\"id\":\"assembly_vote.talks_table\",\"newPage\":true,\"options\":[{\"id\":\"@assembly_vote.agree\",\"title\":{\"content\":[{\"type\":\"conditional\",\"content\":\"Give the KMP Labor. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Give Szabó Agriculture. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"Give Károlyi Foreign Affairs. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"Give Jászi the Interior Ministry. \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"Give Károlyi Foreign Affairs and Jászi the Interior Ministry.\",\"predicate\":4}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['talks'] || 0)===7);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['talks'] || 0)===4);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['talks'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['talks'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['talks'] || 0)===5);\"}}]}},{\"id\":\"@assembly_vote.keep_foreign\",\"title\":\"Keep Foreign Affairs. Offer Károlyi Justice and give Jászi the Interior Ministry.\"},{\"id\":\"@assembly_vote.keep_interior\",\"title\":\"Keep the Interior Ministry. Offer Jászi Education and give Károlyi Foreign Affairs.\"},{\"id\":\"@assembly_vote.counteroffer\",\"title\":{\"content\":[{\"type\":\"conditional\",\"content\":\"Keep Labor and offer the KMP Health. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Keep Agriculture and offer Szabó Trade. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"Keep Foreign Affairs and offer Károlyi Justice. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"Keep the Interior Ministry and offer Jászi Education. \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"Keep both ministries. Offer Károlyi Justice and Jászi Education.\",\"predicate\":4}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['talks'] || 0)===7);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['talks'] || 0)===4);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['talks'] || 0)===3);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['talks'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['talks'] || 0)===5);\"}}]}},{\"id\":\"@assembly_vote.back_to_returns\",\"title\":\"Leave the talks.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"Cabinet talks\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The Communists want the Labor Ministry. The men at Csepel have asked them to put a stop to layoffs. Our union secretaries would rather offer them Health. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Szabó wants Agriculture. The farmers have waited long enough for cheap credit, he says. We could offer him Trade instead. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"Károlyi wants Foreign Affairs. He has kept in touch with the Allied missions since he left office. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"Jászi asks for the Interior Ministry. He wants to see who draws up the voting lists in the villages. \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"The Communists have brought a petition from the tram depots. They want the Labor Ministry to make employers provide housing for their workers. \",\"predicate\":4},{\"type\":\"conditional\",\"content\":\"Szabó asks for Agriculture. The villages have a buyer for their timber, provided the city goes ahead with its housing bill. \",\"predicate\":5},{\"type\":\"conditional\",\"content\":\"The French mission has asked who will speak for Hungary in Paris. Károlyi wants Foreign Affairs. \",\"predicate\":6},{\"type\":\"conditional\",\"content\":\"Jászi wants the Interior Ministry. The head of the Budapest police is due to retire and the Radicals want a say in the appointment.\",\"predicate\":7}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['talks'] || 0)===7) && ((Q['pollYear'] || 0)===1919));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['talks'] || 0)===4) && ((Q['pollYear'] || 0)===1919));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((((Q['talks'] || 0)===3) || ((Q['talks'] || 0)===5))) && ((Q['pollYear'] || 0)===1919));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((((Q['talks'] || 0)===2) || ((Q['talks'] || 0)===5))) && ((Q['pollYear'] || 0)===1919));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['talks'] || 0)===7) && ((Q['pollYear'] || 0)===1922));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['talks'] || 0)===4) && ((Q['pollYear'] || 0)===1922));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((((Q['talks'] || 0)===3) || ((Q['talks'] || 0)===5))) && ((Q['pollYear'] || 0)===1922));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((((Q['talks'] || 0)===2) || ((Q['talks'] || 0)===5))) && ((Q['pollYear'] || 0)===1922));\"}}]}},\"roster.hire_garami\":{\"id\":\"roster.hire_garami\",\"title\":\"Ernő Garami (right)\",\"subtitle\":\"The Entente and Parliament\",\"viewIf\":{\"$code\":\"return (((Q['garami_advisor'] || 0)===0) && ((Q['right_out'] || 0)===0));\"},\"onArrival\":[{\"$code\":\"window.Caucus.releaseAdvisor(Q);\\nQ.garami_advisor = 1; Q.garami_dismissed = 0;\\nQ.replacing = '';\"}],\"goTo\":[{\"id\":\"desk\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"final.end_peyer\":{\"id\":\"final.end_peyer\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/3/34/Peidl_Cabinet.jpg\",\"options\":[{\"id\":\"@root.start_menu\",\"title\":\"Play again.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The Counterrevolution\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"On August 1 the Council resigns. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"With the Romanian army approaching Budapest, our government resigns. \",\"predicate\":1},\" Gyula Peidl has agreed to form a cabinet drawn largely from the trade unions. Some of us hope the Allies might be willing to deal with him.\"]},{\"type\":\"paragraph\",\"content\":\"By August 6, with Romanian troops in Budapest, Peidl is out of office. The men who force his resignation have come to the cabinet meeting armed. István Friedrich forms a government with the backing of Archduke Joseph.\"},{\"type\":\"paragraph\",\"content\":\"Admiral Horthy enters Budapest at the head of the National Army on November 16. By then the unions have been receiving reports for months of arrests and murders in the countryside. Socialists, Communists and Jews are among the victims of the White Terror.\"},{\"type\":\"paragraph\",\"content\":\"On March 1, 1920, the National Assembly elects Horthy regent. Hungary is once again a kingdom.\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"We had drawn up lists of union men to take charge of the ministries. We now use the same lists to find out who is still at liberty. \",\"predicate\":2},\"\"]},{\"type\":\"paragraph\",\"content\":\"In December 1921 our party reaches an agreement with Prime Minister Bethlen. We can organize openly again, at the cost of giving up much of our work among railwaymen, civil servants and agricultural laborers.\"}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['path_sd'] || 0)===0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['path_sd'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['trade_union_gov'] || 0)===1);\"}}]}},\"transylvanian_question.arad\":{\"id\":\"transylvanian_question.arad\",\"chooseIf\":{\"$code\":\"return (((Q['r'] || 0) >= 1) && ((Q['votes'] || 0) >= 2));\"},\"unavailableSubtitle\":\"An occupation of Arad needs troops and the backing of the unions.\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,4,2);\"}],\"goTo\":[{\"id\":\"predeal\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"assembly_vote.agree\":{\"id\":\"assembly_vote.agree\",\"onArrival\":[{\"$code\":\"window.Ballot.bargain(Q);\"}],\"goTo\":[{\"id\":\"assembly_vote.ministry\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"roster.hire_bohm\":{\"id\":\"roster.hire_bohm\",\"title\":\"Vilmos Böhm (center)\",\"subtitle\":\"The army and the defense of Budapest\",\"viewIf\":{\"$code\":\"return (((Q['bohm_advisor'] || 0)===0) && ((Q['center_out'] || 0)===0));\"},\"onArrival\":[{\"$code\":\"window.Caucus.releaseAdvisor(Q);\\nQ.bohm_advisor = 1; Q.bohm_dismissed = 0;\\nQ.replacing = '';\"}],\"goTo\":[{\"id\":\"desk\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"final.end_exile\":{\"id\":\"final.end_exile\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/1/14/RomanianCavalryBudapest.png\",\"options\":[{\"id\":\"@root.start_menu\",\"title\":\"Play again.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"Exile in Vienna\"},{\"type\":\"paragraph\",\"content\":\"By the time the Romanian army enters Budapest in August, most of the executive has reached Vienna. The money and travel papers we put aside have served us well.\"},{\"type\":\"paragraph\",\"content\":\"Horthy's White Terror begins. Thousands of people are killed or imprisoned. From Vienna, the exiled Social Democrats report on the terror to the foreign press and to the socialist parties of Europe. The comrades who stayed in Hungary rely on the couriers and the printing presses that we left behind.\"},{\"type\":\"paragraph\",\"content\":\"When the Bethlen-Peyer pact allows us to work openly again in 1921, many of the old branches are still there.\"}]},\"transylvanian_question.back\":{\"id\":\"transylvanian_question.back\",\"goTo\":[{\"id\":\"transylvanian_question\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"assembly_vote.keep_foreign\":{\"id\":\"assembly_vote.keep_foreign\",\"viewIf\":{\"$code\":\"return ((Q['talks'] || 0)===5);\"},\"onArrival\":[{\"$code\":\"window.Ballot.bargain(Q,'foreign');\"}],\"goTo\":[{\"id\":\"assembly_vote.ministry\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"roster.hire_kunfi\":{\"id\":\"roster.hire_kunfi\",\"title\":\"Zsigmond Kunfi (left)\",\"subtitle\":\"Workers’ schools and factory delegates\",\"viewIf\":{\"$code\":\"return (((Q['kunfi_advisor'] || 0)===0) && ((Q['left_out'] || 0)===0));\"},\"onArrival\":[{\"$code\":\"window.Caucus.releaseAdvisor(Q);\\nQ.kunfi_advisor = 1; Q.kunfi_dismissed = 0;\\nQ.replacing = '';\"}],\"goTo\":[{\"id\":\"desk\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"final.end_terror\":{\"id\":\"final.end_terror\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/a/a9/Horthy_bevonul%C3%A1sa_Budapestre.jpg\",\"options\":[{\"id\":\"@root.start_menu\",\"title\":\"Play again.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The White Terror\"},{\"type\":\"paragraph\",\"content\":\"It is August 1919. The Romanian army enters Budapest, and Horthy's army follows in the autumn. We have made no plans for an evacuation. Within days we lose contact with most of the party executive. Some of our comrades manage to cross the border. Others are arrested or killed.\"},{\"type\":\"paragraph\",\"content\":\"The unions are closed and the newspapers are banned. Thousands of workers, intellectuals and peasants are killed in the White Terror. Hungary is entering a long period of authoritarian rule.\"}]},\"transylvanian_question.north\":{\"id\":\"transylvanian_question.north\",\"chooseIf\":{\"$code\":\"return ((Q['r'] || 0) >= 1);\"},\"unavailableSubtitle\":\"We have no troops to guard the line through Cluj.\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/2/22/%C3%9Cdv%C3%B6zlet_Cs%C3%ADkszered%C3%A1b%C3%B3l_1900.jpg\",\"options\":[{\"id\":\"@transylvanian_question.transit\",\"title\":\"Let the two railway boards run the line together.\"},{\"id\":\"@transylvanian_question.corridor\",\"title\":\"Put the stations under military command.\"},{\"id\":\"@transylvanian_question.a4\",\"title\":\"Look at the other maps.\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The northern districts\"},{\"type\":\"paragraph\",\"content\":\"The southern delegates propose to run the railway jointly from Cluj and Sibiu. Our officers have asked for troops to guard the stations along the new border.\"}]},\"assembly_vote.keep_interior\":{\"id\":\"assembly_vote.keep_interior\",\"viewIf\":{\"$code\":\"return ((Q['talks'] || 0)===5);\"},\"onArrival\":[{\"$code\":\"window.Ballot.bargain(Q,'interior');\"}],\"goTo\":[{\"id\":\"assembly_vote.ministry\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"roster.hire_weltner\":{\"id\":\"roster.hire_weltner\",\"title\":\"Jakab Weltner (center)\",\"subtitle\":\"The party paper and union shops\",\"viewIf\":{\"$code\":\"return (((Q['weltner_advisor'] || 0)===0) && ((Q['center_out'] || 0)===0));\"},\"onArrival\":[{\"$code\":\"window.Caucus.releaseAdvisor(Q);\\nQ.weltner_advisor = 1; Q.weltner_dismissed = 0;\\nQ.replacing = '';\"}],\"goTo\":[{\"id\":\"desk\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"final.credits_end\":{\"id\":\"final.credits_end\",\"newPage\":true,\"options\":[{\"id\":\"@root.start_menu\",\"title\":\"Play again.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The party records\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The village registers still bear the names of the families who received plots. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The farm boards have deposited their accounts with the union. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"The petitions for land remain in the files of the district branches.\",\"predicate\":2}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===2);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['land'] || 0)===0);\"}}]}},\"final\":{\"id\":\"final\",\"type\":\"scene\",\"title\":\"August 1919\",\"newPage\":true,\"onArrival\":[{\"$code\":\"var e = 0;\\nQ.rally = 0;\\nif (Q.stance == 4) { e = 4; } else if (Q.path_sd == 1) {\\n    if (Q.entente >= 6 && Q.legitimacy >= 6 && Q.order >= 4 && Q.army >= 3 && Q.unity >= 6) {\\n        e = 1;\\n    } else if (Q.army >= 7 && Q.workers >= 7 && Q.order >= 5 && Q.legitimacy >= 5 && Q.unity >= 4) {\\n        e = 1;\\n        Q.rally = 1;\\n    } else if (Q.workers >= 4 && Q.unity >= 4) {\\n        e = 3;\\n    } else if (Q.exile_prep == 1) {\\n        e = 4;\\n    } else {\\n        e = 5;\\n    }\\n} else {\\n    if (Q.stance == 1 && Q.army >= 7 && Q.workers >= 7 && Q.peasants >= 5 && Q.order >= 3) {\\n        e = 2;\\n    } else if (Q.stance == 1 && Q.sd_influence >= 6 && Q.peasants >= 4 && Q.entente >= 3 && Q.army >= 5) {\\n        e = 2;\\n    } else if (Q.stance == 1 && Q.army >= 5 && Q.workers >= 5) {\\n        e = 3;\\n    } else if ((Q.stance == 2 || Q.trade_union_gov == 1) && Q.unity >= 4) {\\n        e = 3;\\n    } else if (Q.exile_prep == 1 || Q.stance == 4) {\\n        e = 4;\\n    } else {\\n        e = 5;\\n    }\\n}\\nQ.ending = e;\\nQ.offerTerms = 0;\\nQ.talksFailed = 0;\\nQ.augustTreaty = 0;\\nQ.reservePermit = 0;\\nQ.lastAppeal = 0;\\nQ.withoutTreaty = e;\\nif (Q.path_sd === 1 && Q.stance !== 4) {\\n    var inTalks = Q.sentDelegation || Q.talks_text || Q.stance === 2;\\n    var backing = Q.entente >= 7 || (Q.entente >= 6 && (Q.alliedSponsor || Q.talks_text));\\n    if (inTalks && backing) {\\n        Q.offerTerms = 1;\\n    } else if (inTalks && (e !== 1 || Q.rally)) {\\n        Q.talksFailed = 1;\\n    } else if (!inTalks && e !== 1 && backing && Q.legitimacy >= 5 && Q.order >= 3 && Q.unity >= 4) {\\n        Q.lastAppeal = 1;\\n    }\\n}\"}],\"goTo\":[{\"id\":\"final.terms\",\"predicate\":{\"$code\":\"return ((Q['offerTerms'] || 0)===1);\"}},{\"id\":\"final.appeal\",\"predicate\":{\"$code\":\"return ((Q['lastAppeal'] || 0)===1);\"}},{\"id\":\"final.failed\",\"predicate\":{\"$code\":\"return ((Q['talksFailed'] || 0)===1);\"}},{\"id\":\"final.outcome\",\"predicate\":{\"$code\":\"return ((((Q['offerTerms'] || 0)===0) && ((Q['lastAppeal'] || 0)===0)) && ((Q['talksFailed'] || 0)===0));\"}}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"transylvanian_question.transit\":{\"id\":\"transylvanian_question.transit\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,4);\"}],\"goTo\":[{\"id\":\"predeal\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"assembly_vote.counteroffer\":{\"id\":\"assembly_vote.counteroffer\",\"onArrival\":[{\"$code\":\"window.Ballot.bargain(Q,'all');\"}],\"goTo\":[{\"id\":\"assembly_vote.ministry\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"roster.hire_peidl\":{\"id\":\"roster.hire_peidl\",\"title\":\"Gyula Peidl (right)\",\"subtitle\":\"Aid for the unemployed and the printers’ union\",\"viewIf\":{\"$code\":\"return (((Q['peidl_advisor'] || 0)===0) && ((Q['right_out'] || 0)===0));\"},\"onArrival\":[{\"$code\":\"window.Caucus.releaseAdvisor(Q);\\nQ.peidl_advisor = 1; Q.peidl_dismissed = 0;\\nQ.replacing = '';\"}],\"goTo\":[{\"id\":\"desk\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"transylvanian_question.corridor\":{\"id\":\"transylvanian_question.corridor\",\"chooseIf\":{\"$code\":\"return (((Q['r'] || 0) >= 3) && ((Q['votes'] || 0) >= 3));\"},\"unavailableSubtitle\":\"We need troops for the stations and support in the unions.\",\"onArrival\":[{\"$code\":\"window.Line.order(Q,4); window.Line.corridor(Q);\"}],\"goTo\":[{\"id\":\"predeal\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"transylvanian_question\":{\"id\":\"transylvanian_question\",\"type\":\"scene\",\"title\":\"The Transylvanian question\",\"newPage\":true,\"faceImage\":\"https://upload.wikimedia.org/wikipedia/commons/3/34/1915_Kolozsvar_30filler_paire_Transylvania.jpg\",\"options\":[{\"id\":\"@transylvanian_question.a0\",\"title\":\"Motion0\"},{\"id\":\"@transylvanian_question.a1\",\"title\":\"Motion1\"},{\"id\":\"@transylvanian_question.a2\",\"title\":\"Motion2\"},{\"id\":\"@transylvanian_question.a3\",\"title\":\"Motion3\"},{\"id\":\"@transylvanian_question.a4\",\"title\":\"Motion4\"}],\"content\":[{\"type\":\"heading\",\"content\":\"The Transylvanian question\"},{\"type\":\"paragraph\",\"content\":\"DispatchText\"}]},\"assembly_vote.back_to_returns\":{\"id\":\"assembly_vote.back_to_returns\",\"onArrival\":[{\"$code\":\"Q['talks'] = 0;\"}],\"goTo\":[{\"id\":\"assembly_vote\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"roster.hire_landler\":{\"id\":\"roster.hire_landler\",\"title\":\"Jenő Landler (left)\",\"subtitle\":\"Railways and strikes\",\"viewIf\":{\"$code\":\"return (((Q['landler_advisor'] || 0)===0) && ((Q['left_out'] || 0)===0));\"},\"onArrival\":[{\"$code\":\"window.Caucus.releaseAdvisor(Q);\\nQ.landler_advisor = 1; Q.landler_dismissed = 0;\\nQ.replacing = '';\"}],\"goTo\":[{\"id\":\"desk\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"roster\":{\"id\":\"roster\",\"type\":\"scene\",\"title\":\"Change advisors\",\"cardImage\":\"https://upload.wikimedia.org/wikipedia/commons/3/31/K%C3%A1rolyi_korm%C3%A1nya.jpg\",\"isPinnedCard\":true,\"newPage\":true,\"onArrival\":[{\"$code\":\"Q.vacant = 4;\\nQ.replacing = '';\\nQ.garami_advisor = Q.garami_advisor || 0; Q.vacant -= Q.garami_advisor;\\nQ.bohm_advisor = Q.bohm_advisor || 0; Q.vacant -= Q.bohm_advisor;\\nQ.kunfi_advisor = Q.kunfi_advisor || 0; Q.vacant -= Q.kunfi_advisor;\\nQ.weltner_advisor = Q.weltner_advisor || 0; Q.vacant -= Q.weltner_advisor;\\nQ.peidl_advisor = Q.peidl_advisor || 0; Q.vacant -= Q.peidl_advisor;\\nQ.landler_advisor = Q.landler_advisor || 0; Q.vacant -= Q.landler_advisor;\\nQ.candidates = Q.vacant + 2 - 2 * (Q.right_out + Q.center_out + Q.left_out);\"}],\"options\":[{\"id\":\"@roster.vacancy\"},{\"id\":\"@roster.remove_garami\"},{\"id\":\"@roster.remove_bohm\"},{\"id\":\"@roster.remove_kunfi\"},{\"id\":\"@roster.remove_weltner\"},{\"id\":\"@roster.remove_peidl\"},{\"id\":\"@roster.remove_landler\"},{\"id\":\"@desk\",\"title\":\"Keep the advisors.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"Party advisors\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Who should we replace? \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"Everyone available is already an advisor.\",\"predicate\":1}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['candidates'] || 0) > 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['candidates'] || 0)===0);\"}}]}},\"assembly_vote.ministry\":{\"id\":\"assembly_vote.ministry\",\"newPage\":true,\"options\":[{\"id\":\"@assembly_vote.national_army\",\"title\":\"Take up the constitution.\"},{\"id\":\"@assembly_vote.rents\",\"title\":\"Hear the tenants’ deputation.\"}],\"content\":{\"content\":[{\"type\":\"heading\",\"content\":\"The new cabinet\"},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"The president has accepted our list of ministers. \",\"predicate\":0},{\"type\":\"conditional\",\"content\":\"The KMP takes Labor. The tram workers are the minister’s first visitors. \",\"predicate\":1},{\"type\":\"conditional\",\"content\":\"The KMP takes Labor. Its deputies keep their own benches in the Assembly. \",\"predicate\":2},{\"type\":\"conditional\",\"content\":\"The KMP accepts Health. Its delegates make it clear that we will have to answer for every dismissal. \",\"predicate\":3},{\"type\":\"conditional\",\"content\":\"Szabó takes Agriculture. He has already asked the city for an estimate of its timber needs. \",\"predicate\":4},{\"type\":\"conditional\",\"content\":\"Szabó takes Agriculture. He has promised the farmers that no one will make them join a cooperative. \",\"predicate\":5},{\"type\":\"conditional\",\"content\":\"Szabó accepts Trade. Several Smallholders walk out of the meeting when they hear who will run Agriculture. \",\"predicate\":6},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":\"Károlyi takes Foreign Affairs and asks for a list of vacant posts at the embassies. \",\"predicate\":7},{\"type\":\"conditional\",\"content\":\"Károlyi takes Foreign Affairs. The first telegram from Paris is addressed to him personally. \",\"predicate\":8},{\"type\":\"conditional\",\"content\":\"Károlyi takes Justice. His party votes to join us by a narrow margin. \",\"predicate\":9},{\"type\":\"conditional\",\"content\":\"Jászi takes the Interior Ministry. The police chief’s retirement papers are waiting on his desk. \",\"predicate\":10},{\"type\":\"conditional\",\"content\":\"Jászi takes the Interior Ministry. He asks the county offices for copies of the voting lists. \",\"predicate\":11},{\"type\":\"conditional\",\"content\":\"Jászi agrees to take Education. The Radicals insist on a separate vote on the electoral law. \",\"predicate\":12},{\"type\":\"conditional\",\"content\":\"The parties of the center and right have agreed on a cabinet. Our parliamentary group moves to the opposition benches. \",\"predicate\":13},{\"type\":\"conditional\",\"content\":\"The president appoints a minority cabinet. It will have to bargain with us over every budget. \",\"predicate\":14},\"\"]},{\"type\":\"paragraph\",\"content\":[{\"type\":\"conditional\",\"content\":[\"The ministry can count on \",{\"type\":\"insert\",\"insert\":16},\" votes in the Assembly. \"],\"predicate\":15},{\"type\":\"conditional\",\"content\":\"Our deputies cross the floor to take their seats on the government benches. \",\"predicate\":17},{\"type\":\"conditional\",\"content\":\"Our ministers hand in their keys.\",\"predicate\":18}]}],\"stateDependencies\":[{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cabinet'] || 0)===1);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((((Q['cabinet'] || 0)===7) && ((Q['laborOurs'] || 0)===0)) && ((Q['pollYear'] || 0)===1922));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((((Q['cabinet'] || 0)===7) && ((Q['laborOurs'] || 0)===0)) && ((Q['pollYear'] || 0)===1919));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['cabinet'] || 0)===7) && ((Q['laborOurs'] || 0)===1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((((Q['cabinet'] || 0)===4) && ((Q['agricultureOurs'] || 0)===0)) && ((Q['pollYear'] || 0)===1922));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((((Q['cabinet'] || 0)===4) && ((Q['agricultureOurs'] || 0)===0)) && ((Q['pollYear'] || 0)===1919));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['cabinet'] || 0)===4) && ((Q['agricultureOurs'] || 0)===1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((((((Q['cabinet'] || 0)===3) || ((Q['cabinet'] || 0)===5))) && ((Q['foreignOurs'] || 0)===0)) && ((Q['pollYear'] || 0)===1922));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((((((Q['cabinet'] || 0)===3) || ((Q['cabinet'] || 0)===5))) && ((Q['foreignOurs'] || 0)===0)) && ((Q['pollYear'] || 0)===1919));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((((Q['cabinet'] || 0)===3) || ((Q['cabinet'] || 0)===5))) && ((Q['foreignOurs'] || 0)===1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((((((Q['cabinet'] || 0)===2) || ((Q['cabinet'] || 0)===5))) && ((Q['interiorOurs'] || 0)===0)) && ((Q['pollYear'] || 0)===1922));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((((((Q['cabinet'] || 0)===2) || ((Q['cabinet'] || 0)===5))) && ((Q['interiorOurs'] || 0)===0)) && ((Q['pollYear'] || 0)===1919));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((((Q['cabinet'] || 0)===2) || ((Q['cabinet'] || 0)===5))) && ((Q['interiorOurs'] || 0)===1));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['cabinet'] || 0)===6) && ((Q['oppSeats'] || 0) >= 101));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return (((Q['cabinet'] || 0)===6) && ((Q['oppSeats'] || 0) < 101));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((Q['cabinet'] || 0) != 6);\"}},{\"type\":\"insert\",\"fn\":{\"$code\":\"return (Q['cabinetSeats'] || 0);\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((((Q['pollYear'] || 0)===1922) && ((Q['previousCabinet'] || 0)===6)) && ((Q['cabinet'] || 0) != 6));\"}},{\"type\":\"predicate\",\"fn\":{\"$code\":\"return ((((Q['pollYear'] || 0)===1922) && ((Q['previousCabinet'] || 0) != 6)) && ((Q['cabinet'] || 0)===6));\"}}]}},\"assembly_vote.national_army\":{\"id\":\"assembly_vote.national_army\",\"viewIf\":{\"$code\":\"return ((Q['pollYear'] || 0)===1919);\"},\"goTo\":[{\"id\":\"constitution_vote\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"assembly_vote.rents\":{\"id\":\"assembly_vote.rents\",\"viewIf\":{\"$code\":\"return ((Q['pollYear'] || 0)===1922);\"},\"goTo\":[{\"id\":\"housing_bill\"}],\"content\":{\"content\":\"\",\"type\":\"paragraph\"}},\"assembly_vote\":{\"id\":\"assembly_vote\",\"type\":\"scene\",\"title\":\"The election returns\",\"newPage\":true,\"options\":[{\"id\":\"@assembly_vote.alone\",\"title\":\"Form a Social Democratic government.\"},{\"id\":\"@assembly_vote.socialists\",\"title\":\"Form a government with the KMP.\"},{\"id\":\"@assembly_vote.radicals\",\"title\":\"Govern with the Civic Radicals.\"},{\"id\":\"@assembly_vote.independence\",\"title\":\"Invite Károlyi’s Independence Party into the cabinet.\"},{\"id\":\"@assembly_vote.farms\",\"title\":\"Invite the Smallholders to join us.\"},{\"id\":\"@assembly_vote.october\",\"title\":\"Bring the Radicals and Károlyi back into government together.\"},{\"id\":\"@assembly_vote.oppose\",\"title\":\"Take our seats in opposition.\"}],\"content\":{\"type\":\"heading\",\"content\":\"The election returns\"}}},\"qualities\":{},\"qdisplays\":{\"date\":{\"id\":\"date\",\"type\":\"qdisplay\",\"content\":[{\"max\":1,\"output\":\"October 1918\"},{\"min\":2,\"max\":2,\"output\":\"November 1918\"},{\"min\":3,\"max\":3,\"output\":\"December 1918\"},{\"min\":4,\"max\":4,\"output\":\"January 1919\"},{\"min\":5,\"max\":5,\"output\":\"February 1919\"},{\"min\":6,\"max\":6,\"output\":\"March 1919\"},{\"min\":7,\"max\":7,\"output\":\"April 1919\"},{\"min\":8,\"max\":8,\"output\":\"May 1919\"},{\"min\":9,\"max\":9,\"output\":\"June 1919\"},{\"min\":10,\"max\":10,\"output\":\"July 1919\"},{\"min\":11,\"output\":\"August 1919\"}]},\"dissent\":{\"id\":\"dissent\",\"type\":\"qdisplay\",\"content\":[{\"max\":4.999,\"output\":\"very low\"},{\"min\":4.999,\"max\":14.999,\"output\":\"low\"},{\"min\":14.999,\"max\":30.999,\"output\":\"medium\"},{\"min\":30.999,\"max\":49.999,\"output\":\"high\"},{\"min\":49.999,\"output\":\"very high\"}]},\"level\":{\"id\":\"level\",\"type\":\"qdisplay\",\"content\":[{\"max\":1.999,\"output\":\"very low\"},{\"min\":2,\"max\":3.999,\"output\":\"low\"},{\"min\":4,\"max\":6.999,\"output\":\"medium\"},{\"min\":7,\"max\":8.999,\"output\":\"high\"},{\"min\":9,\"output\":\"very high\"}]},\"risk\":{\"id\":\"risk\",\"type\":\"qdisplay\",\"content\":[{\"max\":2,\"output\":\"düşük\"},{\"min\":3,\"max\":5,\"output\":\"orta\"},{\"min\":6,\"output\":\"yüksek\"}]},\"session\":{\"id\":\"session\",\"type\":\"qdisplay\",\"content\":[{\"min\":1,\"max\":1,\"output\":\"September 1919\"},{\"min\":2,\"max\":2,\"output\":\"December 1919\"},{\"min\":3,\"max\":3,\"output\":\"April 1920\"},{\"min\":4,\"max\":4,\"output\":\"July 1920\"},{\"min\":5,\"max\":5,\"output\":\"August 1920\"},{\"min\":6,\"max\":6,\"output\":\"March 1921\"},{\"min\":7,\"max\":7,\"output\":\"October 1921\"},{\"min\":8,\"max\":8,\"output\":\"May 1922\"},{\"min\":9,\"max\":9,\"output\":\"January 1923\"},{\"min\":10,\"max\":10,\"output\":\"October 1923\"},{\"min\":11,\"max\":11,\"output\":\"December 1923\"}]},\"strength\":{\"id\":\"strength\",\"type\":\"qdisplay\",\"content\":[{\"min\":0,\"max\":10,\"output\":\"weak\"},{\"min\":10,\"max\":25,\"output\":\"moderate\"},{\"min\":25,\"max\":40,\"output\":\"strong\"},{\"min\":40,\"max\":60,\"output\":\"very strong\"},{\"min\":60,\"output\":\"dominant\"}]}},\"tagLookup\":{\"party_affairs\":{\"austria\":true,\"debate\":true,\"guard\":true,\"entente\":true,\"contingency\":true,\"officers\":true,\"rural\":true,\"press\":true,\"unity\":true,\"suffrage\":true,\"unions\":true,\"tu_cadre\":true,\"winter\":true,\"peasant_congress\":true},\"advisor\":{\"bohm\":true,\"garami\":true,\"landler\":true,\"peidl\":true,\"kunfi\":true,\"weltner\":true}}}"};(function e(t,n,r){function s(o,u){if(!n[o]){if(!t[o]){var a=typeof require=="function"&&require;if(!u&&a)return a(o,!0);if(i)return i(o,!0);var f=new Error("Cannot find module '"+o+"'");throw f.code="MODULE_NOT_FOUND",f}var l=n[o]={exports:{}};t[o][0].call(l.exports,function(e){var n=t[o][1][e];return s(n?n:e)},l,l.exports,e,t,n,r)}return n[o].exports}var i=typeof require=="function"&&require;for(var o=0;o<r.length;o++)s(r[o]);return s})({1:[function(require,module,exports){
/* dendry
 * http://github.com/idmillington/dendry
 *
 * MIT License
 */
/*jshint indent:2 */
(function() {
  'use strict';

  // To avoid the need to include any utility libraries when this is
  // used in a browser, define some helper functions we'd normally
  // rely on libraries for.

  var assert = function(mustBeTrue) {
    /* istanbul ignore if */
    if (!mustBeTrue) {
      throw new Error('Assertion failed.');
    }
  };

  var each = function(array, fn) {
    for (var i = 0; i < array.length; ++i) {
      fn(array[i]);
    }
  };

  var objEach = function(obj, fn) {
    for (var key in obj) {
      fn(key, obj[key]);
    }
  };

  var merge = function() {
    var result = {};
    for (var i = 0; i < arguments.length; ++i) {
      var obj = arguments[i];
      for (var key in obj) {
        result[key] = obj[key];
      }
    }
    return result;
  };

  // Credit: Taken from Lodash (MIT License). See CREDITS.
  var isObject = function(value) {
    var type = typeof value;
    return type === 'function' || (value && type === 'object') || false;
  };

  var makeFunctionFromSource = function(source) {
    source = source.trim();
    /*jshint -W054 */
    var fn = new Function('state', 'Q', source);
    /*jshint +W054 */
    fn.source = source;
    return fn;
  };

  var runActions = function(actions, context, state) {
    if (actions === undefined) {
      return;
    }
    each(actions, function(fn) {
      try {
        fn.call(context, state, state.qualities);
      } catch (err) {
        // Ignore errors. TODO: Log them somehow?
        console.log('Error:', err);
      }
    });
  };

  var runPredicate = function(predicate, default_, context, state) {
    var result = default_;
    if (predicate === undefined) {
      return result;
    }
    try {
      result = !!predicate.call(context, state, state.qualities);
    } catch (err) {
      // Ignore errors. TODO: Log them somehow?
      console.log('Error:', err);
    }
    return result;
  };

  var runExpression = function(expression, default_, context, state) {
    var result = default_;
    if (expression === undefined) {
      return result;
    }
    try {
      result = expression.call(context, state, state.qualities);
    } catch (err) {
      // Ignore errors. TODO: Log them somehow?
      console.log('Error in expression', expression, ':', err);
    }
    return result;
  };

  var convertJSONToGame = function(json, callback) {
    var reviver = function(key, value) {
      if (isObject(value) && value.$code !== undefined) {
        return makeFunctionFromSource(value.$code);
      } else {
        return value;
      }
    };

    try {
      var game = JSON.parse(json, reviver);
      return callback(null, game);
    } catch (err) {
      return callback(err);
    }
  };

  var simpleContent = function(text) {
    return [{type:'paragraph', content:text}];
  };

  var getCardinalNumber = function(value) {
    if (Math.floor(value) === value && value >= 0 && value <= 12) {
      // Integer, so use word.
      return ['zero', 'one', 'two', 'three', 'four', 'five', 'six',
              'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'][value];
    } else {
      return value.toString();
    }
  };

  var getOrdinalNumber = function(value) {
    if (Math.floor(value) === value && value >= 0) {
      if (value <= 12) {
        return ['zeroth', 'first', 'second', 'third', 'fourth', 'fifth',
                'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh',
                'twelfth'][value];
      } else {
        value = value.toString();
        if (/1[0-9]$/.test(value)) {
          return value + 'th';
        } else {
          var last = value.substr(value.length - 1, 1);
          switch (last) {
            case '1': return value + 'st';
            case '2': return value + 'nd';
            case '3': return value + 'rd';
            default: return value + 'th';
          }
        }
      }
    } else {
      return value.toString();
    }
  };

  var getFudgeDisplay = function(value) {
    if (Math.floor(value) === value) {
      if (value > 3) {
        return 'superb+' + (value - 3);
      } else if (value < -3) {
        return 'terrible' + (value + 3);
      } else {
        switch (value) {
          case  3: return 'superb';
          case  2: return 'great';
          case  1: return 'good';
          case  0: return 'fair';
          case -1: return 'mediocre';
          case -2: return 'poor';
          case -3: return 'terrible';
        }
      }
    } else {
      return value.toString();
    }
  };

  var getUserQDisplay = function(value, qdisplay) {
    for (var i = 0; i < qdisplay.content.length; ++i) {
      var case_ = qdisplay.content[i];
      var min = case_.min;
      var max = case_.max;
      if ((min === undefined || min <= value) &&
          (max === undefined || max >= value)) {
        if (case_.output !== undefined) {
          return case_.output;
        } else {
          return value.toString();
        }
      }
    }
    return value.toString();
  };

  // broad difficulty from https://fallenlondon.wiki/wiki/Broad_difficulty
  
  var calculateBroadDifficulty = function(quality, difficulty, scaler, random) {
    if (!scaler) {
      scaler = 0.6;
    }
    if (scaler > 1) {
      scaler = scaler/100;
    }
    var success_prob = scaler*(quality/difficulty);
    if (success_prob > 1) {
      success_prob = 1;
    }
    return success_prob;
 };

  // narrow difficulty from https://fallenlondon.wiki/wiki/Narrow_difficulty
  var calculateNarrowDifficulty = function(quality, difficulty, increment) {
    if (!increment) {
      increment = 0.1;
    }
    if (increment > 1) {
      increment = increment/100;
    }
    var success_prob = (quality - difficulty)*increment + 0.5;
    if (success_prob > 1) {
      success_prob = 1;
    } else if (success_prob < increment) {
      success_prob = increment;
    }
    return success_prob;
  };

  // this function actually does the roll for success.
  var rollDifficulty = function(success_prob, random) {
    var rn;
    if (random) {
      rn = random.random();

    } else {
      rn = Math.random();
    }
    if (rn < success_prob) {
      return true;
    }
    return false;   
  };


  // use the storynexus adjectives
  var displayDifficulty = function(success_prob) {
    if (success_prob <= 0.1) {
      return "almost impossible";
    } else if (success_prob <= 0.3) {
      return "high-risk";
    } else if (success_prob <= 0.4) {
      return "tough";
    } else if (success_prob <= 0.5) {
      return "very chancy";
    } else if (success_prob <= 0.6) {
      return "chancy";
    } else if (success_prob <= 0.7) {
      return "modest";
    } else if (success_prob <= 0.8) {
      return "very modest";
    } else if (success_prob <= 0.9) {
      return "low risk";
    } else {
      return "straightforward";
    }
  };


  // ------------------------------------------------------------------------

  // Objects with this interface are passed to a game state to have it
  // display content.
  var UserInterface = function() {};
  UserInterface.prototype.beginGame = function() {};
  UserInterface.prototype.displayContent = function(paragraphs, faceImage) {};
  // these are the dendrynexus display functions
  // displays the decks
  UserInterface.prototype.displayDecks = function(decks) {};
  // displays cards in hand
  UserInterface.prototype.displayHand = function(hand) {};
  // displays pinned cards (these are basically an alternate way of displaying choices)
  UserInterface.prototype.displayPinnedCards = function(cards) {};

  UserInterface.prototype.displayChoices = function(choices) {};
  UserInterface.prototype.displayGameOver = function() {
    this.displayContent(simpleContent('Game Over'));
  };
  UserInterface.prototype.removeChoices = function() {};
  // Called when the player makes a choice and new content is about to be
  // added (i.e. isn't called between output when the next scene is arrived
  // at via go-to).
  UserInterface.prototype.beginOutput = function() {};
  UserInterface.prototype.endOutput = function() {};
  UserInterface.prototype.newPage = function() {};
  UserInterface.prototype.setStyle = function(style) {};
  UserInterface.prototype.signal = function(data) {};
  UserInterface.prototype.setBg = function(img) {};
  UserInterface.prototype.setSprites = function(data) {};
  UserInterface.prototype.setSpriteStyle = function(loc, style) {};
  UserInterface.prototype.audio = function(audio) {};
  // Not part of the UI, but allows us to simply subclass.
  UserInterface.makeParentOf = function(OtherConstructor) {
    OtherConstructor.prototype = new UserInterface();
    OtherConstructor.constructor = OtherConstructor;
  };

  // ------------------------------------------------------------------------

  // An engine is given a user interface, the game and the current
  // game state (can be omitted). It is responsible for the logic of
  // the game.
  var DendryEngine = function(ui, game) {
    this.ui = ui;
    this.game = game;
  };

  DendryEngine.prototype.displayGameOver = function() {
    this.ui.displayGameOver();
    return this;
  };

  DendryEngine.prototype.displayChoices = function() {
    // TODO: dendrynexus - if the current scene is a hand, display the decks, hand, and pinned cards.
    var choices = this.getCurrentChoices();
    assert(choices);
    var scene = this.getCurrentScene();
    if (scene.isHand) {
      // separate choices into decks and pinned cards
      var decks = [];
      var pinnedCards = [];
      for (var c of choices) {
        var choiceScene = this.game.scenes[c.id];
        if (choiceScene.isDeck) {
          // if the deck has
          if (!this._drawFromDeck(c.id)) {
            c.canChoose = false;
            c.subtitle = c.unavailableSubtitle || "No cards available from deck.";
          } else {
            c.canChoose = true;
          }
          c.isDeck = true;
          c.image = choiceScene.cardImage;
          decks.push(c);
        } else if (choiceScene.isPinnedCard) {
          c.isDeck = false;
          c.image = choiceScene.cardImage;
          pinnedCards.push(c);
        }
      }
      if (!this.state.currentHands[this.state.sceneId]) {
        this.state.currentHands[this.state.sceneId] = [];
      }
      var currentHand = this.state.currentHands[this.state.sceneId];
      // TODO: check the viewIf/chooseIf conditions for all cards in the current hand, and filter them if they no longer work...
      var handIds = {};
      for (var card of currentHand) {
        handIds[card.id] = card;
      }
      handIds = this.__filterViewable(handIds);
      for (var i = 0; i < currentHand.length; i++) {
        while (currentHand[i] && !handIds[currentHand[i].id]) {
          currentHand.splice(i, 1);
        }
      }
      this.ui.displayDecks(decks);
      this.ui.displayHand(currentHand, scene.maxCards);
      this.ui.displayPinnedCards(pinnedCards);
    } else {
      if (this.state.enableTranscript) {
        this.transcript.push(choices);
      }
      this.ui.displayChoices(choices);
    }
    return this;
  };

  DendryEngine.prototype.displaySceneContent = function(restorePage) {
    var scene = this.getCurrentScene();
    assert(scene);
    // TODO: displaying images
    var faceImage = null;
    if (scene.faceImage) {
      faceImage = scene.faceImage;
    }
    var sceneSignal = scene.signal || this.game.sceneSignal;
    if (sceneSignal !== undefined) {
      this.ui.signal({signal:sceneSignal,
                      event:'scene-display',
                      id:this.state.sceneId});
    }
    if (restorePage) {
      this.ui.newPage();
      this.ui.displayContent(this.state.tempCurrentContent, faceImage);
      this.state.currentContent = this.state.tempCurrentContent.slice();
    } else if (scene.newPage) {
      this.ui.newPage();
      this.state.currentContent = [];
    }
    this.ui.setStyle(scene.style);
    this.ui.removeChoices();

    if (scene.content !== undefined && !restorePage) {
      var displayContent = this._makeDisplayContent(scene.content, true);
      if (this.state.enableTranscript) {
        this.transcript = this.transcript.concat(displayContent);
      }
      this.state.currentContent = this.state.currentContent.concat(displayContent);
      this.ui.displayContent(displayContent, faceImage);
    }
    this._runActions(scene.onDisplay);

    return this;
  };

  DendryEngine.prototype.choose = function(choiceIndex) {
    var choices = this.choiceCache;

    // Check for valid choice.
    assert(choices);
    if (choices.length <= choiceIndex) {
      throw new Error('No choice at index ' + choiceIndex + ', only ' +
                      choices.length + ' choices are available.');
    }

    // Commit the choice.
    var choice = choices[choiceIndex];
    if (!choice.canChoose) {
      throw new Error('Attempted to choose index ' + choiceIndex + ', but ' +
                      'that choice is unavailable.');
    }

    var id = choice.id;
    if (this.state.enableTranscript) {
      this.transcript.push('> ' + choice.title);
    }

    delete this.choiceCache;
    this.goToScene(id);

    return this;
  };

  DendryEngine.prototype.chooseSceneId = function(sceneId) {
    delete this.choiceCache;
    this.goToScene(id);

    return this;
  };

  // TODO: dendrynexus - draw card
  DendryEngine.prototype.drawCard = function(deckId) {
    var currentSceneId = this.state.sceneId;
    var scene = this.getCurrentScene();
    assert(scene);
    
    var currentHand = this.state.currentHands[currentSceneId];
    // return a message saying that there are too many cards
    if (scene.maxCards <= currentHand.length) {
      return {id: null, title: 'no_space_in_hand'};
    }
    // get an available card from deckId
    // card is {id: id, title: title}
    var card = this._drawFromDeck(deckId);
    // distinguish between the "no space left in hand" and "no card in deck" situations?
    if (!card) {
      return {id: null, title: 'no_card_in_deck'};
    }
    this.state.lastDrawnCard = card;
    var image = this.game.scenes[card.id].cardImage;
    card.image = image;
    this.state.currentHands[currentSceneId].push(card);

    // display the hand
    this.ui.displayHand(this.state.currentHands[currentSceneId], scene.maxCards);
    return card;
  };


  // dendrynexus - play a card (remove it from the current hand)
  // should this be the code for pinned cards as well?
  DendryEngine.prototype.playCard = function(cardId) {
    var currentSceneId = this.state.sceneId;
    var currentHand = this.state.currentHands[currentSceneId];
    // remove card from hand
    for (var i = 0; i < currentHand.length; i++) {
      if (currentHand[i].id == cardId) {
        currentHand.splice(i, 1);
        break;
      }
    }
    this.state.lastPlayedCard = this.game.scenes[cardId];
    delete this.choiceCache;
    this.goToScene(cardId);
  };

  DendryEngine.prototype.playPinnedCard = function(cardId) {
    delete this.choiceCache;
    this.goToScene(cardId);
  };

  DendryEngine.prototype.goToScene = function(id) {
    this.state.sceneIdsSinceGoTo = [];
    this.ui.beginOutput();
    this.__changeScene(id);
    this.ui.endOutput();
  };

  DendryEngine.prototype.beginGame = function(rndSeeds) {
    this.random = rndSeeds ? Random.fromSeeds(rndSeeds) : Random.fromUnique();
    this.state = {
      sceneId: null,
      sceneIdsSinceGoTo: [],
      rootSceneId: this.game.rootScene || this.game.firstScene || 'root',
      gameOver: false,
      visits: {},
      qualities: {},
      currentRandomState: null,
      currentContent: [],
      // tempCurrentContent is used for when the
      // player visits the stats or settings pages in order to remember
      // where the previous page was?
      tempCurrentContent: [],
      // prevSpecialSceneId is only set when visiting scene tagged with
      // isSpecial = true, and is the scene before the special scene.
      prevSpecialSceneId: null,
      prevSceneId: null,
      // every time a top-level scene changes,
      // this record the last-visited qualified id within that scene.
      prevTopSceneId: null,
      // jumpScene is defined within a scene file, indicating the scene that
      // @jumpScene will go to. Basically it's used to make subroutines.
      jumpSceneId: null,
      // achievements is a dict of all the current achievements.
      // persist achievements in the browser through localstorage?
      achievements: {},
      // current background image
      bg: null,
      // sceneStack is used for goSub
      sceneStack: [],
      // true if just popped out of a returnScene
      justReturned: false,
      // just returned from a goSubStart
      justReturnedStart: false,
      // just returned from a goSubEnd
      justReturnedEnd: false,
      // sprites is a mapping from location to file
      sprites: {},
      // dendrynexus stuff
      // mapping from sceneId to list of sceneIds - indicating the current hand in each of those scenes.
      currentHands: {},
      // last drawn card
      lastDrawnCard: null,
      lastPlayedCard: null,

      enableTranscript: false,
      // whether or not to disable saves
      disableSaves: false,
    };
    // TODO: transcript
    this.transcript = [];

    this._setUpQualities();
    this._loadAchievements();

    this.ui.beginGame();

    var id = this.game.firstScene || this.state.rootSceneId;
    this.goToScene(id);

    return this;
  };

  DendryEngine.prototype._loadAchievements = function() {
    if (typeof localStorage !== 'undefined') {
        if (localStorage[this.game.title + '_achievements']) {
            this.state.achievements = JSON.parse(
                localStorage[this.game.title + '_achievements']);
            // add a special quality named 'achievement_'
            for (var achievement in this.state.achievements) {
                this.state.qualities['achievement_' + achievement] = 1;
            }
        }
    }
  };

  DendryEngine.prototype.gameOver = function() {
    this.state.gameOver = true;
    this.displayGameOver();
    return this;
  };

  DendryEngine.prototype.isGameOver = function() {
    return this.state.gameOver;
  };

  DendryEngine.prototype.getCurrentScene = function() {
    var scene = this.game.scenes[this.state.sceneId];
    assert(scene !== undefined);
    return scene;
  };

  // Returns the choices for the current scene. Choices are objects
  // with an id and a title property, not to be confused with the
  // option objects in a scene (though options are used to generate
  // choices). Choices are compiled from the options belonging to the
  // current scene.
  DendryEngine.prototype.getCurrentChoices = function() {
    return this.choiceCache;
  };

  // Sets the current state of the engine from an exportable state.
  DendryEngine.prototype.setState = function(state) {
    // Set the state.
    this.state = state;
    this._setUpQualities();
    this.random = Random.fromState(this.state.currentRandomState);
    this._loadAchievements();

    // Display the current state.
    if (this.isGameOver()) {
      this.displayGameOver();
    } else {
      var scene = this.getCurrentScene();
      this.choiceCache = this._compileChoices(scene);
      this.ui.newPage();
      this.ui.removeChoices();
      this.ui.displayContent(this.state.currentContent);
      this.displayChoices();
      this.ui.setSprites(this.state.sprites);
      this.ui.setBg(this.state.bg);
    }
    return this;
  };

  // Returns a data structure for exporting without any accessors or
  // complex classes.
  DendryEngine.prototype.getExportableState = function() {
    // Because we only have complex state in the qualities (they have
    // accessors), and because we save with JSON (which calls
    // accessors correctly), we don't have to worry about giving the
    // actual state. Note that, if you want to keep this object, however,
    // you want to clone it somehow (turning it to and from json,
    // for example), otherwise it will change as the engine updates.
    return this.state;
  };

  // ------------------------------------------------------------------------

  DendryEngine.prototype._getQDisplay = function(value, qDisplayId) {
    switch (qDisplayId) {
    case 'cardinal': case 'number':
      return getCardinalNumber(value);
    case 'ordinal':
      return getOrdinalNumber(value);
    case 'fudge':
      return getFudgeDisplay(value);
    default:
      var qdisplay = this.game.qdisplays[qDisplayId];
      assert(qdisplay !== undefined);
      return getUserQDisplay(value, qdisplay);
    }
  };

  DendryEngine.prototype._evaluateStateDependencies = function(defs) {
    var result = [];

    for (var i = 0; i < defs.length; ++i) {
      var value;
      var def = defs[i];
      var fn = def.fn;
      switch (def.type) {
      case 'insert':
        value = this._runExpression(fn);
        if (def.qdisplay) {
          value = this._getQDisplay(value, def.qdisplay);
        } else {
          value = value.toString();
        }
        break;

      default:
        assert(def.type === 'predicate');
        value = this._runPredicate(fn);
        break;
      }

      // Recurse the resolution into the resulting value, if needed.
      if (value.stateDependencies !== undefined) {
        // We have to resolve the nested state dependencies.
        value = this._makeDisplayContent(value, false);
      }
      result.push(value);
    }
    return result;
  };

  DendryEngine.prototype._mergeStateEvalsInArray = function(array, evals) {
    if (!Array.isArray(array)) {
      array = [array];
    }
    var result = [];
    for (var i = 0; i < array.length; ++i) {
      result = result.concat(this._mergeStateEvals(array[i], evals));
    }
    return result;
  };

  DendryEngine.prototype._mergeStateEvals = function(content, evals) {
    if (content.type === undefined) {
      return [content];
    }

    var result;
    switch (content.type) {
    case 'conditional':
      if (evals[content.predicate]) {
        result = this._mergeStateEvalsInArray(content.content, evals);
      } else {
        result = [];
      }
      break;
    case 'insert':
      result = evals[content.insert];
      break;
    default:
      var newE = {type:content.type};
      newE.content = this._mergeStateEvalsInArray(content.content, evals);
      result = [newE];
      break;
    }
    return result;
  };

  DendryEngine.prototype._makeDisplayContent = function(content, useParas) {
    // Raw content can just be returned.
    if (content.content === undefined) {
      if (Array.isArray(content)) {
        return content;
      } else if (useParas) {
        return [{type:'paragraph', content:content}];
      } else {
        return [content];
      }
    } else if (content.stateDependencies === undefined &&
               content.type !== undefined) {
      return [content];
    }

    // Merge in dependencies if we have them
    var stateDepDefs = content.stateDependencies;
    var displayContent = content.content;
    if (stateDepDefs && stateDepDefs.length > 0) {
      var evals = this._evaluateStateDependencies(stateDepDefs);
      if (!Array.isArray(displayContent)) {
        displayContent = [displayContent];
      }
      displayContent = this._mergeStateEvalsInArray(
        displayContent, evals
      );
    }
    return displayContent;
  };

  DendryEngine.prototype._setUpQualities = function() {
    var _Q = this._qualitiesAccessorsPrivate = {};
    var Q = this.state.qualities;
    var that = this;
    objEach(this.game.qualities, function(id, quality) {
      var min = quality.min;
      var max = quality.max;
      var signal = quality.signal || that.game.qualitySignal;
      var predicate = quality.isValid;
      var needsAccessors = (
        min !== undefined ||
        max !== undefined ||
        signal !== undefined ||
        predicate !== undefined
      );
      if (needsAccessors) {
        if (Q[id] !== undefined) {
          _Q[id] = Q[id];
        }
        Q.__defineGetter__(id, function() {
          return _Q[id];
        });
        Q.__defineSetter__(id, function(value) {
          if (min !== undefined && value < min) {
            value = min;
          }
          if (max !== undefined && value > max) {
            value = max;
          }
          var was = _Q[id];
          _Q[id] = value;

          // Check if the new value is not allowed.
          if (!that._runPredicate(predicate, true)) {
            // Reverse the change.
            _Q[id] = value = was;
          }

          // Signal after the change is made.
          if (signal !== undefined && value !== was) {
            var signalObj = {
              signal: signal,
              event: 'quality-change',
              id: id,
              now: value
            };
            if (was !== undefined) {
              signalObj.was = was;
            }
            that.ui.signal(signalObj);
          }
        });
      }
      if (quality.initial !== undefined && Q[id] === undefined) {
        Q[id] = quality.initial;
      }
    });
  };

  DendryEngine.prototype._runActions = function(actions) {
    runActions(actions, this, this.state);
  };

  DendryEngine.prototype._runPredicate = function(predicate, default_) {
    return runPredicate(predicate, default_, this, this.state);
  };

  DendryEngine.prototype._runExpression = function(expression, default_) {
    return runExpression(expression, default_, this, this.state);
  };

  DendryEngine.prototype.__changeScene = function(id) {
    if (this.state.justReturned) {
        this.state.justReturned = false;
    }
    var scene = null;
    var restorePage = false;
    // if id is 'prevScene', go to the previous scene.
    if (id == 'prevScene') {
      if (this.prevSceneId === null) {
        // this really only comes up on the very first scene of the game.
      }
      scene = this.game.scenes[this.state.prevSceneId];
      id = this.state.prevSceneId;
      assert(scene);
    } else if (id == 'prevTopScene') {
      scene = this.game.scenes[this.state.prevTopSceneId];
      id = this.state.prevTopSceneId;
      assert(scene);
    } else if (id == 'jumpScene') {
      scene = this.game.scenes[this.state.jumpSceneId];
      id = this.state.jumpSceneId;
      assert(scene);
    } else if (id === 'backSpecialScene') {
      scene = this.game.scenes[this.state.prevSpecialSceneId];
      id = this.state.prevSpecialSceneId;
      restorePage = true;
      assert(scene);
      // if prevSpecialSceneId is null, this indicates that
      // we're not within a specialScene, and we can set a jump point.
      this.state.prevSpecialSceneId = null;
    } else {
      scene = this.game.scenes[id];
      assert(scene);
    }


    // Leave previous scene.
    var fromId = this.state.sceneId;
    var lastScene = this.game.scenes[fromId];
    if (!!fromId) {
      this.state.prevSceneId = fromId;
      if (lastScene.newPage) {
        this.state.prevTopSceneId = fromId;
      }
      if (scene.isSpecial && this.state.prevSpecialSceneId === null) {
        this.state.tempCurrentContent = this.state.currentContent.slice();
        this.state.prevSpecialSceneId = fromId;
      }
      var from = this.getCurrentScene();
      this._runActions(from.onDeparture);
      var fromSignal = from.signal || this.game.sceneSignal;
      if (fromSignal !== undefined) {
        this.ui.signal({signal:fromSignal,
                        event:'scene-departure',
                        id:this.state.sceneId,
                        'to':id});
      }
    }

    // Arrive at current scene.
    this.state.sceneId = id;
    this.state.sceneIdsSinceGoTo.push(id);

    if (scene.setRoot) {
      this.state.rootSceneId = id;
    }
    if (scene.setJump) {
      this.state.jumpSceneId = scene.setJump;
    }

    if (scene.countVisitsMax !== undefined) {
      if (this.state.visits[id] === undefined) {
        this.state.visits[id] = 1;
      } else if (this.state.visits[id] < scene.countVisitsMax) {
        this.state.visits[id]++;
      }
    }

    if (!restorePage && !this.state.justReturned) {
        // If we go back from a special scene (e.g. the stats page),
        // we probably don't want to run the scene actions again.
        this._runActions(scene.onArrival);
        // TODO: After running onArrival, we should run call if call has
        if (scene.call) {
          var callScene = this.game.scenes[scene.call];
          this._runActions(callScene.onArrival);
        }
    }
    var sceneSignal = scene.signal || this.game.sceneSignal;
    if (sceneSignal !== undefined) {
      var signal = {
        signal: sceneSignal,
        event: 'scene-arrival',
        id: id
      };
      if (!!fromId) {
        signal.from = fromId;
      }
      this.ui.signal(signal);
    }

    // We're done with any code that might generate random numbers
    // (except go-to, which will recurse into this method anyway), so we
    // can store the seed which can be used to replay the behavior
    // from here.
    this.state.currentRandomState = this.random.getState();
    //if (!this.state.justReturned) {
        // if the state has just returned from a goSub, we don't display
        // the content?
        // TODO: i'm not sure what the best logic for this is...
        // Maybe the text pre-gosub should be displayed only after the goSub?
    this.displaySceneContent(restorePage);
    //}
    // display background
    if (scene.setBg) {
        this.state.bg = scene.setBg;
        this.ui.setBg(scene.setBg);
    }
    if (scene.setSprites) {
        this.state.sprites = scene.setSprites;
        this.ui.setSprites(scene.setSprites);
    }
    if (scene.audio) {
        this.ui.audio(scene.audio);
    }
    // TODO: there has got to be a better way of doing this.
    if (scene.setTopLeftStyle) {
        this.ui.setSpriteStyle('topLeft', scene.setTopLeftStyle);
    }
    if (scene.setTopRightStyle) {
        this.ui.setSpriteStyle('topRight', scene.setTopRightStyle);
    }
    if (scene.setBottomLeftStyle) {
        this.ui.setSpriteStyle('bottomLeft', scene.setBottomLeftStyle);
    }
    if (scene.setBottomRightStyle) {
        this.ui.setSpriteStyle('bottomRight', scene.setBottomRightStyle);
    }
    // update achievement
    if (scene.achievement) {
        this.achieve(scene.achievement);

    }

    // Check if we have any reason to leave the scene, or end the game.
    var done = false;
    if (scene.gameOver === true) {
      done = true;
      this.gameOver();
    } else if (scene.goSubEnd && !this.state.justReturnedEnd) {
      // goSub
      var validSubs = [];
      for (var s1 = 0; s1 < scene.goSub.length; ++s1) {
        var sub = scene.goSub[s1];
        if (sub.predicate === undefined ||
            this._runPredicate(sub.predicate)) {
          validSubs.push(sub.id);
        }
      }
    } else if (scene.goTo) {
      // Find all valid gotos.
      var validGoToIds = [];
      for (var i = 0; i < scene.goTo.length; ++i) {
        var goTo = scene.goTo[i];
        if (goTo.predicate === undefined ||
            this._runPredicate(goTo.predicate)) {
          validGoToIds.push(goTo.id);
        }
      }
      if (validGoToIds.length === 1) {
        done = true;
        this.__changeScene(validGoToIds[0]);
      } else if (validGoToIds.length > 1) {
        var randomNumber = this.random.uint32();
        var choice = randomNumber % validGoToIds.length;
        var chosenGoToId = validGoToIds[choice];
        done = true;
        this.__changeScene(chosenGoToId);
      }
    } else if (scene.goToRef) {
      // do some gotoref
      var validRefs = [];
      for (var s = 0; s < scene.goToRef.length; ++s) {
        var ref = scene.goToRef[s];
        if (ref.predicate === undefined ||
            this._runPredicate(ref.predicate)) {
          validRefs.push(ref.id);
        }
      }
      if (validRefs.length === 1) {
        done = true;
        this.__changeScene(this.state.qualities[validRefs[0]]);
      } else if (validRefs.length > 1) {
        var c = this.random.uint32() % validRefs.length;
        var chosenRef = validRefs[c];
        done = true;
        this.__changeScene(this.state.qualities[chosenRef]);
      }
    }

    // dendrynexus: calculate checks
    // WHAT IF scenes have gotos and checks. huh. don't do that. Let's just say that is undefined behavior.
    var hasCheck = false;
    var successProb, isSuccess;
    if (scene.checkQuality && scene.broadDifficulty && scene.checkSuccessGoTo && scene.checkFailureGoTo) {
      var scaler = 0.6;
      if (scene.difficultyScaler) {
        scaler = scene.difficultyScaler;
      }
      successProb = calculateBroadDifficulty(this.state.qualities[scene.checkQuality] || 0, scene.broadDifficulty, scaler);
      hasCheck = true;
    } else if (scene.checkQuality && scene.narrowDifficulty && scene.checkSuccessGoTo && scene.checkFailureGoTo) {
      var increment = 0.1;
      if (scene.difficultyIncrement) {
        increment = scene.difficultyIncrement;
      }
      successProb = calculateNarrowDifficulty(this.state.qualities[scene.checkQuality] || 0, scene.narrowDifficulty, increment);
      hasCheck = true;
    }
    if (hasCheck) {
      isSuccess = rollDifficulty(successProb, this.random); 
      // logic for changing the scene on success/failure of the check
      done = true;
      if (isSuccess) {
        this.__changeScene(scene.checkSuccessGoTo);
      } else {
        this.__changeScene(scene.checkFailureGoTo);
      }
    }

    // If we've not ended, nor found a valid go-to, then we try choices.
    if (!done) {
      this.choiceCache = this._compileChoices(scene);
      if (this.choiceCache === null) {
        // Explicitly disallowing game over keeps us stuck here.
        if (scene.gameOver !== false) {
          this.gameOver();
        }
      } else {
        this.displayChoices();
      }
    }
  };

  DendryEngine.prototype.achieve = function(achievementName) {
    this.state.achievements[achievementName] = 1;
    // add a special quality named 'achievement_'
    this.state.qualities['achievement_' + achievementName] = 1;
    // add a new quality indicating that the achievement has been done for the current game
    this.state.qualities['game_achievement_' + achievementName] = 1;
    // set localStorage for achievement
    if (typeof localStorage !== 'undefined') {
      localStorage[this.game.title + '_achievements'] = JSON.stringify(this.state.achievements);
    }
  };

  DendryEngine.prototype.__getChoiceSelectionData = function(idToInfoMap) {
    var result = [];
    for (var id in idToInfoMap) {
      var optionScene = this.game.scenes[id];
      var optionInfo = idToInfoMap[id];

      optionInfo.order = optionInfo.order || optionScene.order || 0;
      optionInfo.priority = optionInfo.priority || optionScene.priority || 1;
      // Because 'null' is a valid frequency, we can't use || to do this.
      if (optionInfo.frequency === undefined) {
        optionInfo.frequency = optionScene.frequency;
        if (optionInfo.frequency === undefined) {
          optionInfo.frequency = 100;
        }
      }
      // get variable frequencies
      if (optionScene.frequencyVar) {
        optionInfo.frequency = this.runExpression(optionScene.frequencyVar);
      }
      optionInfo.selectionPriority = 0; // Used by __filterByPriority

      result.push(optionInfo);
    }
    return result;
  };

  DendryEngine.prototype.__filterViewable = function(idToInfoMap) {
    var result = {};
    for (var id in idToInfoMap) {
      var thisScene = this.game.scenes[id];

      // This id fails if it is past its max visits.
      var maxVisits = thisScene.maxVisits;
      if (maxVisits !== undefined) {
        var visits = this.state.visits[id] || 0;
        if (visits >= maxVisits) {
          continue;
        }
      }
      if (thisScene.maxVisitsVar !== undefined) {
        maxVisits = this._runExpression(thisScene.maxVisitsVar);
        var v2 = this.state.visits[id] || 0;
        if (v2 >= maxVisits) {
          continue;
        }
      }

      // Fiter out scenes that can't be viewed.
      var canView = this._runPredicate(thisScene.viewIf, true);
      if (!canView) {
        continue;
      }

      // It passes otherwise.
      result[id] = idToInfoMap[id];
    }
    return result;
  };

  DendryEngine.prototype.__getChoiceIdsFromOptions = function(options) {
    var that = this;

    var choices = {};
    each(options, function(option) {
      // Filter out options that can't be viewed.
      if (!that._runPredicate(option.viewIf, true)) {
        return;
      }

      if (option.id.substr(0, 1) === '@') {
        // This is an id, use it.
        var trimmedId = option.id.substring(1);
        var choice = merge(option, {id:trimmedId});
        choices[trimmedId] = choice;
      } else {
        assert(option.id.substr(0, 1) === '#');
        // This is a tag, add all matching ids.
        var ids = that.game.tagLookup[option.id.substring(1)];
        objEach(ids, function(id) {
          if (choices[id] === undefined) {
            choices[id] = merge(option, {id:id});
          }
        });
      }
    });
    return choices;
  };

  // Code based on Undum (MIT License). See CREDITS.
  DendryEngine.prototype.__filterByPriority = function(choices,
                                                       minChoices,
                                                       maxChoices) {
    assert(minChoices === null ||
           maxChoices === null ||
           maxChoices >= minChoices);
    var that = this;

    var committed = [];
    var candidates = [];
    var choice;

    // Work in descending priority order.
    choices.sort(function(a, b) {
      return b.priority - a.priority;
    });

    // First phase: we make sure we have at least our minimum number
    // of choices, and that we consider the minimum possible number of
    // priorities to reach that minimum.
    var lastPriority;
    for (var i = 0; i < choices.length; ++i) {
      choice = choices[i];
      if (choice.priority !== lastPriority) {
        if (lastPriority !== undefined) {
          // Priority has decreased, use the candidates if there are enough.
          if (minChoices === null || i >= minChoices) {
            break;
          }
        }

        // We're going on, so commit our current candidates.
        committed.push.apply(committed, candidates);
        candidates = [];
        lastPriority = choice.priority;
      }
      candidates.push(choice);
    }

    // Second phase: we commit as many candidates as we can without
    // exceeding our maximum.
    // TODO: think about tag choices vs builtin choices
    var committedChoices = committed.length;
    var totalChoices = committedChoices + candidates.length;
    if (maxChoices === null || maxChoices >= totalChoices) {
      // We can use all the candidates without exceeding our maximum.
      committed.push.apply(committed, candidates);
    } else {
      // Take a subset of the candidates, using their relative frequency.
      each(candidates, function(choice) {
        if (choice.frequency === null) {
          choice.selectionPriority = 0; // Always choose.
        } else {
          choice.selectionPriority = that.random.random() / choice.frequency;
        }
      });
      candidates.sort(function(a, b) {
        return a.selectionPriority - b.selectionPriority;
      });
      var extraChoices = maxChoices - committedChoices;
      var chosen = candidates.slice(0, extraChoices);
      committed.push.apply(committed, chosen);
    }

    return committed;
  };

  DendryEngine.prototype.__getChoiceDisplayData = function(choicesSelected) {
    var choiceOutput = [];
    var numChoosable = 0;

    for (var i = 0; i < choicesSelected.length; ++i) {
      var choice = choicesSelected[i];
      var choiceScene = this.game.scenes[choice.id];

      // Figure out if this choice can be chosen.
      var canChoose = true;
      if (choice.chooseIf) {
        canChoose = this._runPredicate(choice.chooseIf, true);
      }
      if (canChoose && choiceScene.chooseIf) {
        canChoose = this._runPredicate(choiceScene.chooseIf, true);
      }

      var title = choice.title || choiceScene.title;
      assert(title);

      var subtitle = null;
      if (!canChoose) {
        subtitle = choice.unavailableSubtitle ||
                   choiceScene.unavailableSubtitle;
      }
      if (!subtitle) {
        subtitle = choice.subtitle || choiceScene.subtitle;
      }


      var finalChoice = {
        id:choice.id,
        canChoose:canChoose,
        title:this._makeDisplayContent(title, false)
      };
      if (subtitle) {
        finalChoice.subtitle = this._makeDisplayContent(subtitle, false);
      }
      // dendrynexus - add success/failure probabilities, and challenges.
      var successProb;
      if (choiceScene.checkQuality && choiceScene.broadDifficulty && choiceScene.checkSuccessGoTo && choiceScene.checkFailureGoTo) {
        var scaler = 0.6;
        if (choiceScene.difficultyScaler) {
          scaler = choiceScene.difficultyScaler;
        }
        successProb = calculateBroadDifficulty(this.state.qualities[choiceScene.checkQuality] || 0, choiceScene.broadDifficulty, scaler);
        finalChoice.checkQuality = choiceScene.checkQuality;
        finalChoice.successProb = successProb;
        finalChoice.difficulty = displayDifficulty(successProb);
      } else if (choiceScene.checkQuality && choiceScene.narrowDifficulty && choiceScene.checkSuccessGoTo && choiceScene.checkFailureGoTo) {
        var increment = 0.1;
        if (choiceScene.difficultyIncrement) {
          increment = choiceScene.difficultyIncrement;
        }
        successProb = calculateNarrowDifficulty(this.state.qualities[choiceScene.checkQuality] || 0, choiceScene.narrowDifficulty, increment);
        finalChoice.checkQuality = choiceScene.checkQuality;
        finalChoice.successProb = successProb;
        finalChoice.difficulty = displayDifficulty(successProb);
      }

      choiceOutput.push(finalChoice);
      if (canChoose) {
        ++numChoosable;
      }
    }

    return {choices:choiceOutput, numChoosable:numChoosable};
  };

  DendryEngine.prototype._compileChoices = function(scene) {
    assert(scene);

    var options = scene.options;
    var choiceOutput = [];
    var numChoosable = 0;
    if (options !== undefined) {

      var choiceIds = this.__getChoiceIdsFromOptions(options);
      choiceIds = this.__filterViewable(choiceIds);

      var validChoiceData = this.__getChoiceSelectionData(choiceIds);
      var minChoices = scene.minChoices || null;
      var maxChoices = scene.maxChoices || null;
      validChoiceData = this.__filterByPriority(validChoiceData,
                                                minChoices, maxChoices);

      // Sort the result into display order.
      validChoiceData.sort(function(a, b) {
        return a.order - b.order;
      });

      // Now we've chosen our selection, get the final displayable data.
      var data = this.__getChoiceDisplayData(validChoiceData);
      choiceOutput = data.choices;
      numChoosable = data.numChoosable;
    }

    if (numChoosable === 0) {
      // We have no choosable options, so add the default option (NB:
      // this may take us over the max-choices limit).
      var root = this.state.rootSceneId;
      if (root !== this.state.sceneId) {
        var rootSceneChoose = this.game.scenes[root].chooseIf;
        if (!rootSceneChoose || this._runPredicate(rootSceneChoose, true)) {
          choiceOutput.push({id:root, title:'Continue...', canChoose:true});
          ++numChoosable;
        }
      }
    }
    if (numChoosable > 0) {
      return choiceOutput;
    } else {
      return null;
    }
  };


  // dendrynexus - this returns a single available card from the given deck, formatted as an object of the type {id: id, title: title}
  DendryEngine.prototype._drawFromDeck = function(deckId) {
    var scene = this.game.scenes[deckId];
    var viewableScenes = this._compileChoices(scene);
    if (!viewableScenes) {
      return null;
    }
    var choosableScenes = [];
    var currentHand = this.state.currentHands[this.state.sceneId];
    if (!currentHand) {
        currentHand = [];
    }
    currentHand = currentHand.map((x)=>x.id);
    for (var x of viewableScenes) {
      var choiceScene = this.game.scenes[x.id];
      // filter for whether the card is in the hand
      if (x.canChoose && choiceScene.isCard &&  currentHand.indexOf(x.id) < 0) {
        choosableScenes.push(x);
      }
    }
    if (!choosableScenes) {
      return null;
    }
    var randomNumber = this.random.uint32();
    var choice = randomNumber % choosableScenes.length;
    // this.state.currentRandomState = this.random.getState();
    return choosableScenes[choice];
  };

  // ------------------------------------------------------------------------

  // Marsaglia, George (July 2003). 'Xorshift RNGs'.
  // Journal of Statistical Software 8 (14).
  var Random = function(v, w, x, y, z) {
    this.getState = function() {
      return [v, w, x, y, z];
    };
    var uint32Multiply = function(a, b) {
      var aHigh = (a >> 16) & 0xffff;
      var aLow = a & 0xffff;
      var bHigh = (b >> 16) & 0xffff;
      var bLow = b & 0xffff;
      var prodHigh = ((aHigh * bLow) + (aLow * bHigh)) & 0xffff;
      return ((prodHigh << 16) >>> 0) + (aLow * bLow);
    };
    this.uint32 = function() {
      var t = (x ^ (x >>> 7)) >>> 0;
      x = y;
      y = z;
      z = w;
      w = v;
      v = (v ^ (v << 6)) ^ (t ^ (t << 13)) >>> 0;
      return uint32Multiply((y + y + 1), v) >>> 0;
    };
    this.random = function() {
      return this.uint32() * 2.3283064365386963e-10;
    };
  };

  var __next = 1;
  Random.fromUnique = function() {
    var seed = new Date().getTime();
    return Random.fromSeeds([seed, __next++]);
  };

  Random.fromTime = function() {
    return Random.fromSeeds([new Date().getTime()]);
  };

  Random.fromSeeds = function(seeds) {
    var v = 886756453;
    var w = 88675123;
    var x = 123456789;
    var y = 362436069;
    var z = 521288629;

    // The seed hashing function is based on Mash 0.9 (MIT License).
    // See CREDITS.
    var hashSeed = function(data) {
      data = data.toString();
      var n = 0xefc8249d;
      for (var i = 0; i < data.length; i++) {
        n += data.charCodeAt(i);
        var h = 0.02519603282416938 * n;
        n = h >>> 0;
        h -= n;
        h *= n;
        n = h >>> 0;
        h -= n;
        n += h * 0x100000000;
      }
      return (n >>> 0) * 2.3283064365386963e-10;
    };

    for (var i = 0; i < seeds.length; i++) {
      var hashedSeed = hashSeed(seeds[i]) * 0x100000000;
      v ^= hashedSeed;
      w ^= hashedSeed;
      x ^= hashedSeed;
      y ^= hashedSeed;
      z ^= hashedSeed;
    }
    return new Random(v, w, x, y, z);
  };

  Random.fromState = function(state) {
    return new Random(state[0], state[1], state[2], state[3], state[4]);
  };

  // ------------------------------------------------------------------------

  module.exports = {
    makeFunctionFromSource: makeFunctionFromSource,
    runActions: runActions,
    runPredicate: runPredicate,
    runExpression: runExpression,
    convertJSONToGame: convertJSONToGame,
    simpleContent: simpleContent,

    getCardinalNumber: getCardinalNumber,
    getOrdinalNumber: getOrdinalNumber,
    getUserQDisplay: getUserQDisplay,
    getFudgeDisplay: getFudgeDisplay,

    DendryEngine: DendryEngine,
    UserInterface: UserInterface,
    NullUserInterface: UserInterface,

    Random: Random
  };
}());

},{}],2:[function(require,module,exports){
/* dendry
 * http://github.com/idmillington/dendry
 *
 * MIT License
 */
/*jshint indent:2 */
(function($) {
  'use strict';

  var contentToHTML = require('./content/html');
  var engine = require('../engine');

  var BrowserUserInterface = function(game, $content) {
    this.game = game;
    this.$content = $content;
    this._registerEvents();

    this.dendryEngine = new engine.DendryEngine(this, game);
    // TODO: refactor how the settings work - move it all within a single object
    this.base_settings = {'disable_bg': false, 'animate':false, 'animate_bg': true, 'disable_audio': false, 'show_portraits': true};
    this.disable_bg = false;
    this.animate = false;
    this.animate_bg = true;
    this.disable_audio = false;
    // backgrounds and portraits are 100% optional, and most games will not use them.
    this.show_portraits = true;
    this.fade_time = 600;
    this.bg_fade_out_time = 200;
    this.bg_fade_in_time = 1000;
    this.sound_fade_time = 2000;
    this.contentToHTML = contentToHTML;

    // sprites
    this.spriteLocs = {'topLeft': 1, 'topRight': 1, 'bottomLeft': 1, 'bottomRight': 1};
    // current HTMLAudioElement
    this.currentAudio = null;
    // current audio url
    this.currentAudioURL = '';
    this.audioQueue = [];
    // playlist is used for shuffling...
    this.audioPlaylist = [];
    // flag for determining if we're on a new page, up until the first choice.
    this.onNewPage = false;

    // for saving
    this.save_prefix = game.title + '_' + game.author + '_save';
    this.max_slots = 8; // max save slots
    this.DateOptions = {hour: 'numeric',
                 minute: 'numeric',
                 second: 'numeric',
                 year: 'numeric', 
                 month: 'short', 
                 day: 'numeric' };
  };
  engine.UserInterface.makeParentOf(BrowserUserInterface);

  // ------------------------------------------------------------------------
  // Main API

  //load a game as a json file from a url, and then run the game...
  BrowserUserInterface.prototype.loadGame = function(url) {
      var that = this;
      if (!url.endsWith('.json')) { 
          if (url.endsWith('/')) { 
              url = url + 'game.json';
          } else { 
              url = url + '/game.json';
          } 
      } 
      fetch(url)
      .then(response => response.text())
      .then(json => { 
          game = engine.convertJSONToGame(json, function(err, game) {
              if (err) {
                throw err;
              }
              return game;
          });
          that.game = game;
          that.dendryEngine = new engine.DendryEngine(that, game);
          that.dendryEngine.beginGame();
      })
      .catch(err => console.log(err));
  };


  BrowserUserInterface.prototype.displayContent = function(paragraphs, faceImage) {
    var $html = $(contentToHTML.convert(paragraphs));
    // TODO: maybe face image visibility should be controlled by a different setting?
    var hasImage = false;
    if (faceImage && this.show_portraits && !this.disable_bg) {
        hasImage = true;
        // convert faceImage into an html object
        console.log(faceImage);
        //var cardEl = $('<div>').addClass('face-figure');
        var cardEl = document.createElement('div');
        cardEl.className = "face-figure";
        //var $image = $('<img>').addClass('face-img').attr({src : faceImage});
        var image = new Image();
        image.className = "face-img";
        cardEl.appendChild(image);
        $html.splice(1, 0, cardEl);
        image.src = faceImage;
        /*
        if (!this.animate) {
            var that = this;
            image.onload = function() {
                that.$content.append($html);
                console.log('image loaded');
            };
            image.src = faceImage;
        }
        */
    }
    if (this.animate) {
        $html.fadeIn(this.fade_time);
        this.$content.append($html);
    } else {
        if (!hasImage) {
            this.$content.append($html);
        } else {
            this.$content.append($html);
        }
    }
    $html.focus();
    // allow user to add custom stuff on display content (for sidebar in this case)
    if (window && window.onDisplayContent) {
        window.onDisplayContent();
    }
  };

  BrowserUserInterface.prototype.displayGameOver = function() {
    var $p = $('<p>').text(this.getGameOverMsg()).addClass('game-over');
    if (this.animate) {
        $p.fadeIn(this.fade_time);
        this.$content.append($p);
    } else {
        this.$content.append($p);
    }
    $p.focus();
  };

  BrowserUserInterface.prototype.displayChoices = function(choices) {
    var $ul = $('<ul>').addClass('choices');
    for (var i = 0; i < choices.length; ++i) {
      var choice = choices[i];

      var title = contentToHTML.convertLine(choice.title);
      var subtitle = "";
      if (choice.subtitle !== undefined) {
        subtitle = contentToHTML.convertLine(choice.subtitle);
      }

      var $li = $('<li>');
      var $titleHolder = $li;
      if (choice.canChoose) {
        $titleHolder = $('<a>').attr({href: '#', 'data-choice': i});
        $li.html($titleHolder);
      } else {
        $titleHolder.addClass('unavailable');
      }
      $titleHolder.html(title);
      if (choice.checkQuality && choice.difficulty && choice.successProb !== undefined) {
        if (subtitle) {
          subtitle += '<br>';
        }
        subtitle += 'Check: ' + choice.checkQuality + '<br>';
        subtitle += 'Difficulty: ' + choice.difficulty + ' (' + Math.floor(choice.successProb*100) + '%)';
      }
      if (subtitle) {
        $li.append($('<div>').addClass('subtitle').html(subtitle));
      }

      $ul.append($li);
    }
    if (this.animate) {
        $ul.fadeIn(this.fade_time);
        this.$content.append($ul);
    }
    else {
        this.$content.append($ul);
    }
    $ul.focus();
    if (this.onNewPage) {
      this.onNewPage = false;
      if (window && window.onNewPage) {
        window.onNewPage();
      }
    }
  };

  BrowserUserInterface.prototype.newPage = function() {
    if (this.animate) {
        var $content = this.$content;
        this.$content.empty();
        this.$content.children().fadeOut(this.fade_time, function() {
        });
    } else {
        this.$content.empty();
    }
    this.onNewPage = true;

  };

  BrowserUserInterface.prototype.setStyle = function(style) {
    this.$content.removeClass();
    if (style !== undefined) {
      this.$content.addClass(style);
    }
  };

  BrowserUserInterface.prototype.removeChoices = function() {
    $('.choices', this.$content).remove();
    $('.hidden', this.$content).remove();
  };

  BrowserUserInterface.prototype.beginOutput = function() {
    $("#read-marker", this.$content).remove();
    this.$content.append($('<hr>').attr('id', 'read-marker'));
  };

  BrowserUserInterface.prototype.endOutput = function() {
    var $marker = $("#read-marker");
    if (this.animate) {
        if ($marker.length > 0) {
          $('html, body').animate({scrollTop: $marker.offset().top}, this.fade_time);
        } else {
          $('html, body').animate({scrollTop: 0}, this.fade_time);
        }
    }
  };

  BrowserUserInterface.prototype.signal = function(data) {
    // TODO: implement signals - signals contain signal, event, and id
    console.log(data);
    var signal = data.signal;
    var event = data.event; // scene-arrival, scene-display, scene-departure, quality-change
    var scene_id = data.id;
    // TODO: handle this in the game.js for each specific game
    if (window && window.handleSignal) {
        window.handleSignal(signal, event, scene_id);
    }
  };

  // dendrynexus displays
  // displays the hand.
  BrowserUserInterface.prototype.displayHand = function(hand, maxCards) {
    if (window && window.displayHand) {
      window.displayHand(hand, maxCards);
      return null;
    }
    var handDescription = 'Hand - click a card to play.';
    if (window.handDescription) {
      handDescription = window.handDescription;
    }
    if (this.dendryEngine.state.qualities.handDescription) {
      handDescription = this.dendryEngine.state.qualities.handDescription;
    }
    var $handEl = $('.hand');
    var hasOldHand = false;
    if ($handEl.length == 0) {
        $handEl = $('<ul>').addClass('hand');
        this.$content.append($('<hr>'));
        this.$content.append($('<p>').addClass('hand-description').text(handDescription));
    } else {
        $handEl.empty();
        hasOldHand = true;
    }
    // display the hand
    for (var i = 0; i < maxCards; i++) {
      var $cardEl = $('<li>').addClass('card-in-hand');
      if (hand[i]) {
        var card = hand[i];
        // create an <a> element, with an image nested inside.
        var $cardLink = $('<a>').addClass('card').attr({href: '#', 'card-id': card.id, title: card.title});
        var $title = $('<span>').addClass('card-caption').text(card.title);
        // if there is an image, set the image; otherwise, set image to a gradient?
        if (card.image) {
          var $cardImage = $('<img>').addClass('card-img').attr({src: card.image});
          $cardLink.append($cardImage);
        } else {
        }
        if (card.subtitle) {
          var $cardSubtitle = $('<span>').addClass('card-tooltip').text(card.subtitle);
          $cardLink.append($cardSubtitle);
        }
        $cardEl.append($cardLink);
        $cardEl.append($title);
        $handEl.append($cardEl);
      } else {
        var $blankCardDiv = $('<div>').addClass('blank-card');
        $cardEl.append($blankCardDiv);
      }
      $handEl.append($cardEl);
    }
    if (!hasOldHand) {
        this.$content.append($handEl);
    }
  };


  BrowserUserInterface.prototype.displayDecks = function(decks) {
    if (window && window.displayDecks) {
      window.displayDecks(decks);
      return null;
    }
    var deckDescription = 'Decks - click a deck to draw a card.';
    if (window.deckDescription) {
      deckDescription = window.deckDescription;
    }
    if (this.dendryEngine.state.qualities.deckDescription) {
      deckDescription = this.dendryEngine.state.qualities.deckDescription;
    }
    this.$content.append($('<hr>'));
    this.$content.append($('<p>').addClass('deck-description').text(deckDescription));
    var $decksEl = $('<ul>').addClass('decks');
    for (var deck of decks) {
      var $deckEl = $('<li>').addClass('deck');
      // create an <a> element, with an image nested inside.
      var $deckLink = $('<a>').addClass('card').attr({href: '#', 'card-id': deck.id, title: deck.title});
      var $title = $('<span>').addClass('card-caption').text(deck.title);
      // if there is an image, set the image; otherwise, set image to a gradient?
      if (deck.image) {
        var $deckImage = $('<img>').addClass('card-img').attr({src: deck.image});
        $deckLink.append($deckImage);
      } else {
        // TODO: set alternative background for $deckLink to a gradient
      }
      if (deck.subtitle) {
        // if there's a subtitle, create a tooltip
        var $deckSubtitle = $('<span>').addClass('card-tooltip').text(deck.subtitle);
        $deckLink.append($deckSubtitle);
      }
      if (!deck.canChoose) {
        $deckEl = $deckEl.addClass('unavailable-card');
      }
      $deckEl.append($deckLink);
      $deckEl.append($title);
      $decksEl.append($deckEl);
    }
    this.$content.append($decksEl);
  };

  // displays pinned cards for dendrynexus
  BrowserUserInterface.prototype.displayPinnedCards = function(cards) {
    if (cards.length == 0) {
      return null;
    }
    if (window && window.displayPinnedCards) {
      window.displayPinnedCards(cards);
      return null;
    }
    var pinnedCardsDescription = 'Pinned cards - click a card to play.';
    if (window.pinnedCardsDescription) {
      pinnedCardsDescription = window.pinnedCardsDescription;
    }
    if (this.dendryEngine.state.qualities.pinnedCardsDescription) {
      pinnedCardsDescription = this.dendryEngine.state.qualities.pinnedCardsDescription;
    }
    this.$content.append($('<hr>'));
    this.$content.append($('<p>').addClass('pinned-text-description').text(pinnedCardsDescription));
    var $cardsEl = $('<ul>').addClass('pinned-cards');
    for (var card of cards) {
      var $cardEl = $('<li>').addClass('pinned-card');
      // create an <a> element, with an image nested inside.
      var $cardLink = $('<a>').addClass('card').attr({href: '#', 'card-id': card.id, title: card.title});
      var $title = $('<span>').addClass('card-caption').text(card.title);
      // if there is an image, set the image; otherwise, set image to a gradient?
      if (card.image) {
        var $cardImage = $('<img>').addClass('card-img').attr({src: card.image});
        $cardLink.append($cardImage);
      } else {
      }
      if (card.subtitle) {
        var $cardSubtitle = $('<span>').addClass('card-tooltip').text(card.subtitle);
        $cardLink.append($cardSubtitle);
      }
      $cardEl.append($cardLink);
      $cardEl.append($title);
      $cardsEl.append($cardEl);
    }
    this.$content.append($cardsEl);
  };

  // visual extensions

  BrowserUserInterface.prototype.setBg = function(image_url) {
      if (this.disable_bg) {
            $('#bg1').addClass('content_hidden');
            $('#bg1').removeClass('content_visible');
            $('#bg1').css('background-image', 'none'); 
      }
      else if (!image_url || image_url == 'none' || image_url == 'null') {
          if (this.animate_bg) {
            $('#bg1').addClass('content_hidden');
            $('#bg1').removeClass('content_visible');
            setTimeout(function() {
                $('#bg1').css('background-image', 'none'); 
                $('#bg1').removeClass('content_hidden');
                $('#bg1').addClass('content_visible');
            },
            100);
          } else {
              $('#bg1').css('background-image', 'none'); 
          }
      } else if (image_url.startsWith('#') || image_url.startsWith('rgba(') || image_url.startsWith('rgb(')) {
          if (this.animate_bg) {
            $('#bg1').fadeOut(this.bg_fade_out_time, function() {
                $('#bg1').css('background-image', 'none'); 
                $('#bg1').css('background-color', image_url);
            });
            $('#bg1').fadeIn(this.bg_fade_in_time, function() {
                $('#bg2').css('background-image', 'none'); 
            });
            console.log('changing background color ' + image_url);
          } else {
              $('#bg1').css('background-image', 'none'); 
              $('#bg1').css('bacground-color', image_url);
          }
      } else if (image_url.startsWith('linear-gradient(')) {
          if (this.animate_bg) {
            $('#bg1').fadeOut(this.bg_fade_out_time, function() {
                $('#bg1').css('background-image', image_url); 
            });
            $('#bg1').fadeIn(this.bg_fade_in_time, function() {
                $('#bg2').css('background-image', image_url); 
            });
            console.log('changing background gradient ' + image_url);
          } else {
              $('#bg1').css('background-image', image_url); 
          }
      } else {
          if (this.animate_bg) {
            $('#bg1').fadeOut(this.bg_fade_out_time, function() {
                $('#bg1').css('background-image', 'url("' + image_url + '")'); 
            });
            $('#bg1').fadeIn(this.bg_fade_in_time, function() {
                $('#bg2').css('background-image', $('#bg1').css('background-image'));
            });
      } else {
          $('#bg1').css('background-image', 'url("' + image_url + '")'); 
      }
    }
  };

  // set sprites given data
  // data is a list of two-element lists, where the first element is location
  // (one of topLeft, topRight, bottomLeft, bottomRight)
  // and the second element is the sprite.
  BrowserUserInterface.prototype.setSprites = function(data) {
      if (window && window.setSprites) {
          window.setSprites(data);
          return;
      }
      if (!this.show_portraits || data == 'none' || data == 'clear') {
          $('#topLeftSprite').children().fadeOut(this.fade_time, function() {$('#topLeftSprite').empty();});
          $('#topRightSprite').children().fadeOut(this.fade_time, function() {$('#topRightSprite').empty();});
          $('#bottomLeftSprite').children().fadeOut(this.fade_time, function() {$('#bottomLeftSprite').empty();});
          $('#bottomRightSprite').children().fadeOut(this.fade_time, function() {$('#bottomRightSprite').empty();});
          return;
      } else {
          if (data instanceof Array) {
              for (var i = 0; i < data.length; i++) {
                  var loc = data[i][0];
                  var img = data[i][1];
                  this.setSprite(loc, img);
              }
          } else if (data) {
                for (var key in Object.keys(data)) {
                  sprites.push([key, data[key]]);
              }
          }
      }
  };

  BrowserUserInterface.prototype.setSprite = function(loc, img) {
      if (!this.show_portraits) {
          return;
      }
      if (window && window.setSprite) {
          window.setSprite(loc, img);
          return;
      }
      loc = loc.toLowerCase();
      var targetSprite;
      if (loc == 'topleft') {
          targetSprite = $('#topLeftSprite');
      } else if (loc == 'topright') {
          targetSprite = $('#topRightSprite');
      } else if (loc == 'bottomleft') {
          targetSprite = $('#bottomLeftSprite');
      } else if (loc == 'bottomright') {
          targetSprite = $('#bottomRightSprite');
      }
      //targetSprite.empty();
      if (img == 'none' || img == 'clear') {
          delete this.dendryEngine.state.sprites[loc];
          targetSprite.fadeOut(this.fade_time, function() {targetSprite.empty();});
          return;
      } else {
          this.dendryEngine.state.sprites[loc] = img;
          targetSprite.fadeOut(this.fade_time, function() {
              targetSprite.emtpy();
              var image = new Image();
              image.src = img;
              targetSprite.append(image);
              console.log('fadeIn');
              targetSprite.fadeIn(this.fade_time);
          });
      }
  };

  BrowserUserInterface.prototype.setSpriteStyle = function(loc, style) {
      if (window && window.setSpriteStyle) {
          window.setSpriteStyle(loc, style);
          return;
      }
      var targetSprite;
      if (loc == 'topleft') {
          targetSprite = $('#topLeftSprite');
      } else if (loc == 'topright') {
          targetSprite = $('#topRightSprite');
      } else if (loc == 'bottomleft') {
          targetSprite = $('#bottomLeftSprite');
      } else if (loc == 'bottomright') {
          targetSprite = $('#bottomRightSprite');
      } else {
          return;
      }
      targetSprite.css(style);
  };

  // play audio with js
  // audio is a space-separated string with at least one entry.
  // the first entry will be a file url.
  // the second-nth entries are words describing how the file will be played:
  // 'queue' for playing the music next after the current audio ends
  // 'loop' if this music will loop indefinitely.
  // 'nofade' if the sound will be played instantly without a fadein or fadeout.
  // TODO: have a list of audio files...
  BrowserUserInterface.prototype.audio = function(audio) {
      if (this.disable_audio) {
          if (this.currentAudio) {
              this.currentAudio.pause();
              this.currentAudio.loop = false;
          }
          return;
      }
      var audioData = audio.split(' ');
      var audioFiles = [];
      var isLoop = false;
      var isQueue = false;
      var noFade = false;
      var isShuffle = false;
      var isClear = false;
      for (var name of audioData) {
          if (name == 'loop') {
              isLoop = true;
          } else if (name == 'queue') {
              isQueue = true;
          } else if (name == 'nofade') {
              noFade = true;
          } else if (name == 'shuffle') {
              isShuffle = true;
          } else if (name == 'clear') {
              isClear = true;
          } else {
              audioFiles.push(name);
          }
      }
      if (isClear) {
          this.audioPlaylist = [];
      }
      if (audioFiles.length >= 1 || isShuffle) {
          this.audioPlaylist = this.audioPlaylist.concat(audioFiles);
      }
      var audioFile = audioFiles[0];
      var currentAudio = this.currentAudio;
      var fadeTime = this.sound_fade_time;
      var loopCurrent = false;
      var playlist = this.audioPlaylist;
      // stop playing
      if (audioFile == 'null' || audioFile == 'none') {
          if (this.currentAudio) {
              $(currentAudio).animate({volume: 0},
                  this.sound_fade_time,
                  function() {
                      currentAudio.pause();
              });
              this.currentAudio.loop = false;
          }
      } else {
          // fadeout current audio, then fade-in new audio
          console.log('new audio:', audioFile, 'current audio:',  this.currentAudioURL);
          if (this.currentAudio && (this.currentAudioURL == audioFile || isQueue || isShuffle)) {
              if (!currentAudio.ended && !currentAudio.paused) {
                  console.log('adding music to queue');
                  this.audioQueue.push(audioFile);
                  var audioQueue = this.audioQueue;
                  this.currentAudio.onended = function() {
                      var newAudio;
                      if (isQueue) {
                          newAudio = audioQueue.pop();
                          console.log('playing from queue');
                      } else if (isShuffle) {
                          var index = Math.floor(Math.random()*playlist.length);
                          newAudio = playlist[index];
                          console.log('playing from playlist');
                      }
                      if (newAudio) {
                          currentAudio.src = newAudio;
                          console.log('Now playing', newAudio);
                          currentAudio.play();
                          $(currentAudio).animate({volume: 1},
                              fadeTime);
                          window.dendryUI.currentAudioURL = newAudio;
                      }
                  };
              } else {
                  this.currentAudioURL = audioFile;
                  currentAudio.src = audioFile;
                  console.log('Fading in new audio');
                  currentAudio.volume = 0;
                  currentAudio.play();
                  $(currentAudio).animate({volume: 1},
                      fadeTime);
                  this.currentAudio.onended = function() {
                      var newAudio;
                      if (isQueue) {
                          newAudio = audioQueue.pop();
                          console.log('playing from queue');
                      } else if (isShuffle) {
                          var index = Math.floor(Math.random()*playlist.length);
                          newAudio = playlist[index];
                          console.log('playing from playlist');
                      }
                      if (newAudio) {
                          currentAudio.src = newAudio;
                          console.log('Now playing', newAudio);
                          currentAudio.play();
                          $(currentAudio).animate({volume: 1},
                              fadeTime);
                          window.dendryUI.currentAudioURL = newAudio;
                      }
                  };
              }
          } else if (this.currentAudio) {
              // not queue or shuffle, so we stop playing the current audio.
              this.currentAudioURL = audioFile;
              console.log('currentAudio present,  fading out current audio');
              // reset the current audio function
              currentAudio.onended = function() {};
              if (noFade) {
                  currentAudio.pause();
                  currentAudio.src = audioFile;
                  currentAudio.play();
              } else {
                  $(currentAudio).animate({volume: 0},
                      this.sound_fade_time,
                      function() {
                          console.log(currentAudio);
                          currentAudio.src = audioFile;
                          console.log('Fading in new audio');
                          currentAudio.play();
                          $(currentAudio).animate({volume: 1},
                              fadeTime);
                  });
              }
          } else if (!this.currentAudio) {
              this.currentAudio = new Audio(audioFile);
              this.currentAudio.volume = 0;
              this.currentAudio.play();
              $(this.currentAudio).animate({volume: 1}, this.sound_fade_time);
              currentAudio = this.currentAudio;
              if (isShuffle) {
                  this.currentAudio.onended = function() {
                    var index = Math.floor(Math.random()*playlist.length);
                    var newAudio = playlist[index];
                    if (newAudio) {
                       currentAudio.src = newAudio;
                       console.log('playing from shuffle');
                       console.log('Now playing', newAudio);
                       currentAudio.play();
                       $(currentAudio).animate({volume: 1},
                              fadeTime);
                          // asdkfl;;sajd;lkjafdsdsaf;kjldjsfa;kl
                       window.dendryUI.currentAudioURL = newAudio;
                    }
                  };
              }
          }
          if (isLoop) {
              this.currentAudio.loop = true;
          } else {
              this.currentAudio.loop = false;
          }
          // https://stackoverflow.com/questions/7451508/html5-audio-playback-with-fade-in-and-fade-out
      }
  };

  BrowserUserInterface.prototype.saveSettings = function() {
    if (typeof localStorage !== 'undefined') {
        localStorage[this.game.title + '_animate'] = this.animate;
        localStorage[this.game.title + '_disable_bg'] = this.disable_bg;
        localStorage[this.game.title + '_animate_bg'] = this.animate_bg;
        localStorage[this.game.title + '_show_portraits'] = this.show_portraits;
        localStorage[this.game.title + '_disable_audio'] = this.disable_audio;
    }
  };

  // TODO: this could be much cleaner...
  BrowserUserInterface.prototype.loadSettings = function(defaultSettings) {
    var defaults = {animate: false, disable_bg: false, animate_bg: true, 
                    show_portraits: true, disable_audio: false};
    if (typeof localStorage !== 'undefined') {
        for (var prop in defaults) {
            if (defaults.hasOwnProperty(prop)) {
                var lsKey = this.game.title + '_' + prop;
                if (lsKey in localStorage) {
                    this[prop] = localStorage[lsKey] != 'false';
                } else {
                    if (defaultSettings && defaultSettings.hasOwnProperty(prop)) {
                        this[prop] = defaultSettings[prop];
                    } else {
                        this[prop] = defaults[prop];
                    }
                }
            }
        }
    }
  };

  BrowserUserInterface.prototype.toggle_audio = function(enable_audio) {
      if (enable_audio) {
          this.disable_audio = false;
          if (this.currentAudio) {
              this.currentAudio.play();
          }
      } else {
          if (this.currentAudio) {
              this.currentAudio.pause();
              this.currentAudio.loop = false;
          }
          this.disable_audio = true;
      }
  };


  // save functions
  BrowserUserInterface.prototype.autosave = function() {
      var oldData = localStorage[this.save_prefix+'_a0'];
      if (oldData) {
          localStorage[this.save_prefix+'_a1'] = oldData;
          localStorage[this.save_prefix+'_timestamp_a1'] = localStorage[this.save_prefix+'_timestamp_a0'];
      }
      var slot = 'a0';
      var saveString = JSON.stringify(this.dendryEngine.getExportableState());
      localStorage[this.save_prefix + '_' + slot] = saveString;
      var scene = this.dendryEngine.state.sceneId;
      var date = new Date(Date.now());
      date = scene + '\n(' + date.toLocaleString(undefined, this.DateOptions) + ')';
      localStorage[this.save_prefix +'_timestamp_' + slot] = date;
      this.populateSaveSlots(slot + 1, 2);
  };

  BrowserUserInterface.prototype.quickSave = function() {
    var saveString = JSON.stringify(this.dendryEngine.getExportableState());
    localStorage[this.save_prefix + '_q'] = saveString;
    window.alert('Saved.');
  };

  BrowserUserInterface.prototype.saveSlot = function(slot) {
    var saveString = JSON.stringify(this.dendryEngine.getExportableState());
    localStorage[this.save_prefix + '_' + slot] = saveString;
    var scene = this.dendryEngine.state.sceneId;
    var date = new Date(Date.now());
    date = scene + '\n(' + date.toLocaleString(undefined, this.DateOptions) + ')';
    localStorage[this.save_prefix + '_timestamp_' + slot] = date;
    this.populateSaveSlots(slot + 1, 2);
  };

  BrowserUserInterface.prototype.quickLoad = function() {
    if (localStorage[this.save_prefix + '_q']) {
      var saveString = localStorage[this.save_prefix + '_q'];
      this.dendryEngine.setState(JSON.parse(saveString));
      window.alert('Loaded.');
    } else {
      window.alert('No save available.');
    }
  };

  BrowserUserInterface.prototype.loadSlot = function(slot) {
    if (localStorage[this.save_prefix + '_' + slot]) {
      var saveString = localStorage[this.save_prefix + '_' + slot];
      this.dendryEngine.setState(JSON.parse(saveString));
      this.hideSaveSlots();
      window.alert('Loaded.');
    } else {
      window.alert('No save available.');
    }
  };

  BrowserUserInterface.prototype.deleteSlot = function(slot) {
    if (localStorage[this.save_prefix + '_' + slot]) {
      localStorage[this.save_prefix + '_' + slot] = '';
      localStorage[this.save_prefix + '_timestamp_' + slot] = '';
      this.populateSaveSlots(slot + 1, 2);
    } else {
      window.alert('No save available.');
    }
  };

  BrowserUserInterface.prototype.exportSlot = function(slot) {
    if (localStorage[this.save_prefix + '_' + slot]) {
      var data = localStorage[this.save_prefix + '_' + slot];
      var a = document.createElement("a");
      var file = new Blob([data], {type: 'text/plain'});
      a.href = URL.createObjectURL(file);
      a.download = 'save.txt';
      a.click();
    } else {
      window.alert('No save available.');
    }
  };

  BrowserUserInterface.prototype.importSave = function(doc_id) {
      var that = this;
      function onFileLoad(e) {
          var data = e.target.result;
          that.dendryEngine.setState(JSON.parse(data));
          that.hideSaveSlots();
          window.alert('Loaded.');
      }
      var uploader = document.getElementById(doc_id);
      var reader = new FileReader();
      var file = uploader.files[0];
      console.log(uploader.files);
      reader.onload = onFileLoad;
      reader.readAsText(file);
  };

  BrowserUserInterface.prototype.populateSaveSlots = function(max_slots, max_auto_slots) {
    // this fills in the save information
    var that = this;
    function createLoadListener(i) {
      return function(evt) {
        that.loadSlot(i);
      };
    }
    function createSaveListener(i) {
      return function(evt) {
        that.saveSlot(i);
      };
    }
    function createDeleteListener(i) {
      return function(evt) {
        that.deleteSlot(i);
      };
    }
    function createExportListener(i) {
      return function(evt) {
        that.exportSlot(i);
      };
    }
      function populateSlot(id) {
          var save_element = document.getElementById('save_info_' + id);
          var save_button = document.getElementById('save_button_' + id);
          var delete_button = document.getElementById('delete_button_' + id);
          if (localStorage[that.save_prefix + '_' + id]) {
              var timestamp = localStorage[that.save_prefix+'_timestamp_' + id];
              save_element.textContent = timestamp;
              save_button.textContent = "Load";
              save_button.onclick = createLoadListener(id);
              delete_button.onclick = createDeleteListener(id);
          } else {
              save_button.textContent = "Save";
              save_element.textContent = "Empty";
              save_button.onclick = createSaveListener(id);
          }
          try {
              var export_button = document.getElementById('export_button_' + id);
              if (localStorage[that.save_prefix + '_' + id]) {
                  export_button.onclick = createExportListener(id);
              }
          } catch(error) {
          }

      }
      for (var i = 0; i < max_slots; i++) {
          populateSlot(i);
      }
      for (i = 0; i < max_auto_slots; i++) {
          populateSlot('a'+i);
      }

  };

  BrowserUserInterface.prototype.showSaveSlots = function() {
    if (this.dendryEngine.state.disableSaves) {
        window.alert('Saving and loading is currently disabled.');
        return;
    }
    var save_element = document.getElementById('save');
    save_element.style.display = 'block';
    this.populateSaveSlots(this.max_slots, 2);
    var that = this;
    if (!save_element.onclick) {
      save_element.onclick = function(evt) {
        var target = evt.target;
        var save_element = document.getElementById('save');
        if (target == save_element) {
          that.hideSaveSlots();
        }
      };
    }
  };

  BrowserUserInterface.prototype.hideSaveSlots = function() {
    var save_element = document.getElementById('save');
    save_element.style.display = 'none';
  };


  // functions for dealing with options
  BrowserUserInterface.prototype.setOption = function(option, toggle) {
      this[option] = toggle; 
      this.saveSettings();
  };

  BrowserUserInterface.prototype.populateOptions = function() {
    var disable_bg = this.disable_bg;
    var animate = this.animate;
    var animate_bg = this.animate_bg;
    if (disable_bg) {
        $('#backgrounds_no')[0].checked = true;
    } else {
        $('#backgrounds_yes')[0].checked = true;
    }
    if (animate) {
        $('#animate_yes')[0].checked = true;
    } else {
        $('#animate_no')[0].checked = true;
    }
    if (animate_bg) {
        $('#animate_bg_yes')[0].checked = true;
    } else {
        $('#animate_bg_no')[0].checked = true;
    }
  };

  BrowserUserInterface.prototype.showOptions = function() {
      var save_element = document.getElementById('options');
      this.populateOptions();
      save_element.style.display = "block";
      if (!save_element.onclick) {
          save_element.onclick = function(evt) {
              var target = evt.target;
              var save_element = document.getElementById('options');
              if (target == save_element) {
                  this.hideOptions();
              }
          };
      }
  };

  // ------------------------------------------------------------------------
  // Additional methods

  BrowserUserInterface.prototype.getGameOverMsg = function() {
    return 'Game Over (reload to read again)';
  };

  BrowserUserInterface.prototype._registerEvents = function() {
    var that = this;
    this.$content.on('click', 'ul.choices li a', function(event) {
      event.preventDefault();
      event.stopPropagation();
      var choice = parseInt($(this).attr('data-choice'));
      that.dendryEngine.choose(choice);
      return false;
    });
    this.$content.on('click', 'ul.choices li', function(event) {
      event.preventDefault();
      event.stopPropagation();
      $('a', this).click();
      return false;
    });
    // dendrynexus - onclick for decks and cards
    this.$content.on('click', 'ul.decks li a', function(event) {
      event.preventDefault();
      event.stopPropagation();
      var choice = $(this).attr('card-id');
      that.dendryEngine.drawCard(choice);
      return false;
    });
    this.$content.on('click', 'ul.hand li a', function(event) {
      event.preventDefault();
      event.stopPropagation();
      var choice = $(this).attr('card-id');
      that.dendryEngine.playCard(choice);
      return false;
    });
    this.$content.on('click', 'ul.pinned-cards li a', function(event) {
      event.preventDefault();
      event.stopPropagation();
      var choice = $(this).attr('card-id');
      that.dendryEngine.playPinnedCard(choice);
      return false;
    });
  };

  // ------------------------------------------------------------------------
  // Run when loaded.

  var main = function() {
    engine.convertJSONToGame(window.game.compiled, function(err, game) {
      if (err) {
        throw err;
      }

      var ui = new BrowserUserInterface(game, $('#content'));
      window.dendryUI = ui;
      // Allow the ui system to be customized before use.
      if (window.dendryModifyUI !== undefined) {
        // If it returns true, then we don't need to begin the game.
        var dontStart = window.dendryModifyUI(ui);
        if (dontStart) {
          return;
        }
      }
      ui.dendryEngine.beginGame();
    });
  };
  $(main);

}(jQuery));

},{"../engine":1,"./content/html":3}],3:[function(require,module,exports){
/* dendry
 * http://github.com/idmillington/dendry
 *
 * MIT License
 */
/*jshint indent:2 */
(function() {
  'use strict';

  var _contentObjectToHTML = function(contentObj) {
    if (contentObj.type === undefined) {
      // if the game defines the function window.displayText, then that function is called to format the text.
      // this is used for game-specific formatting.
      if (typeof(window) !== "undefined" && window.displayText) {
          contentObj = window.displayText(contentObj);
      }
      return contentObj;
    } else {
      switch (contentObj.type) {
      case 'emphasis-1':
        return '<em>' + _contentToHTML(contentObj.content) + '</em>';
      case 'emphasis-2':
        return '<strong>' + _contentToHTML(contentObj.content) + '</strong>';
      case 'emphasis-3':
        return '<code>' + _contentToHTML(contentObj.content) + '</code>';
      case 'hidden':
        return '<span class="hidden">' + _contentToHTML(contentObj.content) +
          '</span>';
      case 'line-break':
        return '<br>';

      // We can't handle elements that require state-dependency.
      // raw html for magic
      case 'magic':
        return contentObj.content;
      case 'insert':
        /* falls through */
      case 'conditional':
        throw new Error(
          contentObj.type + ' should have been evaluated by now.'
          );
      }
    }
  };

  var _contentToHTML = function(content) {
    if (Array.isArray(content)) {
      var result = [];
      for (var i = 0; i < content.length; ++i) {
        var contentObj = content[i];
        result.push(_contentObjectToHTML(contentObj));
      }
      return result.join('');
    } else {
      return _contentObjectToHTML(content);
    }
  };

  var _paragraphsToHTML = function(paragraphs) {
    var result = [];
    for (var i = 0; i < paragraphs.length; ++i) {
      var paragraph = paragraphs[i];
      switch (paragraph.type) {
      case 'heading':
        result.push('<h1>');
        result.push(_contentToHTML(paragraph.content));
        result.push('</h1>');
        break;
      case 'paragraph':
        result.push('<p>');
        result.push(_contentToHTML(paragraph.content));
        result.push('</p>');
        break;
      case 'quotation':
        result.push('<blockquote>');
        result.push(_contentToHTML(paragraph.content));
        result.push('</blockquote>');
        break;
      case 'attribution':
        result.push('<blockquote class="attribution">');
        result.push(_contentToHTML(paragraph.content));
        result.push('</blockquote>');
        break;
      case 'magic':
        result.push(paragraph.content);
        break;
      case 'hrule':
        result.push('<hr>');
        break;
      }
    }
    return result.join('');
  };

  module.exports = {
    convert: _paragraphsToHTML,
    convertLine: _contentToHTML
  };
}());

},{}]},{},[2]);
