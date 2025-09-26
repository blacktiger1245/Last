// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navClose = document.getElementById('navClose');
const overlay = document.getElementById('overlay');
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');
const ruleCategories = document.querySelectorAll('.rule-category');

// Menu Toggle Functionality
menuToggle.addEventListener('click', () => {
    navMenu.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

navClose.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);

function closeMenu() {
    navMenu.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Navigation Link Functionality
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all links
        navLinks.forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked link
        link.classList.add('active');
        
        // Get target page
        const targetPage = link.getAttribute('data-page');
        
        // Hide all pages
        pages.forEach(page => page.classList.remove('active'));
        
        // Show target page
        const targetElement = document.getElementById(targetPage);
        if (targetElement) {
            targetElement.classList.add('active');
        }
        
        // Close menu
        closeMenu();
    });
});

// Rule Categories Data
const rulesData = {
    server: {
        title: "Shuruudaha Server",
        subtitle: "SERVER RULES",
        content: `
        <div class="rule-section">
            <h2>1. DILKA & DAGALKA</h2>
            <div class="rule-item">
                <strong>1.1:</strong> Qof dil malayacni ah (random kill – RDM)
                <div class="rule-punishment">Jail 40 minutes</div>
            </div>
            <div class="rule-item">
                <strong>1.2:</strong> Qof dil gaari si malayacni ah (car ramming kill – CRK)
                <div class="rule-punishment">Jail 30 minutes</div>
            </div>
            <div class="rule-item">
                <strong>1.3:</strong> Dilida xubinta faction (markuu shaqo ku jiro) (Laga reebo Police & Army)
                <div class="rule-punishment">Jail 40 minutes + Warning</div>
            </div>
            <div class="rule-item">
                <strong>1.4:</strong> Dil gudaha interior (guri, saldhig Police iwm)
                <div class="rule-punishment">Jail 15 minutes</div>
            </div>
            <div class="rule-item">
                <strong>1.5:</strong> In ka badan 4 qof si degdeg ah loo dilo sabab la'aan
                <div class="rule-punishment">Ban 1 day</div>
            </div>
            <div class="rule-item">
                <strong>1.6:</strong> Dil gudaha safezone
                <div class="rule-punishment">1st time: Jail 30 minutes<br>2nd time: Ban 1 day</div>
            </div>
            <div class="rule-item">
                <strong>1.7:</strong> Xadgudub Event dhexdiisa
                <div class="rule-punishment">Ban 12 hours</div>
            </div>
        </div>

        <div class="rule-section">
            <h2>2. XAALADAHA AAN RP AHAYN</h2>
            <div class="rule-item">
                <strong>2.1:</strong> Gaari la xado iyadoo mechanic yaalo ama sameys ku socdo
                <div class="rule-punishment">Jail 20 minutes</div>
            </div>
            <div class="rule-item">
                <strong>2.2:</strong> Qof laga saaro gaari iyadoon RP la sameyn
                <div class="rule-punishment">Jail 10 minutes</div>
            </div>
            <div class="rule-item">
                <strong>2.3:</strong> AFK wadada dhexdeeda
                <div class="rule-punishment">Kick</div>
            </div>
            <div class="rule-item">
                <strong>2.4:</strong> Carqaladeyn Police shaqo ku jiro (tusaale: Carry markay xiraan/dhaqaaqaan maxbuus)
                <div class="rule-punishment">Jail 25 minutes + Ban 1 day</div>
            </div>
            <div class="rule-item">
                <strong>2.5:</strong> Cayda & Aflagaadada
                <div class="rule-punishment">Shaqsi caay: Mute 25 minutes<br>Waalid caay: Ban 7 days</div>
            </div>
            <div class="rule-item">
                <strong>2.6:</strong> Ku laabashada goobtii lagugu dilay si dagaal usii socdo (revenge kill)
                <div class="rule-punishment">Jail 5 minutes (Laakiin haddii 5-10 daqiiqo kadib aad soo laabato waa la ogolyahay)</div>
            </div>
            <div class="rule-item">
                <strong>2.7:</strong> Dil ciyaryahan marka uu gurigiisa saan uga baxo
                <div class="rule-punishment">Jail 10 minutes (Waxaa la ogolyahay 15s kadib ama haddii uu isagu dagaal bilaabo)</div>
            </div>
            <div class="rule-item">
                <strong>2.8:</strong> Isticmaalka cheats/hacks
                <div class="rule-punishment">Perm Ban (Forever)</div>
            </div>
            <div class="rule-item">
                <strong>2.9:</strong> Isticmaalka glitch si hub looga soo saaro arena (TDM)
                <div class="rule-punishment">Jail 30 minutes</div>
            </div>
        </div>

        <div class="rule-section">
            <h2>3. XAQA SERVERKA & DISCIPLINE</h2>
            <div class="rule-item">
                <strong>3.1:</strong> Music meel aan la ogoleyn
                <div class="rule-punishment">Mute 20 minutes</div>
            </div>
            <div class="rule-item">
                <strong>3.2:</strong> In server kale looga hadlo
                <div class="rule-punishment">Ban 3 days</div>
            </div>
            <div class="rule-item">
                <strong>3.3:</strong> Isticmaalka glitch (tusaale: xabsiga oo laga baxo)
                <div class="rule-punishment">Ban 1 day</div>
            </div>
            <div class="rule-item">
                <strong>3.4:</strong> Faction member sameeya AFK duty
                <div class="rule-punishment">Ban 2 days + Reprimand</div>
            </div>
            <div class="rule-item">
                <strong>3.5:</strong> New Player Protection - Ciyaaryahan cusub lama dili karo, lama dhici karo, mana la baran karo inta uu weli ku jiro newbie time.
                <div class="rule-punishment">Ciqaab: Ban 48 hours (2 days)<br>Waxaa lagu fulinayaa oo keliya marka ay jirto caddeyn muuqata ama marqaati cad</div>
            </div>
            <div class="rule-item">
                <strong>3.6:</strong> Qofka dadka wax u geliya isagoo aan shaashad la qaban
                <div class="rule-punishment">Ban 15 days</div>
            </div>
        </div>

        <div class="rule-section">
            <h2>4. ROLEPLAY RULES (Extra Protection)</h2>
            <div class="rule-item">
                <strong>4.1:</strong> Metagaming (MG) - In macluumaad ka baxsan ciyaarta loo adeegsado gudaha RP.
                <div class="rule-punishment">Jail 20 minutes + Warning</div>
            </div>
            <div class="rule-item">
                <strong>4.2:</strong> Powergaming (PG) - In aad sameyso wax aan macquul ahayn ama qof kale ku qasbto.
                <div class="rule-punishment">Jail 15 minutes</div>
            </div>
            <div class="rule-item">
                <strong>4.3:</strong> FearRP - In aanad ka cabsan xaalad halis ah (tusaale: qori lagugu hayo, adigoo iska ordaya).
                <div class="rule-punishment">Jail 20 minutes</div>
            </div>
            <div class="rule-item">
                <strong>4.4:</strong> Mixing - Isku qasid IC (in-game) iyo OOC (out of character).
                <div class="rule-punishment">Jail 10 minutes</div>
            </div>
            <div class="rule-item">
                <strong>4.5:</strong> Safezone Abuse - In la adeegsado safezone si lagaaga badbaado dagaal/dil.
                <div class="rule-punishment">Jail 15 minutes</div>
            </div>
        </div>

        <div class="rule-section">
            <h3>Xusuusin:</h3>
            <p>Admin-ka ayaa xaq u leh inuu kordhiyo ama yareeyo ciqaabta iyadoo ku xiran xaaladda, caddaynta iyo taariikhda ciyaaryahanka.</p>
        </div>
        `
    },
    leader: {
        title: "Shuruucda Leaderka",
        subtitle: "LEADER RULES – SHANTA SOMALI RP",
        content: `
        <div class="rule-section">
            <h2>1. Xushmad & Anshax</h2>
            <div class="rule-item">
                <strong>1.1:</strong> Leader-ka waa inuu tusaale fiican ka noqdaa server-ka.
            </div>
            <div class="rule-item">
                <strong>1.2:</strong> Had iyo jeer dadka kale waa in lagu muujiyo xushmad iyo edeb.
            </div>
            <div class="rule-item">
                <strong>1.3:</strong> Looma oggola aflagaado, cay, ama kibir xad dhaaf ah.
            </div>
        </div>

        <div class="rule-section">
            <h2>2. Xallinta Dhibaatada (Conflict Resolution)</h2>
            <div class="rule-item">
                <strong>2.1:</strong> Haddii khilaaf yimaado, leader waa inuu ku xaliyaa si deggan iyo sharci ah.
            </div>
            <div class="rule-item">
                <strong>2.2:</strong> Waa inuu leeyahay xirfad iyo khibrad xalinta khilaaf kasta.
            </div>
            <div class="rule-item">
                <strong>2.3:</strong> Go'aanka leader-ka waa mid kama dambeys ah oo lagu hogaansamo gudaha faction-kiisa.
            </div>
        </div>

        <div class="rule-section">
            <h2>3. Ka warqabka Xubnaha</h2>
            <div class="rule-item">
                <strong>3.1:</strong> Leader waa inuu hubiyaa in xubnaha faction-ka raacayaan shuruucda server-ka.
            </div>
            <div class="rule-item">
                <strong>3.2:</strong> Xubin jebiya xeerarka waa in lagu ciqaabaa iyadoo la raacayo sharciga guud ee server-ka.
            </div>
            <div class="rule-item">
                <strong>3.3:</strong> Leader ayaa masuul ka ah ficil kasta oo xubin faction-kiisa ahi sameeyo.
            </div>
        </div>

        <div class="rule-section">
            <h2>4. Isticmaalka Awooda (Power Usage)</h2>
            <div class="rule-item">
                <strong>4.1:</strong> Awoodda leader-ka looma adeegsan karo dano shaqsiyeed ama saaxiibtinimo gaar ah.
            </div>
            <div class="rule-item">
                <strong>4.2:</strong> Lama oggola abuuridda dagaal aan sharci ahayn.
            </div>
            <div class="rule-item">
                <strong>4.3:</strong> Waxaa mamnuuc ah in bulsho kale lagu dhibaateeyo si malayacni ah.
            </div>
        </div>

        <div class="rule-section">
            <h2>5. Xiriirka Admins & Owners</h2>
            <div class="rule-item">
                <strong>5.1:</strong> Leader-ka waa inuu had iyo jeer la shaqeeyaa maamulka sare.
            </div>
            <div class="rule-item">
                <strong>5.2:</strong> Go'aamo muhiim ah (dagaal weyn, heshiisyo, ama sharciyo cusub) waa in lagu wargeliyaa maamulka ka hor inta aan la fulin.
            </div>
            <div class="rule-item">
                <strong>5.3:</strong> Iska indhatiridda maamulka sare waxay sababi kartaa xil ka qaadis degdeg ah.
            </div>
        </div>

        <div class="rule-section">
            <h3>XUSUUSIN</h3>
            <p>Haddii leader-ku ku xadgudbo xeerarkan:</p>
            <ul>
                <li>Waxaa lagu sameyn doonaa baaritaan maamulka sare (Head Admins).</li>
                <li>Waxaa laga qaadi karaa xilka isla markiiba.</li>
                <li>Waxaa dhici karta in la ciqaabo faction-ka oo dhan haddii la cadeeyo xadgudub guud.</li>
            </ul>
        </div>
        `
    },
    army: {
        title: "Shuruuda Armyga",
        subtitle: "ARMY RULES – SHANTA SOOMAALI SERVER",
        content: `
        <div class="rule-section">
            <h2>1. Anshaxa Guud (General Discipline)</h2>
            <div class="rule-item">
                Askari kasta waa inuu ixtiraamaa dhammaan xubnaha kale ee Army iyo dadka shacabka ah.
                <div class="rule-punishment">Ciqaab: Reprimand / Dismissal</div>
            </div>
            <div class="rule-item">
                Looma oggola aflagaado, cay ama hadal dhaawacaya ciyaartoy kale.
            </div>
            <div class="rule-item">
                Waa qasab in la raaco amarrada hoggaamiyeyaasha (Leaders / High Ranks).
            </div>
        </div>

        <div class="rule-section">
            <h2>2. Uniform & Roleplay</h2>
            <div class="rule-item">
                Askarta waa inay xirtaan uniform rasmi ah oo Army loogu talagalay.
                <div class="rule-punishment">Ciqaab: Warning / Reprimand / Dismissal</div>
            </div>
            <div class="rule-item">
                Roleplay sax ah ayaa lagama maarmaan ah (Military Roleplay).
            </div>
            <div class="rule-item">
                Lama oggola troll, iska yeelyeel ama ficil ka baxsan doorka Army.
            </div>
        </div>

        <div class="rule-section">
            <h2>3. Hub & Gaadiid (Weapons & Vehicles)</h2>
            <div class="rule-item">
                Hubka iyo gaadiidka Army waxa loo adeegsan karaa oo keliya howlgalka rasmiga ah.
                <div class="rule-punishment">Ciqaab: Dismissal</div>
            </div>
            <div class="rule-item">
                Looma isticmaali karo arrimo shakhsi ama dil aan sharci lahayn.
            </div>
            <div class="rule-item">
                Lama oggola in hub ama gaadiid cid kale loo dhiibo (shacab ama factions kale).
            </div>
            <div class="rule-item">
                Gaadiidka Army waa in lagu isticmaalaa oo keliya goobaha hawlgalka.
            </div>
        </div>

        <div class="rule-section">
            <h2>4. Xeerarka Saldhigga (Base Rules)</h2>
            <div class="rule-item">
                Base-ka Army waa goob restricted military area; shacabka lama oggola gudaha.
                <div class="rule-punishment">Ciqaab: Dil (IC) / Warning / Kick + Reprimand</div>
            </div>
            <div class="rule-item">
                Lama oggola in askarta Army ay keenaan saaxiibo shacab ah gudaha base.
            </div>
            <div class="rule-item">
                Askarta lagama oggola inay AFK ku galaan gudaha base si ay "save" ama abuse u sameeyaan.
            </div>
        </div>

        <div class="rule-section">
            <h3>Xusuusin Muhiim ah</h3>
            <ul>
                <li>Reprimand badan waxay keeni karaan Dismissal.</li>
                <li>Ciqaab kasta waa in lagu caddeeyaa report rasmi ah.</li>
                <li>Si aad ugu soo biirto Army waa qasab inaad bartay dhammaan rules-kan oo aad diyaar u tahay inaad ku dhaqanto.</li>
            </ul>
        </div>
        `
    }
};

// Add more rules data for other categories
rulesData.medical = {
    title: "Shuruucda Medicalka",
    subtitle: "HOSPITAL RULES – SHANTA SOMALI RP (EMS DEPARTMENT)",
    content: `
    <div class="rule-section">
        <h2>1. Saacadaha Shaqada (Work Time)</h2>
        <div class="rule-item">
            <strong>1.1:</strong> Shaqada rasmiga ah ee EMS waxay socotaa 09:00 AM ilaa 11:30 PM. Dhakhaatiirta iyo kalkaaliyayaasha lagama oggola inay iska dhigi karaan off-duty inta lagu jiro saacadahaas.
        </div>
    </div>

    <div class="rule-section">
        <h2>2. Dharka Rasmiga ah (Uniform)</h2>
        <div class="rule-item">
            <strong>2.1:</strong> Inta lagu jiro shaqada, waa qasab in dhakhtarka ama kalkaalisadu xirtaan dharka rasmiga ah (EMS Uniform).
        </div>
    </div>

    <div class="rule-section">
        <h2>3. Daaweynta Dadka (Patient Care)</h2>
        <div class="rule-item">
            <strong>3.1:</strong> Waa mamnuuc in lacag laga qaado bukaan kasta marka la daaweynayo.
        </div>
        <div class="rule-item">
            <strong>3.2:</strong> Dhakhtarka ama kalkaalisada waa in ay si cadaalad ah oo ixtiraam leh ula dhaqmaan dadka oo dhan.
        </div>
    </div>

    <div class="rule-section">
        <h2>4. Ka Qaybgalka Wicitaanada (Emergency Calls)</h2>
        <div class="rule-item">
            <strong>4.1:</strong> Waa in si degdeg ah oo xirfad leh loogu jawaabo wicitaanada degdegga ah (Emergency Calls).
        </div>
        <div class="rule-item">
            <strong>4.2:</strong> Dib u dhaca joogtada ah ama iska indho tirka wicitaanada waxaa loo arkaa gaf culus.
        </div>
    </div>

    <div class="rule-section">
        <h3>Xusuusin:</h3>
        <p>Shuruucdan waxaa loogu talagalay in lagu ilaaliyo nidaamka caafimaadka iyo badbaadada bulshada. Qof kasta oo ku biiro EMS waa inuu akhriyaa, fahmaa, kuna dhaqmaa xeerarkan.</p>
    </div>
    `
};

// Add police rules data
rulesData.police = {
    title: "Shuruucda Policeka",
    subtitle: "Shuruucda Booliska (Police Rules) & Ciqaabtooda",
    content: `
    <div class="rule-section">
        <h2>1. Xeerarka Aasaasiga ah</h2>
        <div class="rule-item">
            <strong>1.1:</strong> Sarkaal Boolis waa inuu had iyo jeer xirtaa dharka rasmiga ah
            <div class="rule-punishment">Ciqaab: 1 Reprimand</div>
        </div>
        <div class="rule-item">
            <strong>1.2:</strong> Hubka Booliska looma isticmaali karo meel aan shaqo ahayn
            <div class="rule-punishment">Ciqaab: 1 Reprimand</div>
        </div>
        <div class="rule-item">
            <strong>1.3:</strong> Qof aan sabab sharci ah loo haysan lama qaban karo (False Arrest)
            <div class="rule-punishment">Ciqaab: Digniin + 1 Reprimand</div>
        </div>
    </div>

    <div class="rule-section">
        <h2>2. Dhaqanka iyo Anshaxda</h2>
        <div class="rule-item">
            <strong>2.1:</strong> Boolisku waa inuu shacabka ula dhaqmaa si sharaf iyo edeb leh
            <div class="rule-punishment">Ciqaab: 1 Warning → Demote One Rank</div>
        </div>
        <div class="rule-item">
            <strong>2.2:</strong> Musuqmaasuq iyo laaluush ma banaana
            <div class="rule-punishment">Ciqaab: Dismissal</div>
        </div>
        <div class="rule-item">
            <strong>2.3:</strong> Boolis lama arki karo isagoo daroogo ama khamri isticmaalaaya
            <div class="rule-punishment">Ciqaab: Dismissal</div>
        </div>
    </div>

    <div class="rule-section">
        <h2>3. Gaadiid iyo Hawlgallo</h2>
        <div class="rule-item">
            <strong>3.1:</strong> Gaadiidka Booliska waxa kaliya lagu wadi karaa marka shaqo lagu jiro
            <div class="rule-punishment">Ciqaab: 1 Warning</div>
        </div>
        <div class="rule-item">
            <strong>3.2:</strong> Boolisku uma isticmaali karo gaari gaar loo leeyahay shaqo
            <div class="rule-punishment">Ciqaab: 1 Reprimand</div>
        </div>
    </div>

    <div class="rule-section">
        <h3>Xusuusin:</h3>
        <p>Sarkaal Boolis hadduu jebiyo sharci kasta oo ku xusan xeerkan, ciqaabtiisu waxay noqon kartaa: Warning → Reprimand → Demote → Dismissal.</p>
    </div>
    `
};

// Add remaining rules data...
rulesData.gangs = {
    title: "Shuruucda Gangska",
    subtitle: "Sharuucda Gangs-ka – Shanta Somalia RP",
    content: `
    <div class="rule-section">
        <h2>Xeerarka Guud ee Gangs-ka:</h2>
        
        <div class="rule-item">
            <strong>1. Tirada Xubnaha</strong><br>
            Gang kasta wuxuu ka koobnaan karaa ugu badnaan 8 xubnood, ugu yaraan 6 xubnood.
            <div class="rule-punishment">Ciqaab: Haddii lagu dhaafo → Warning / Disband Gang</div>
        </div>

        <div class="rule-item">
            <strong>2. Dil ama Afduub Qof</strong><br>
            Gang qof kuma dilayo qof aan fasax lahayn, kuma afduubayo qof aan la ogolayn.
            <div class="rule-punishment">Ciqaab: 20 daqiiqo jail + 1 Strike</div>
        </div>

        <div class="rule-item">
            <strong>3. Uniform (Dharka Gang-ga)</strong><br>
            Gang kasta waa inuu yeeshaa dharka u gaar ah, xubnaha waa inay xirtaan.
            <div class="rule-punishment">Haddii qof kale xirto dharka gang-ga: 3 digniin → haddii la diido Strike</div>
        </div>

        <div class="rule-item">
            <strong>4. 3 Strike System</strong><br>
            Marka 3 strikes la buuxiyo → Gang-ka waa la kala dirayaa (Disbanded)
        </div>

        <div class="rule-item">
            <strong>5. Mission-ka</strong><br>
            Gang kasta wuxuu qaadan karaa hal mission.
            <div class="rule-punishment">Haddii la arko inuu ka badan yahay → 3 digniin → markaas waa la tirtiray</div>
        </div>
    </div>
    `
};

rulesData.vip = {
    title: "Shuruucda VIPga",
    subtitle: "Sharuucda VIP – Shanta Somalia RP",
    content: `
    <div class="rule-section">
        <h2>Xeerarka Guud ee VIP:</h2>
        
        <div class="rule-item">
            <strong>1. Ixtiraam Guud</strong><br>
            VIP waa inuu raacaa dhammaan sharciyada server-ka.
            <div class="rule-punishment">Ciqaab: Digniin → VIP cancel haddii lagu celiyo</div>
        </div>

        <div class="rule-item">
            <strong>2. Ma Jebin Kartid RP</strong><br>
            VIP laguma isticmaali karo in lagu jebiyo roleplay.
            <div class="rule-punishment">Ciqaab: Kick / Ban kumeel gaar</div>
        </div>

        <div class="rule-item">
            <strong>3. Isticmaalka Saxda ah</strong><br>
            VIP waxaa loogu talagalay kaliya adeeg & taageero, ma aha in lagu xadgudbo.
        </div>

        <div class="rule-item">
            <strong>4. VIP Maaha Immune</strong><br>
            VIP ma badbaadinayo qofka haddii uu jebiyo sharciyada guud.
        </div>

        <div class="rule-item">
            <strong>5. Qof Kale Lama Siin Karo</strong><br>
            VIP laguma wareejin karo qof kale.
            <div class="rule-punishment">Ciqaab: VIP cancel + Wargelin rasmi ah</div>
        </div>
    </div>
    `
};

rulesData.hostage = {
    title: "Shuruucda Hostageka",
    subtitle: "HOSTAGE RULES – SHANTA SOMALI RP",
    content: `
    <div class="rule-section">
        <h2>Xeerarka Afduubka (Hostage Rules)</h2>
        
        <div class="rule-item">
            <strong>1. Fasaxa Afduubka</strong><br>
            Afduub waxaa lagu sameyn karaa oo keliya qof sharci-darro sameeya ama aad sabab u leedahay.
            <div class="rule-punishment">Afduub aan sabab lahayn: Jail 30 minutes</div>
        </div>

        <div class="rule-item">
            <strong>2. Mudadda Afduubka</strong><br>
            Hostage waxaa loo hawi karaa ugu badnaan 20 daqiiqo.
            <div class="rule-punishment">Dheeraad: Warning + Release</div>
        </div>

        <div class="rule-item">
            <strong>3. Daawashada Hostage-ga</strong><br>
            Hostage-ga waa in had iyo jeer la hayo oo la daawado.
        </div>

        <div class="rule-item">
            <strong>4. Lacagta Hostage-ga</strong><br>
            Lacagta hostage waxaa lagu weydiin karaa ugu badnaan $50,000.
        </div>

        <div class="rule-item">
            <strong>5. Dil Hostage</strong><br>
            Hostage-ga lama dili karo sabab la'aan ama si cayiman.
            <div class="rule-punishment">Ciqaab: Jail 40 minutes + Strike</div>
        </div>
    </div>
    `
};

rulesData.arrest = {
    title: "Arrest System",
    subtitle: "Xadgudubyada Xabsiga – Shanta Somalia RP",
    content: `
    <div class="rule-section">
        <h2>A. Dembiyada Waaweyn (20 daqiiqo xabsi)</h2>
        
        <div class="rule-item"><strong>a1:</strong> Qabsashada xarumaha dowladda</div>
        <div class="rule-item"><strong>a2:</strong> Ku qabsashada awood ciidan</div>
        <div class="rule-item"><strong>a3:</strong> Afduub ama qafaalid</div>
        <div class="rule-item"><strong>a4:</strong> Shil dil ku ah qof lugeynaya</div>
        <div class="rule-item"><strong>a5:</strong> Isku day xatooyo</div>
        <div class="rule-item"><strong>a6:</strong> Dhaca ama weerar boolis</div>
        <div class="rule-item"><strong>a7:</strong> Gelid sharci-darro ah dhul dowladeed ama la ilaaliyo</div>
        <div class="rule-item"><strong>a8:</strong> Furitaanka rasaas meel dadweyne ah</div>
        <div class="rule-item"><strong>a9:</strong> Laaluush siin boolis</div>
        <div class="rule-item"><strong>a10:</strong> Dil muwaadin ama askari</div>
        
        <div class="rule-punishment">Ciqaab: 20 daqiiqo jail</div>
    </div>

    <div class="rule-section">
        <h2>B. Dembiyada Muwaadiniinta (10 daqiiqo xabsi)</h2>
        
        <div class="rule-item"><strong>b1:</strong> Waxyeello hanti dowladeed ama gaar loo leeyahay</div>
        <div class="rule-item"><strong>b2:</strong> Wicitaan been ah oo gurmad/boolis</div>
        <div class="rule-item"><strong>b3:</strong> Fowdo iyo fal anshax xumo</div>
        <div class="rule-item"><strong>b4:</strong> Han-jabaad dil ama fal dil ah</div>
        <div class="rule-item"><strong>b5:</strong> Aflagaaddo shaqaale dowladeed</div>
        <div class="rule-item"><strong>b6:</strong> Baad iyo lacag xoog lagu dalbado</div>
        
        <div class="rule-punishment">Ciqaab: 10 daqiiqo jail</div>
    </div>

    <div class="rule-section">
        <h2>C. Xadgudubyada Maamulka (5 daqiiqo xabsi)</h2>
        
        <div class="rule-item"><strong>c1:</strong> Ka hortag boolis marka la xirayo</div>
        <div class="rule-item"><strong>c2:</strong> Diidmo amarka booliska</div>
        <div class="rule-item"><strong>c3:</strong> Caawin qof kale inuu booliska ka baxsado</div>
        <div class="rule-item"><strong>c4:</strong> Jabinta sharciyada wadooyinka</div>
        <div class="rule-item"><strong>c5:</strong> Weerar ama garaacid muwaadin</div>
        <div class="rule-item"><strong>c6:</strong> Diidmo in la bixiyo dukumiintiyada</div>
        
        <div class="rule-punishment">Ciqaab: 5 daqiiqo jail</div>
    </div>
    `
};

rulesData.government = {
    title: "Shuruucda Governmentga",
    subtitle: "Xeerarka Xubnaha Madaxtooyada & Dowladda – Shanta Somalia RP",
    content: `
    <div class="rule-section">
        <h2>1. Kala Dambeyn iyo Awood Qaybsi</h2>
        <div class="rule-item">
            Amarada ku saabsan amniga Madaxtooyada waxaa kaliya bixiya:
            <ul>
                <li>Madaxweynaha</li>
                <li>Ra'iisul Wasaaraha</li>
                <li>Wasiirka Gaashaandhigga</li>
                <li>Taliyaha Amniga Madaxtooyada</li>
            </ul>
            <div class="rule-punishment">Qof kasta oo intaas ahayn oo amar bixiya: Digniin / Shaqo Ka Eryid</div>
        </div>
    </div>

    <div class="rule-section">
        <h2>2. Isticmaalka Hubka</h2>
        <div class="rule-item">
            Hub dowladeed waxaa la adeegsan karaa oo keliya:
            <ul>
                <li>Marka la difaacayo nafta madaxda ama shacabka</li>
                <li>Marka la ilaalinayo amniga Madaxtooyada</li>
            </ul>
            <div class="rule-punishment">Hub looma adeegsan karo xaalad aan sharciyeysanayn: Shaqo Ka Eryid + Magaalada Loo Celiyo</div>
        </div>
    </div>

    <div class="rule-section">
        <h2>3. Dil Sharci Daro ah</h2>
        <div class="rule-item">
            Xubintii si sharci darro ah u dilo muwaadin ama xubin kale oo dowladeed iyadoo aan amar haysan
            <div class="rule-punishment">Ciqaab: Shaqo Ka Eryid + Liiska Madow (Blacklist)</div>
        </div>
    </div>

    <div class="rule-section">
        <h2>4. Musuqmaasuq & Laaluush</h2>
        <div class="rule-item">
            Xubintii lagu helo laaluush qaadasho ama musuqmaasuq shaqada
            <div class="rule-punishment">Ciqaab: Shaqo Ka Eryid</div>
        </div>
    </div>
    `
};

rulesData.mechanic = {
    title: "Shuruucda Mechanic",
    subtitle: "MECHANIC RULES – SHANTA SOMALI RP",
    content: `
    <div class="rule-section">
        <h2>1. Xushmad & Anshax</h2>
        <div class="rule-item">
            <strong>1.1:</strong> Makanik waa inuu had iyo jeer dadka kale u muujiyo xushmad iyo edeb.
        </div>
        <div class="rule-item">
            <strong>1.2:</strong> Looma ogola khiyaano, adeeg qarsoon, ama qiimo been abuur ah oo lagu qaldo macaamiisha.
        </div>
        <div class="rule-item">
            <strong>1.3:</strong> La shaqeynta kooxo burcad ama dambiilayaal ah waa mid mamnuuc ah.
        </div>
    </div>

    <div class="rule-section">
        <h2>2. Shaqada & Uniform-ka</h2>
        <div class="rule-item">
            <strong>2.1:</strong> Waa khasab in makanik uu xirto uniform-ka rasmiga ah inta uu shaqada ku jiro.
        </div>
        <div class="rule-item">
            <strong>2.2:</strong> Haddii makanik uu maqnaado muddo 3 maalmood ah, waxa laga qaadayaa xilkiisa.
        </div>
    </div>

    <div class="rule-section">
        <h2>3. Adeegga Macaamiisha</h2>
        <div class="rule-item">
            <strong>3.1:</strong> Haddii aad shaqada ku jirto waa mamnuuc inaad diido adeeg bixinta macaamiisha.
        </div>
        <div class="rule-item">
            <strong>3.2:</strong> Aflagaado ama luuqad aan habboonayn lama ogola.
        </div>
    </div>

    <div class="rule-section">
        <h3>Xusuusin:</h3>
        <p>Qofka jebiya shuruucdan waxaa lagu qaadi doonaa ciqaabta ku cad xeer kasta. Haddii jebintu tahay mid culus, waxaa laga qaadi doonaa xilka.</p>
    </div>
    `
};

rulesData.robbery = {
    title: "Shuruucda Robberyga",
    subtitle: "ROBBERY RULES – SHANTA SOMALI RP",
    content: `
    <div class="rule-section">
        <h2>Xeerarka Dhaca (Robbery Rules)</h2>
        
        <div class="rule-item">
            <strong>1. Dhaca Shakhsiyeed</strong><br>
            Shaqsi kasta waxaa lagu dhici karaa haddii aad leedahay sabab IC.
            <div class="rule-punishment">Dhac sabab la'aan: Jail 20 minutes</div>
        </div>

        <div class="rule-item">
            <strong>2. Dhaca Dukaanka</strong><br>
            Dukaamo waxaa la dhici karaa laakiin waa in la raacaa hab dhaqanka roleplay.
        </div>

        <div class="rule-item">
            <strong>3. Dhaca Bankiga</strong><br>
            Bank robbery waa hawlgal weyn oo u baahan ogolaansho maamul.
        </div>

        <div class="rule-item">
            <strong>4. Lacagta Dhaca</strong><br>
            Lacag dhac waxaa laga qaadi karaa ugu badnaan 70% ee lacagta qofka hayo.
        </div>

        <div class="rule-item">
            <strong>5. Dil kadib Dhac</strong><br>
            Qofka la dhacay lama dili karo haddii uu raaco amarrada.
            <div class="rule-punishment">Dil kadib dhac: Jail 25 minutes + Strike</div>
        </div>
    </div>
    `
};

// Rule Categories Click Handler
ruleCategories.forEach(category => {
    category.addEventListener('click', () => {
        const ruleType = category.getAttribute('data-rule');
        showRuleDetail(ruleType);
    });
});

function showRuleDetail(ruleType) {
    // Hide all pages
    pages.forEach(page => page.classList.remove('active'));
    
    // Create or update rule detail page
    let ruleDetailPage = document.getElementById(`${ruleType}-rules`);
    if (!ruleDetailPage) {
        ruleDetailPage = document.createElement('div');
        ruleDetailPage.className = 'page rule-detail';
        ruleDetailPage.id = `${ruleType}-rules`;
        document.querySelector('.main-content').appendChild(ruleDetailPage);
    }
    
    // Get rule data
    const ruleData = rulesData[ruleType];
    if (ruleData) {
        ruleDetailPage.innerHTML = `
            <div class="content-section">
                <button class="back-btn" onclick="showRulesPage()">
                    <i class="fas fa-arrow-left"></i> Back to Rules
                </button>
                <h1>${ruleData.title}</h1>
                <div class="breadcrumb">
                    <span>Home</span> / <span>Rules</span> / <span>${ruleData.title}</span>
                </div>
                ${ruleData.content}
            </div>
        `;
    }
    
    // Show rule detail page
    ruleDetailPage.classList.add('active');
    ruleDetailPage.style.display = 'block';
}

function showRulesPage() {
    // Hide all pages and rule details
    document.querySelectorAll('.page, .rule-detail').forEach(element => {
        element.classList.remove('active');
        if (element.classList.contains('rule-detail')) {
            element.style.display = 'none';
        }
    });
    
    // Show rules page
    document.getElementById('rules').classList.add('active');
    
    // Update navigation
    navLinks.forEach(link => link.classList.remove('active'));
    document.querySelector('[data-page="rules"]').classList.add('active');
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    // Show home page by default
    document.getElementById('home').classList.add('active');
    
    // Smooth scrolling disabled - not needed for this SPA
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeMenu();
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Contact Form Functionality
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const captchaAnswer = parseInt(formData.get('captcha'));
            
            // Validate captcha (11 + 8 = 19)
            if (captchaAnswer !== 19) {
                alert('Please solve the math problem correctly.');
                return;
            }
            
            // Get form values
            const firstName = formData.get('firstName');
            const lastName = formData.get('lastName');
            const phone = formData.get('phone');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Create mailto link with form data
            const subject = `Contact from ${firstName} ${lastName}`;
            const body = `Name: ${firstName} ${lastName}\nPhone: ${phone}\nEmail: ${email}\n\nMessage:\n${message}`;
            const mailtoLink = `mailto:shantasomali49@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            
            // Open email client
            window.location.href = mailtoLink;
            
            // Show success message
            alert('Thank you for your message! Your email client will open to send the message.');
            
            // Reset form
            contactForm.reset();
        });
    }
});

// Add search functionality (future enhancement)
function searchRules(query) {
    // Implementation for searching through rules
    console.log('Searching for:', query);
}