import { initializeAccount, signInWithEmail, createEmailAccount, signInWithGoogle, signInWithGitHub, signOutAccount } from './account.js';

// Keep the original database name so existing Smriti archives are found and migrated.
const DB_NAME = 'smriti-kuldeep-local';
const DB_VERSION = 1;
const STORE_KEY = 'archive';
const PREF_KEY = 'world-local-settings-v1';
const DRAFT_KEY = 'world-local-draft-v1';
const today = () => new Date().toISOString().slice(0, 10);
const id = () => crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

const words = {
  en: {
    overview:'Overview', memories:'Memories', timeline:'Timeline', collections:'Collections', favourites:'Favourites', archive:'Archive', settings:'Settings',
    add:'Add a memory', addNew:'New memory', greeting:'Good evening', welcome:'Keep the small and big moments of life here, and return to them whenever you wish.',
    archiveSummary:'Your archive at a glance', total:'Total memories', month:'This month', saved:'Favourites', collectionCount:'Collections',
    today:'On this day in your archive', noneToday:'No earlier memory was found for this date.', todayCopy:'Save a moment, feeling, or story today so this date stays with you.',
    recent:'Recently added', emptyTitle:'Your World archive is waiting for its first memory', emptyCopy:'Write a story, save a photograph, or record a small moment. Your archive will grow at your pace.',
    stepOne:'Write a memory and add a photo or place.', stepTwo:'Group moments into collections.', stepThree:'Export a JSON backup from Settings.', start:'Start your archive',
    allMemories:'All memories', search:'Search titles, stories, people, places, tags…', sort:'Sort', newest:'Newest first', oldest:'Oldest first', titleAZ:'Title A–Z', accent:'Accent colour',
    collection:'Collection', allCollections:'All collections', mood:'Mood', anyMood:'Any mood', filter:'Filter', clear:'Clear filters', noResults:'No memories match these filters.',
    date:'Date', story:'Your story', people:'People', place:'Place', tags:'Tags', why:'Why this matters', favourite:'Favourite', photos:'Photos', addPhotos:'Add photos',
    title:'Title', category:'Collection', chooseCollection:'Choose a collection', save:'Save memory', cancel:'Cancel', edit:'Edit', details:'Details', open:'Open memory',
    archiveAction:'Move to archive', restore:'Restore', delete:'Delete permanently', confirm:'Confirm', close:'Close', remove:'Remove', changePhoto:'Caption',
    createCollection:'Create collection', renameCollection:'Rename collection', deleteCollection:'Delete collection', newCollection:'New collection', custom:'Custom',
    collectionName:'Collection name', collectionHint:'Give this group a name you will recognise later.', memoriesIn:'memories', noCollections:'No collections found.',
    timelineTitle:'Timeline', timelineCopy:'Your moments, in the order they happened.', year:'Year', allYears:'All years',
    settingsTitle:'Your archive settings', settingsCopy:'Make World feel like yours. Preferences stay in this browser.', profile:'Profile', displayName:'Display name', appearance:'Appearance', language:'Language',
    light:'Light ivory', dark:'Dark royal', gold:'Antique gold', rose:'Rose gold', fontSize:'Text size', compact:'Compact', regular:'Regular', large:'Large',
    layout:'Memory layout', cards:'Cards', list:'List', dateFormat:'Date format', startPage:'Start page', autosave:'Save drafts automatically', on:'On', off:'Off',
    data:'Your data', localNotice:'Your memories and photos stay in this browser on this computer. They are not uploaded or synced.', export:'Export backup', import:'Import backup',
    clearArchive:'Delete all archive data', clearHint:'This removes saved memories, custom collections, and the draft from this browser. It cannot be undone unless you have a backup.',
    backupReady:'Backup downloaded.', backupInvalid:'This file is not a valid World backup.', backupChoose:'Choose how to import this backup.', replace:'Replace archive', merge:'Merge memories',
    importDone:'Backup imported.', clearPrompt:'Type DELETE to confirm clearing the archive.', deletedAll:'Archive data cleared.', titleRequired:'Please add a title before saving.',
    savedToast:'Memory saved.', updatedToast:'Memory updated.', archivedToast:'Moved to archive.', restoredToast:'Memory restored.', deletedToast:'Memory deleted.',
    collectionCreated:'Collection created.', collectionUpdated:'Collection updated.', collectionDeleted:'Collection deleted. Its memories moved to Other.',
    confirmDelete:'This action is permanent. Continue?', confirmClear:'This will remove every saved memory, custom collection, and draft from this browser.', delete:'Delete',
    noStory:'No story was added for this memory.', draftRestored:'Your saved draft was reopened.', draftSaved:'Draft saved in this browser.', privacy:'Private on this device',
    moodJoyful:'Joyful', moodPeaceful:'Peaceful', moodGrateful:'Grateful', moodNostalgic:'Nostalgic', moodHopeful:'Hopeful', moodOther:'Other',
    noPhotos:'No photos attached', browse:'Browse photos', listEmpty:'No memories yet. Add the first one when you are ready.',
    more:'More', back:'Back', chooseYear:'Choose year', archivedEmpty:'Nothing in the archive bin.', settingsSaved:'Preference saved.',
    fileTooLarge:'That photo could not be saved. Try a smaller image.', confirmImport:'Your current archive data will be replaced. Continue?', deleteCollectionCopy:'Its memories will be moved to Other before the collection is removed.',
    recoverDraft:'A saved draft is available. Open it?', recover:'Open draft', discard:'Discard draft', importConflict:'The backup contains memories already in this archive. Merge keeps both and skips duplicate IDs.',
    optional:'Optional', required:'Required', nameMissing:'Please enter a display name.', noData:'Nothing here yet.', monthFilter:'Current month', all:'All', favoritesOnly:'Favourites only',
    account:'Account', localMode:'Local profile', signedIn:'Signed in', signIn:'Sign in', signUp:'Create account', signOut:'Sign out', email:'Email address', password:'Password', fullName:'Your name',
    accountTitle:'Your World account', accountLocal:'Sign in to greet you by your account name. Each account has its own archive on this device.', accountConnected:'Your account is connected. This device keeps its archive locally.',
    accountSetup:'To enable accounts, add your Firebase web app settings to firebase-config.js and enable Email/Password and Google in Firebase Authentication.', accountMissing:'Firebase is not configured yet. Local mode is ready; account sign-in needs your Firebase project settings.',
    google:'Continue with Google', github:'Continue with GitHub', createInstead:'New here? Create an account', signInInstead:'Already have an account? Sign in', accountError:'Account sign-in could not be completed.', googleDesktop:'Google sign-in opens in a regular browser. Use email and password in the desktop app.',
    accountReady:'Welcome to World.', accountSignedOut:'Signed out. Your local profile is active.', accountArchive:'Private archive on this device',
    oauthBrowser:'Google and GitHub sign-in are available in a regular browser. Use email and password in the desktop app.',
  },
  hi: {
    overview:'Jhalak', memories:'Yaadein', timeline:'Samay Rekha', collections:'Sangrah', favourites:'Pasandida', archive:'Archive', settings:'Settings',
    add:'Nayi yaad jodein', addNew:'Nayi yaad', greeting:'Shubh sandhya', welcome:'Zindagi ke chhote-bade pal yahan shanti se likhein aur kabhi bhi dobara padhein.',
    archiveSummary:'Aapke sangrah ka saar', total:'Kul yaadein', month:'Is mahine', saved:'Pasandida', collectionCount:'Sangrah',
    today:'Aaj ki tareekh par aapke sangrah mein', noneToday:'Aaj ki tareekh par abhi koi purani yaad nahi mili.', todayCopy:'Aaj ka koi khaas pal, ehsaas ya baat likhkar is din ko hamesha ke liye mehfooz karein.',
    recent:'Haal hi mein jodi gayi yaadein', emptyTitle:'Aapka World sangrah pehli yaad ka intezar kar raha hai', emptyCopy:'Koi kahani likhein, tasveer sambhalein ya chhota sa pal note karein. Aapka sangrah aapki raftaar se badhega.',
    stepOne:'Yaad likhein aur photo ya jagah jodein.', stepTwo:'Palon ko sangrah mein sajayein.', stepThree:'Settings se JSON backup download karein.', start:'Apna sangrah shuru karein',
    allMemories:'Saari yaadein', search:'Title, kahani, log, jagah ya tags khojein…', sort:'Kram', newest:'Nayi pehle', oldest:'Purani pehle', titleAZ:'Title A–Z', accent:'Accent rang',
    collection:'Sangrah', allCollections:'Saare sangrah', mood:'Ehsaas', anyMood:'Koi bhi ehsaas', filter:'Filter', clear:'Filters hataayein', noResults:'In filters se koi yaad nahi mili.',
    date:'Tareekh', story:'Aapki kahani', people:'Log', place:'Jagah', tags:'Tags', why:'Yeh kyun khaas hai', favourite:'Pasandida', photos:'Tasveerein', addPhotos:'Tasveerein jodein',
    title:'Title', category:'Sangrah', chooseCollection:'Sangrah chunein', save:'Yaad save karein', cancel:'Radd karein', edit:'Badlein', details:'Jaankari', open:'Yaad kholein',
    archiveAction:'Archive mein bhejein', restore:'Wapas laayein', delete:'Hamesha ke liye mitaayein', confirm:'Pakka karein', close:'Band karein', remove:'Hataayein', changePhoto:'Caption',
    createCollection:'Sangrah banaayein', renameCollection:'Sangrah ka naam badlein', deleteCollection:'Sangrah mitaayein', newCollection:'Naya sangrah', custom:'Custom',
    collectionName:'Sangrah ka naam', collectionHint:'Aisa naam dein jo baad mein aasani se pehchaan aaye.', memoriesIn:'yaadein', noCollections:'Abhi koi sangrah nahi mila.',
    timelineTitle:'Samay Rekha', timelineCopy:'Aapke pal, jis kram mein hue.', year:'Saal', allYears:'Saare saal',
    settingsTitle:'Aapke sangrah ki settings', settingsCopy:'World ko apne hisaab se rakhein. Preferences isi browser mein save hongi.', profile:'Profile', displayName:'Dikhne wala naam', appearance:'Dikhavat', language:'Bhasha',
    light:'Light ivory', dark:'Dark royal', gold:'Antique gold', rose:'Rose gold', fontSize:'Text ka size', compact:'Chhota', regular:'Normal', large:'Bada',
    layout:'Yaadon ka layout', cards:'Cards', list:'List', dateFormat:'Tareekh ka format', startPage:'Khulte hi dikhne wala page', autosave:'Draft apne aap save karein', on:'Haan', off:'Nahi',
    data:'Aapka data', localNotice:'Aapki yaadein aur tasveerein isi computer ke is browser mein rehti hain. Ye upload ya sync nahi hoti.', export:'Backup export karein', import:'Backup import karein',
    clearArchive:'Saara archive data mitaayein', clearHint:'Isse is browser ki saved yaadein, custom collections aur draft mit jaayenge. Backup na ho to wapas nahi aa sakte.',
    backupReady:'Backup download ho gaya.', backupInvalid:'Yeh World ka sahi backup nahi lagta.', backupChoose:'Is backup ko kaise import karna hai?', replace:'Archive replace karein', merge:'Yaadein milaayein',
    importDone:'Backup import ho gaya.', clearPrompt:'Archive mitaane ke liye DELETE likhein.', deletedAll:'Archive data mita diya.', titleRequired:'Save karne se pehle title likhein.',
    savedToast:'Yaad save ho gayi.', updatedToast:'Yaad update ho gayi.', archivedToast:'Archive mein bhej di.', restoredToast:'Yaad wapas aa gayi.', deletedToast:'Yaad mita di.',
    collectionCreated:'Sangrah ban gaya.', collectionUpdated:'Sangrah update ho gaya.', collectionDeleted:'Sangrah mit gaya. Uski yaadein Other mein chali gayi.',
    confirmDelete:'Yeh kaam wapas nahi hoga. Aage badhein?', confirmClear:'Is browser se saari saved yaadein, custom collections aur draft mit jaayenge.', deleteConfirm:'Mitaayein',
    noStory:'Is yaad ke saath kahani nahi likhi gayi.', draftRestored:'Aapka saved draft khul gaya.', draftSaved:'Draft isi browser mein save ho gaya.', privacy:'Is device par private',
    moodJoyful:'Khushi', moodPeaceful:'Sukoon', moodGrateful:'Shukrguzaar', moodNostalgic:'Purani yaad', moodHopeful:'Umeed', moodOther:'Aur',
    noPhotos:'Koi tasveer nahi jodi', browse:'Tasveerein chunein', listEmpty:'Abhi koi yaad nahi hai. Jab chahein pehli yaad jodein.',
    more:'Aur', back:'Peechhe', chooseYear:'Saal chunein', archivedEmpty:'Archive mein abhi kuch nahi hai.', settingsSaved:'Preference save ho gayi.',
    fileTooLarge:'Tasveer save nahi ho paayi. Chhoti image try karein.', confirmImport:'Maujooda archive data replace ho jaayega. Aage badhein?', deleteCollectionCopy:'Sangrah hatane se pehle uski yaadein Other mein chali jaayengi.',
    recoverDraft:'Ek saved draft mila. Use kholna hai?', recover:'Draft kholein', discard:'Draft mitaayein', importConflict:'Backup mein kuch yaadein pehle se hain. Merge dono rakhega aur duplicate ID chhod dega.',
    optional:'Chahein to', required:'Zaroori', nameMissing:'Dikhne wala naam likhein.', noData:'Abhi yahan kuch nahi hai.', monthFilter:'Is mahine', all:'Sab', favoritesOnly:'Sirf pasandida',
    account:'Account', localMode:'Local profile', signedIn:'Account mein sign in', signIn:'Sign in karein', signUp:'Account banaayein', signOut:'Sign out karein', email:'Email address', password:'Password', fullName:'Aapka naam',
    accountTitle:'Aapka World account', accountLocal:'Account se sign in karein taaki aapko aapke naam se greet kiya jaaye. Har account ka archive is device par alag rahega.', accountConnected:'Aapka account connected hai. Is device par archive local rahega.',
    accountSetup:'Accounts ke liye firebase-config.js mein Firebase web settings daalein aur Firebase Authentication mein Email/Password aur Google enable karein.', accountMissing:'Firebase abhi configure nahi hai. Local mode tayyar hai; account sign-in ke liye Firebase project settings chahiye.',
    google:'Google se continue karein', github:'GitHub se continue karein', createInstead:'Naye hain? Account banaayein', signInInstead:'Pehle se account hai? Sign in karein', accountError:'Account sign-in poora nahi ho paaya.', googleDesktop:'Google sign-in regular browser mein khulta hai. Desktop app mein email aur password use karein.',
    accountReady:'World mein aapka swagat hai.', accountSignedOut:'Sign out ho gaya. Local profile active hai.', accountArchive:'Is device par private archive',
    oauthBrowser:'Google aur GitHub sign-in regular browser mein use karein. Desktop app mein email aur password chalega.',
  }
};

const localeMap = { en:'en-US', hi:'hi-IN', 'hi-Deva':'hi-IN', bn:'bn-IN', ta:'ta-IN', te:'te-IN', mr:'mr-IN', gu:'gu-IN', pa:'pa-IN', ur:'ur-PK', ml:'ml-IN', kn:'kn-IN', or:'or-IN', as:'as-IN', sa:'sa-IN', ne:'ne-NP', si:'si-LK', es:'es-ES', fr:'fr-FR', de:'de-DE', pt:'pt-BR', ar:'ar', ja:'ja-JP', zh:'zh-CN', ko:'ko-KR', ru:'ru-RU', it:'it-IT', id:'id-ID', tr:'tr-TR', vi:'vi-VN', th:'th-TH', fa:'fa-IR' };
const languageOptions = [['en','English'],['hi','Hindi · Roman'],['hi-Deva','हिन्दी · देवनागरी'],['bn','বাংলা · Bengali'],['ta','தமிழ் · Tamil'],['te','తెలుగు · Telugu'],['mr','मराठी · Marathi'],['gu','ગુજરાતી · Gujarati'],['pa','ਪੰਜਾਬੀ · Punjabi'],['ur','اردو · Urdu'],['ml','മലയാളം · Malayalam'],['kn','ಕನ್ನಡ · Kannada'],['or','ଓଡ଼ିଆ · Odia'],['as','অসমীয়া · Assamese'],['sa','संस्कृतम् · Sanskrit'],['ne','नेपाली · Nepali'],['si','සිංහල · Sinhala'],['es','Español · Spanish'],['fr','Français · French'],['de','Deutsch · German'],['pt','Português · Portuguese'],['ar','العربية · Arabic'],['ja','日本語 · Japanese'],['zh','简体中文 · Chinese'],['ko','한국어 · Korean'],['ru','Русский · Russian'],['it','Italiano · Italian'],['id','Bahasa Indonesia'],['tr','Türkçe · Turkish'],['vi','Tiếng Việt · Vietnamese'],['th','ไทย · Thai'],['fa','فارسی · Persian']];
const extraWords = {
  'hi-Deva': {overview:'अवलोकन',memories:'यादें',timeline:'समयरेखा',collections:'संग्रह',favourites:'पसंदीदा',archive:'आर्काइव',settings:'सेटिंग्स',add:'याद जोड़ें',addNew:'नई याद',greeting:'नमस्ते',welcome:'जीवन के छोटे-बड़े पलों को यहाँ संजोएँ और जब चाहें फिर से पढ़ें।',archiveSummary:'आपके संग्रह की एक झलक',total:'कुल यादें',month:'इस महीने',saved:'पसंदीदा',collectionCount:'संग्रह',recent:'हाल में जोड़ी गई यादें',emptyTitle:'आपका World संग्रह पहली याद का इंतज़ार कर रहा है',emptyCopy:'कोई कहानी लिखें, तस्वीर सहेजें या कोई छोटा पल दर्ज करें।',start:'अपना संग्रह शुरू करें',allMemories:'सभी यादें',search:'यादें खोजें…',collection:'संग्रह',settingsTitle:'आपके संग्रह की सेटिंग्स',settingsCopy:'World को अपने अंदाज़ में रखें।',profile:'प्रोफ़ाइल',displayName:'दिखने वाला नाम',appearance:'रूप',language:'भाषा',data:'आपका डेटा',localNotice:'आपकी यादें और तस्वीरें इस डिवाइस के इस ब्राउज़र में रहती हैं।',export:'बैकअप डाउनलोड करें',import:'बैकअप इम्पोर्ट करें'},
  bn: {overview:'পরিচিতি',memories:'স্মৃতি',timeline:'সময়রেখা',collections:'সংগ্রহ',favourites:'পছন্দের',archive:'আর্কাইভ',settings:'সেটিংস',add:'স্মৃতি যোগ করুন',addNew:'নতুন স্মৃতি',greeting:'শুভেচ্ছা',welcome:'জীবনের ছোট-বড় মুহূর্তগুলো এখানে রাখুন, ইচ্ছে হলে আবার পড়ুন।',archiveSummary:'আপনার স্মৃতির এক ঝলক',total:'মোট স্মৃতি',month:'এই মাসে',saved:'পছন্দের',collectionCount:'সংগ্রহ',recent:'সাম্প্রতিক স্মৃতি',emptyTitle:'আপনার World আর্কাইভ প্রথম স্মৃতির অপেক্ষায়',emptyCopy:'একটি গল্প লিখুন, ছবি রাখুন, অথবা ছোট্ট মুহূর্তটি লিখে রাখুন।',start:'শুরু করুন',allMemories:'সব স্মৃতি',search:'স্মৃতি খুঁজুন…',collection:'সংগ্রহ',settingsTitle:'আপনার আর্কাইভ সেটিংস',settingsCopy:'World-কে নিজের মতো সাজান।',profile:'প্রোফাইল',displayName:'দেখানোর নাম',appearance:'চেহারা',language:'ভাষা',data:'আপনার ডেটা',localNotice:'স্মৃতি ও ছবি এই ডিভাইসের ব্রাউজারেই থাকে।',export:'ব্যাকআপ ডাউনলোড',import:'ব্যাকআপ ইমপোর্ট'},
  ta: {overview:'முகப்பு',memories:'நினைவுகள்',timeline:'காலவரிசை',collections:'தொகுப்புகள்',favourites:'விருப்பங்கள்',archive:'காப்பகம்',settings:'அமைப்புகள்',add:'நினைவு சேர்க்க',addNew:'புதிய நினைவு',greeting:'வணக்கம்',welcome:'வாழ்க்கையின் சிறிய பெரிய தருணங்களை இங்கே சேமித்து, விரும்பும் போது மீண்டும் படியுங்கள்.',archiveSummary:'உங்கள் நினைவுகளின் பார்வை',total:'மொத்த நினைவுகள்',month:'இந்த மாதம்',saved:'விருப்பங்கள்',collectionCount:'தொகுப்புகள்',recent:'சமீபத்திய நினைவுகள்',emptyTitle:'உங்கள் World காப்பகம் முதல் நினைவுக்காக காத்திருக்கிறது',emptyCopy:'ஒரு கதையை எழுதுங்கள், படத்தைச் சேமியுங்கள் அல்லது ஒரு தருணத்தைப் பதிவு செய்யுங்கள்.',start:'தொடங்குங்கள்',allMemories:'அனைத்து நினைவுகள்',search:'நினைவுகளைத் தேடுங்கள்…',collection:'தொகுப்பு',settingsTitle:'உங்கள் காப்பக அமைப்புகள்',settingsCopy:'World-ஐ உங்கள் விருப்பப்படி அமைக்கவும்.',profile:'சுயவிவரம்',displayName:'காட்டும் பெயர்',appearance:'தோற்றம்',language:'மொழி',data:'உங்கள் தரவு',localNotice:'நினைவுகளும் படங்களும் இந்த சாதன உலாவியில் சேமிக்கப்படும்.',export:'காப்புப்பிரதி ஏற்றுமதி',import:'காப்புப்பிரதி இறக்குமதி'},
  te: {overview:'అవలోకనం',memories:'జ్ఞాపకాలు',timeline:'కాలరేఖ',collections:'సేకరణలు',favourites:'ఇష్టమైనవి',archive:'ఆర్కైవ్',settings:'సెట్టింగ్‌లు',add:'జ్ఞాపకం జోడించండి',addNew:'కొత్త జ్ఞాపకం',greeting:'నమస్కారం',welcome:'జీవితంలోని చిన్నా పెద్ద క్షణాలను ఇక్కడ భద్రపరచి, మళ్లీ చదవండి.',archiveSummary:'మీ జ్ఞాపకాల చూపు',total:'మొత్తం జ్ఞాపకాలు',month:'ఈ నెల',saved:'ఇష్టమైనవి',collectionCount:'సేకరణలు',recent:'ఇటీవల జోడించినవి',emptyTitle:'మీ World ఆర్కైవ్ మొదటి జ్ఞాపకం కోసం ఎదురుచూస్తోంది',emptyCopy:'ఒక కథ రాయండి, ఫోటో భద్రపరచండి లేదా ఒక క్షణాన్ని నమోదు చేయండి.',start:'ప్రారంభించండి',allMemories:'అన్ని జ్ఞాపకాలు',search:'జ్ఞాపకాలను వెతకండి…',collection:'సేకరణ',settingsTitle:'మీ ఆర్కైవ్ సెట్టింగ్‌లు',settingsCopy:'World‌ను మీకు నచ్చినట్లు మార్చండి.',profile:'ప్రొఫైల్',displayName:'కనిపించే పేరు',appearance:'రూపం',language:'భాష',data:'మీ డేటా',localNotice:'మీ జ్ఞాపకాలు, ఫోటోలు ఈ పరికరంలోని బ్రౌజర్‌లో ఉంటాయి.',export:'బ్యాకప్ ఎగుమతి',import:'బ్యాకప్ దిగుమతి'},
  mr: {overview:'आढावा',memories:'आठवणी',timeline:'कालरेषा',collections:'संग्रह',favourites:'आवडते',archive:'संग्रहपेटी',settings:'सेटिंग्ज',add:'आठवण जोडा',addNew:'नवीन आठवण',greeting:'नमस्कार',welcome:'आयुष्यातले छोटे-मोठे क्षण इथे जतन करा आणि पुन्हा वाचा.',archiveSummary:'तुमच्या आठवणींचा आढावा',total:'एकूण आठवणी',month:'या महिन्यात',saved:'आवडते',collectionCount:'संग्रह',recent:'नुकत्याच जोडलेल्या आठवणी',emptyTitle:'तुमचा World संग्रह पहिल्या आठवणीची वाट पाहतोय',emptyCopy:'एखादी गोष्ट लिहा, फोटो जतन करा किंवा छोटा क्षण नोंदवा.',start:'सुरुवात करा',allMemories:'सर्व आठवणी',search:'आठवणी शोधा…',collection:'संग्रह',settingsTitle:'तुमच्या संग्रहाच्या सेटिंग्ज',settingsCopy:'World तुमच्या आवडीनुसार ठेवा.',profile:'प्रोफाइल',displayName:'दिसणारे नाव',appearance:'दिसणे',language:'भाषा',data:'तुमचा डेटा',localNotice:'आठवणी आणि फोटो या डिव्हाइसच्या ब्राउझरमध्ये राहतात.',export:'बॅकअप निर्यात',import:'बॅकअप आयात'},
  gu: {overview:'ઝાંખી',memories:'યાદો',timeline:'સમયરેખા',collections:'સંગ્રહ',favourites:'મનપસંદ',archive:'આર્કાઇવ',settings:'સેટિંગ્સ',add:'યાદ ઉમેરો',addNew:'નવી યાદ',greeting:'નમસ્તે',welcome:'જીવનની નાની-મોટી પળો અહીં સાચવો અને ફરી વાંચો.',archiveSummary:'તમારી યાદોની ઝલક',total:'કુલ યાદો',month:'આ મહિને',saved:'મનપસંદ',collectionCount:'સંગ્રહ',recent:'તાજેતરની યાદો',emptyTitle:'તમારું World આર્કાઇવ પહેલી યાદની રાહ જુએ છે',emptyCopy:'કોઈ વાર્તા લખો, ફોટો સાચવો અથવા નાની પળ નોંધો.',start:'શરૂ કરો',allMemories:'બધી યાદો',search:'યાદો શોધો…',collection:'સંગ્રહ',settingsTitle:'તમારા આર્કાઇવની સેટિંગ્સ',settingsCopy:'World ને તમારી રીતે ગોઠવો.',profile:'પ્રોફાઇલ',displayName:'દેખાતું નામ',appearance:'દેખાવ',language:'ભાષા',data:'તમારો ડેટા',localNotice:'યાદો અને ફોટા આ ઉપકરણના બ્રાઉઝરમાં રહે છે.',export:'બેકઅપ નિકાસ',import:'બેકઅપ આયાત'},
  pa: {overview:'ਝਲਕ',memories:'ਯਾਦਾਂ',timeline:'ਸਮਾਂ-ਰੇਖਾ',collections:'ਸੰਗ੍ਰਹਿ',favourites:'ਮਨਪਸੰਦ',archive:'ਆਰਕਾਈਵ',settings:'ਸੈਟਿੰਗਾਂ',add:'ਯਾਦ ਜੋੜੋ',addNew:'ਨਵੀਂ ਯਾਦ',greeting:'ਸਤ ਸ੍ਰੀ ਅਕਾਲ',welcome:'ਜ਼ਿੰਦਗੀ ਦੇ ਛੋਟੇ-ਵੱਡੇ ਪਲ ਇੱਥੇ ਸੰਭਾਲੋ ਅਤੇ ਮੁੜ ਪੜ੍ਹੋ।',archiveSummary:'ਤੁਹਾਡੀਆਂ ਯਾਦਾਂ ਦੀ ਝਲਕ',total:'ਕੁੱਲ ਯਾਦਾਂ',month:'ਇਸ ਮਹੀਨੇ',saved:'ਮਨਪਸੰਦ',collectionCount:'ਸੰਗ੍ਰਹਿ',recent:'ਹਾਲੀਆ ਯਾਦਾਂ',emptyTitle:'ਤੁਹਾਡਾ World ਆਰਕਾਈਵ ਪਹਿਲੀ ਯਾਦ ਦੀ ਉਡੀਕ ਵਿੱਚ ਹੈ',emptyCopy:'ਕਹਾਣੀ ਲਿਖੋ, ਤਸਵੀਰ ਸੰਭਾਲੋ ਜਾਂ ਕੋਈ ਪਲ ਦਰਜ ਕਰੋ।',start:'ਸ਼ੁਰੂ ਕਰੋ',allMemories:'ਸਾਰੀਆਂ ਯਾਦਾਂ',search:'ਯਾਦਾਂ ਲੱਭੋ…',collection:'ਸੰਗ੍ਰਹਿ',settingsTitle:'ਤੁਹਾਡੇ ਆਰਕਾਈਵ ਦੀਆਂ ਸੈਟਿੰਗਾਂ',settingsCopy:'World ਨੂੰ ਆਪਣੇ ਮੁਤਾਬਕ ਬਣਾਓ।',profile:'ਪ੍ਰੋਫ਼ਾਈਲ',displayName:'ਦਿਖਣ ਵਾਲਾ ਨਾਮ',appearance:'ਦਿੱਖ',language:'ਭਾਸ਼ਾ',data:'ਤੁਹਾਡਾ ਡਾਟਾ',localNotice:'ਯਾਦਾਂ ਅਤੇ ਤਸਵੀਰਾਂ ਇਸ ਡਿਵਾਈਸ ਦੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਰਹਿੰਦੀਆਂ ਹਨ।',export:'ਬੈਕਅੱਪ ਨਿਰਯਾਤ',import:'ਬੈਕਅੱਪ ਆਯਾਤ'},
  ur: {overview:'جائزہ',memories:'یادیں',timeline:'ٹائم لائن',collections:'مجموعے',favourites:'پسندیدہ',archive:'آرکائیو',settings:'ترتیبات',add:'یاد شامل کریں',addNew:'نئی یاد',greeting:'السلام علیکم',welcome:'زندگی کے چھوٹے بڑے لمحے یہاں محفوظ کریں اور دوبارہ پڑھیں۔',archiveSummary:'آپ کی یادوں کی جھلک',total:'کل یادیں',month:'اس مہینے',saved:'پسندیدہ',collectionCount:'مجموعے',recent:'حالیہ یادیں',emptyTitle:'آپ کا World آرکائیو پہلی یاد کا منتظر ہے',emptyCopy:'کہانی لکھیں، تصویر محفوظ کریں یا ایک لمحہ درج کریں۔',start:'شروع کریں',allMemories:'تمام یادیں',search:'یادیں تلاش کریں…',collection:'مجموعہ',settingsTitle:'آپ کے آرکائیو کی ترتیبات',settingsCopy:'World کو اپنی پسند کے مطابق بنائیں۔',profile:'پروفائل',displayName:'دکھائی دینے والا نام',appearance:'ظاہری شکل',language:'زبان',data:'آپ کا ڈیٹا',localNotice:'یادیں اور تصاویر اسی ڈیوائس کے براؤزر میں رہتی ہیں۔',export:'بیک اپ برآمد',import:'بیک اپ درآمد'},
  es: {overview:'Inicio',memories:'Recuerdos',timeline:'Cronología',collections:'Colecciones',favourites:'Favoritos',archive:'Archivo',settings:'Ajustes',add:'Añadir recuerdo',addNew:'Nuevo recuerdo',greeting:'Hola',welcome:'Guarda aquí los momentos grandes y pequeños de tu vida y vuelve a ellos cuando quieras.',archiveSummary:'Tu archivo en un vistazo',total:'Recuerdos totales',month:'Este mes',saved:'Favoritos',collectionCount:'Colecciones',recent:'Añadidos recientemente',emptyTitle:'Tu archivo World espera su primer recuerdo',emptyCopy:'Escribe una historia, guarda una foto o anota un momento.',start:'Empezar',allMemories:'Todos los recuerdos',search:'Buscar recuerdos…',collection:'Colección',settingsTitle:'Ajustes de tu archivo',settingsCopy:'Personaliza World a tu gusto.',profile:'Perfil',displayName:'Nombre visible',appearance:'Apariencia',language:'Idioma',data:'Tus datos',localNotice:'Tus recuerdos y fotos se guardan en este navegador de este dispositivo.',export:'Exportar copia',import:'Importar copia'},
  fr: {overview:'Accueil',memories:'Souvenirs',timeline:'Chronologie',collections:'Collections',favourites:'Favoris',archive:'Archives',settings:'Paramètres',add:'Ajouter un souvenir',addNew:'Nouveau souvenir',greeting:'Bonjour',welcome:'Gardez ici les grands et petits moments de votre vie et retrouvez-les quand vous le souhaitez.',archiveSummary:'Votre archive en un regard',total:'Souvenirs au total',month:'Ce mois-ci',saved:'Favoris',collectionCount:'Collections',recent:'Ajouts récents',emptyTitle:'Votre archive World attend son premier souvenir',emptyCopy:'Écrivez une histoire, gardez une photo ou notez un instant.',start:'Commencer',allMemories:'Tous les souvenirs',search:'Rechercher des souvenirs…',collection:'Collection',settingsTitle:'Paramètres de votre archive',settingsCopy:'Personnalisez World à votre façon.',profile:'Profil',displayName:'Nom affiché',appearance:'Apparence',language:'Langue',data:'Vos données',localNotice:'Vos souvenirs et photos restent dans ce navigateur sur cet appareil.',export:'Exporter la sauvegarde',import:'Importer la sauvegarde'},
  de: {overview:'Übersicht',memories:'Erinnerungen',timeline:'Zeitleiste',collections:'Sammlungen',favourites:'Favoriten',archive:'Archiv',settings:'Einstellungen',add:'Erinnerung hinzufügen',addNew:'Neue Erinnerung',greeting:'Guten Tag',welcome:'Bewahre hier die kleinen und großen Momente des Lebens auf und kehre jederzeit zu ihnen zurück.',archiveSummary:'Dein Archiv im Überblick',total:'Erinnerungen gesamt',month:'Diesen Monat',saved:'Favoriten',collectionCount:'Sammlungen',recent:'Zuletzt hinzugefügt',emptyTitle:'Dein World-Archiv wartet auf die erste Erinnerung',emptyCopy:'Schreibe eine Geschichte, speichere ein Foto oder notiere einen Moment.',start:'Loslegen',allMemories:'Alle Erinnerungen',search:'Erinnerungen suchen…',collection:'Sammlung',settingsTitle:'Archiv-Einstellungen',settingsCopy:'Gestalte World nach deinem Geschmack.',profile:'Profil',displayName:'Anzeigename',appearance:'Darstellung',language:'Sprache',data:'Deine Daten',localNotice:'Erinnerungen und Fotos bleiben in diesem Browser auf diesem Gerät.',export:'Sicherung exportieren',import:'Sicherung importieren'},
  pt: {overview:'Visão geral',memories:'Memórias',timeline:'Linha do tempo',collections:'Coleções',favourites:'Favoritos',archive:'Arquivo',settings:'Configurações',add:'Adicionar memória',addNew:'Nova memória',greeting:'Olá',welcome:'Guarde aqui os momentos grandes e pequenos da vida e volte a eles quando quiser.',archiveSummary:'Seu arquivo em um relance',total:'Total de memórias',month:'Este mês',saved:'Favoritos',collectionCount:'Coleções',recent:'Adicionadas recentemente',emptyTitle:'Seu arquivo World espera a primeira memória',emptyCopy:'Escreva uma história, guarde uma foto ou registre um momento.',start:'Começar',allMemories:'Todas as memórias',search:'Buscar memórias…',collection:'Coleção',settingsTitle:'Configurações do arquivo',settingsCopy:'Personalize o World do seu jeito.',profile:'Perfil',displayName:'Nome de exibição',appearance:'Aparência',language:'Idioma',data:'Seus dados',localNotice:'Suas memórias e fotos ficam neste navegador e dispositivo.',export:'Exportar backup',import:'Importar backup'},
  ar: {overview:'نظرة عامة',memories:'الذكريات',timeline:'الخط الزمني',collections:'المجموعات',favourites:'المفضلة',archive:'الأرشيف',settings:'الإعدادات',add:'أضف ذكرى',addNew:'ذكرى جديدة',greeting:'مرحباً',welcome:'احتفظ هنا بلحظات حياتك الكبيرة والصغيرة وعد إليها متى شئت.',archiveSummary:'أرشيفك في لمحة',total:'كل الذكريات',month:'هذا الشهر',saved:'المفضلة',collectionCount:'المجموعات',recent:'أضيفت مؤخراً',emptyTitle:'أرشيف World ينتظر أول ذكرى',emptyCopy:'اكتب قصة أو احفظ صورة أو دوّن لحظة.',start:'ابدأ',allMemories:'كل الذكريات',search:'ابحث في الذكريات…',collection:'مجموعة',settingsTitle:'إعدادات الأرشيف',settingsCopy:'خصّص World كما تحب.',profile:'الملف الشخصي',displayName:'الاسم الظاهر',appearance:'المظهر',language:'اللغة',data:'بياناتك',localNotice:'تبقى ذكرياتك وصورك في متصفح هذا الجهاز.',export:'تصدير نسخة احتياطية',import:'استيراد نسخة احتياطية'},
  ja: {overview:'概要',memories:'思い出',timeline:'タイムライン',collections:'コレクション',favourites:'お気に入り',archive:'アーカイブ',settings:'設定',add:'思い出を追加',addNew:'新しい思い出',greeting:'こんにちは',welcome:'人生の大切な瞬間も小さな瞬間もここに残し、いつでも読み返せます。',archiveSummary:'思い出の一覧',total:'思い出の合計',month:'今月',saved:'お気に入り',collectionCount:'コレクション',recent:'最近追加した思い出',emptyTitle:'Worldアーカイブは最初の思い出を待っています',emptyCopy:'物語を書いたり、写真を保存したり、瞬間を記録しましょう。',start:'始める',allMemories:'すべての思い出',search:'思い出を検索…',collection:'コレクション',settingsTitle:'アーカイブ設定',settingsCopy:'Worldを自分好みに整えましょう。',profile:'プロフィール',displayName:'表示名',appearance:'外観',language:'言語',data:'データ',localNotice:'思い出と写真はこの端末のブラウザーに保存されます。',export:'バックアップを書き出す',import:'バックアップを読み込む'},
  zh: {overview:'总览',memories:'回忆',timeline:'时间线',collections:'收藏集',favourites:'喜爱',archive:'归档',settings:'设置',add:'添加回忆',addNew:'新回忆',greeting:'你好',welcome:'把生活中的大小时刻记录在这里，随时回来重温。',archiveSummary:'你的回忆一览',total:'回忆总数',month:'本月',saved:'喜爱',collectionCount:'收藏集',recent:'最近添加',emptyTitle:'World 记忆库正在等待第一段回忆',emptyCopy:'写下故事、保存照片，或记录一个小瞬间。',start:'开始',allMemories:'所有回忆',search:'搜索回忆…',collection:'收藏集',settingsTitle:'记忆库设置',settingsCopy:'按你的喜好定制 World。',profile:'个人资料',displayName:'显示名称',appearance:'外观',language:'语言',data:'你的数据',localNotice:'回忆和照片保存在此设备的浏览器中。',export:'导出备份',import:'导入备份'}
};
Object.assign(words, extraWords);
Object.assign(words, {
  ml:{overview:'അവലോകനം',memories:'ഓർമ്മകൾ',timeline:'സമയരേഖ',collections:'ശേഖരങ്ങൾ',favourites:'പ്രിയപ്പെട്ടവ',archive:'ആർക്കൈവ്',settings:'ക്രമീകരണങ്ങൾ',add:'ഓർമ്മ ചേർക്കുക',greeting:'നമസ്കാരം',welcome:'ജീവിതത്തിലെ ചെറുതും വലുതുമായ നിമിഷങ്ങൾ ഇവിടെ സൂക്ഷിക്കൂ.',profile:'പ്രൊഫൈൽ',language:'ഭാഷ'},
  kn:{overview:'ಅವಲೋಕನ',memories:'ನೆನಪುಗಳು',timeline:'ಕಾಲರೇಖೆ',collections:'ಸಂಗ್ರಹಗಳು',favourites:'ಮೆಚ್ಚಿನವು',archive:'ಆರ್ಕೈವ್',settings:'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',add:'ನೆನಪು ಸೇರಿಸಿ',greeting:'ನಮಸ್ಕಾರ',welcome:'ಜೀವನದ ಸಣ್ಣ ಮತ್ತು ದೊಡ್ಡ ಕ್ಷಣಗಳನ್ನು ಇಲ್ಲಿ ಉಳಿಸಿ.',profile:'ಪ್ರೊಫೈಲ್',language:'ಭಾಷೆ'},
  or:{overview:'ସମୀକ୍ଷା',memories:'ସ୍ମୃତି',timeline:'ସମୟରେଖା',collections:'ସଂଗ୍ରହ',favourites:'ପସନ୍ଦ',archive:'ଆର୍କାଇଭ୍',settings:'ସେଟିଂ',add:'ସ୍ମୃତି ଯୋଡନ୍ତୁ',greeting:'ନମସ୍କାର',welcome:'ଜୀବନର ଛୋଟ ବଡ଼ ମୁହୂର୍ତ୍ତଗୁଡ଼ିକୁ ଏଠାରେ ରଖନ୍ତୁ।',profile:'ପ୍ରୋଫାଇଲ୍',language:'ଭାଷା'},
  as:{overview:'অৱলোকন',memories:'স্মৃতি',timeline:'সময়ৰেখা',collections:'সংগ্ৰহ',favourites:'প্ৰিয়',archive:'আৰ্কাইভ',settings:'ছেটিংছ',add:'স্মৃতি যোগ কৰক',greeting:'নমস্কাৰ',welcome:'জীৱনৰ সৰু-ডাঙৰ মুহূৰ্তবোৰ ইয়াত সাঁচি ৰাখক।',profile:'প্ৰ’ফাইল',language:'ভাষা'},
  sa:{overview:'अवलोकनम्',memories:'स्मृतयः',timeline:'कालरेखा',collections:'सङ्ग्रहाः',favourites:'प्रियाणि',archive:'सञ्चिका',settings:'विन्यासाः',add:'स्मृतिं योजयतु',greeting:'नमस्ते',welcome:'जीवनस्य लघून् महतः च क्षणान् अत्र रक्षतु।',profile:'परिचयः',language:'भाषा'},
  ne:{overview:'अवलोकन',memories:'सम्झनाहरू',timeline:'समयरेखा',collections:'सङ्ग्रह',favourites:'मनपर्ने',archive:'अभिलेख',settings:'सेटिङहरू',add:'सम्झना थप्नुहोस्',greeting:'नमस्कार',welcome:'जीवनका साना र ठूला क्षण यहाँ सुरक्षित राख्नुहोस्।',profile:'प्रोफाइल',language:'भाषा'},
  si:{overview:'දළ විශ්ලේෂණය',memories:'මතක',timeline:'කාලරේඛාව',collections:'එකතු',favourites:'ප්‍රියතම',archive:'සංරක්ෂණය',settings:'සැකසුම්',add:'මතකයක් එක් කරන්න',greeting:'ආයුබෝවන්',welcome:'ජීවිතයේ කුඩා හා විශාල මොහොත මෙහි සුරකින්න.',profile:'පැතිකඩ',language:'භාෂාව'},
  ko:{overview:'개요',memories:'추억',timeline:'타임라인',collections:'컬렉션',favourites:'즐겨찾기',archive:'보관함',settings:'설정',add:'추억 추가',greeting:'안녕하세요',welcome:'삶의 크고 작은 순간을 이곳에 간직하세요.',profile:'프로필',language:'언어'},
  ru:{overview:'Обзор',memories:'Воспоминания',timeline:'Хронология',collections:'Коллекции',favourites:'Избранное',archive:'Архив',settings:'Настройки',add:'Добавить воспоминание',greeting:'Здравствуйте',welcome:'Сохраняйте здесь важные и обычные моменты жизни.',profile:'Профиль',language:'Язык'},
  it:{overview:'Panoramica',memories:'Ricordi',timeline:'Cronologia',collections:'Raccolte',favourites:'Preferiti',archive:'Archivio',settings:'Impostazioni',add:'Aggiungi ricordo',greeting:'Ciao',welcome:'Conserva qui i momenti piccoli e grandi della tua vita.',profile:'Profilo',language:'Lingua'},
  id:{overview:'Ringkasan',memories:'Kenangan',timeline:'Linimasa',collections:'Koleksi',favourites:'Favorit',archive:'Arsip',settings:'Pengaturan',add:'Tambah kenangan',greeting:'Halo',welcome:'Simpan momen kecil dan besar dalam hidupmu di sini.',profile:'Profil',language:'Bahasa'},
  tr:{overview:'Genel Bakış',memories:'Anılar',timeline:'Zaman Çizelgesi',collections:'Koleksiyonlar',favourites:'Favoriler',archive:'Arşiv',settings:'Ayarlar',add:'Anı ekle',greeting:'Merhaba',welcome:'Hayatın küçük ve büyük anlarını burada sakla.',profile:'Profil',language:'Dil'},
  vi:{overview:'Tổng quan',memories:'Kỷ niệm',timeline:'Dòng thời gian',collections:'Bộ sưu tập',favourites:'Yêu thích',archive:'Lưu trữ',settings:'Cài đặt',add:'Thêm kỷ niệm',greeting:'Xin chào',welcome:'Lưu giữ những khoảnh khắc lớn nhỏ của cuộc sống tại đây.',profile:'Hồ sơ',language:'Ngôn ngữ'},
  th:{overview:'ภาพรวม',memories:'ความทรงจำ',timeline:'ไทม์ไลน์',collections:'คอลเลกชัน',favourites:'รายการโปรด',archive:'คลังเก็บ',settings:'การตั้งค่า',add:'เพิ่มความทรงจำ',greeting:'สวัสดี',welcome:'เก็บช่วงเวลาสำคัญและเล็กๆ ในชีวิตไว้ที่นี่',profile:'โปรไฟล์',language:'ภาษา'},
  fa:{overview:'نمای کلی',memories:'خاطرات',timeline:'خط زمانی',collections:'مجموعه‌ها',favourites:'علاقه‌مندی‌ها',archive:'بایگانی',settings:'تنظیمات',add:'افزودن خاطره',greeting:'سلام',welcome:'لحظه‌های کوچک و بزرگ زندگی را اینجا نگه دارید.',profile:'نمایه',language:'زبان'}
});

const defaultSettings = {
  name: 'Kuldeep Ambedkar', avatarData: '', avatarFit: 'cover', greetingText: '', lang: 'en', languageChosen: false, theme: 'aurora', visualStyle: 'folio', accent: 'coral', font: 'regular', layout: 'cards', dateFormat: 'long', startPage: 'overview', autosave: true
};
const starterCollections = [
  ['family','Family','⌂'], ['friends','Friends','♡'], ['travel','Travel','✦'], ['milestones','Milestones','◇'], ['school','School','✎'], ['ideas','Ideas','☼'], ['other','Other','∞']
].map(([id, name, icon]) => ({ id, name, icon, system: true }));

let db;
let archive = { memories: [], collections: structuredClone(starterCollections) };
let settings = loadSettings();
let activeStoreKey = 'archive:guest';
let authAccount = null;
let accountConfig = null;
let accountReady = false;
let authMode = 'signin';
let view = settings.startPage || 'overview';
let filters = { query: '', collection: '', mood: '', sort: 'newest', month: false };
let timelineYear = 'all';
let timelineCollection = '';
let modal = null;
let toastTimer = null;
let composerPhotos = [];
let importCandidate = null;
let indexOpen = false;

const root = document.getElementById('app');
const t = (key) => words[settings.lang]?.[key] ?? words.en[key] ?? key;
const esc = (value = '') => String(value).replace(/[&<>"']/g, (ch) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch]));
const avatarHTML = (className) => `<span class="${className}">${settings.avatarData ? `<img src="${esc(settings.avatarData)}" alt="">` : esc((settings.name.trim()[0] || 'K').toUpperCase())}</span>`;
const collectionName = (collectionId) => archive.collections.find((c) => c.id === collectionId)?.name || 'Other';
const activeMemories = (includeArchived = false) => archive.memories.filter((m) => includeArchived || !m.archived);
const locale = () => localeMap[settings.lang] || 'en-US';
const isHindi = () => settings.lang === 'hi' || settings.lang === 'hi-Deva';
const fmtDate = (date) => {
  if (!date) return '';
  const d = new Date(`${date}T12:00:00`);
  return new Intl.DateTimeFormat(locale(), settings.dateFormat === 'short' ? { day: '2-digit', month: 'short', year: 'numeric' } : { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
};
const nowLabel = () => new Intl.DateTimeFormat(locale(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
const draftKey = () => `${DRAFT_KEY}:${authAccount?.uid || 'guest'}`;

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(PREF_KEY) || localStorage.getItem('smriti-local-settings-v1') || '{}');
    if (!saved.languageChosen) { saved.lang = 'en'; if (saved.theme === 'royal') saved.theme = 'aurora'; }
    if (!saved.visualStyle) {
      saved.visualStyle = 'folio';
      if (saved.theme === 'aurora' && saved.accent === 'cyan') saved.accent = 'coral';
    }
    return { ...defaultSettings, ...saved };
  }
  catch { return { ...defaultSettings }; }
}
function saveSettings() {
  localStorage.setItem(PREF_KEY, JSON.stringify(settings));
  renderShell();
}
function openDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => request.result.createObjectStore('state');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
function dbRead(key = activeStoreKey) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction('state', 'readonly');
    const req = tx.objectStore('state').get(key);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
function dbWrite(value, key = activeStoreKey) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction('state', 'readwrite');
    tx.objectStore('state').put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}
function persist() { return dbWrite(archive, activeStoreKey).catch((error) => { console.error(error); showToast('Browser storage error. Export a backup and check available storage.'); }); }

async function handleAccountChanged(user) {
  const previousUid = authAccount?.uid || null;
  const nextUid = user?.uid || null;
  const nextKey = `archive:${user?.uid || 'guest'}`;
  if (activeStoreKey !== nextKey) {
    if (accountReady) await dbWrite(archive, activeStoreKey);
    activeStoreKey = nextKey;
    const saved = await dbRead(nextKey);
    if (saved && Array.isArray(saved.memories) && Array.isArray(saved.collections)) archive = saved;
    else {
      archive = { memories: [], collections: structuredClone(starterCollections) };
      await dbWrite(archive, nextKey);
    }
    filters = { query: '', collection: '', mood: '', sort: 'newest', month: false };
  }
  authAccount = user || null;
  if (user) settings.name = user.displayName || user.email?.split('@')[0] || defaultSettings.name;
  else settings.name = defaultSettings.name;
  localStorage.setItem(PREF_KEY, JSON.stringify(settings));
  if (accountReady && previousUid !== nextUid) {
    closeModal();
    renderShell();
    showToast(user ? t('accountReady') : t('accountSignedOut'));
  }
}

function renderShell() {
  const navItems = [ ['overview','⌂'], ['memories','▤'], ['timeline','◷'], ['collections','▧'], ['favourites','♡'], ['archive','▱'], ['settings','⚙'] ];
  const mobileItems = [['overview','⌂'],['memories','▤'],['timeline','◷'],['collections','▧'],['more','⋯']];
  root.innerHTML = `<div class="app-shell style-${esc(settings.visualStyle || 'folio')} theme-${esc(settings.theme || 'aurora')} accent-${esc(settings.accent || 'cyan')}" dir="${['ar','ur','fa'].includes(settings.lang) ? 'rtl' : 'ltr'}" lang="${esc(settings.lang)}" style="--font-scale:${settings.font === 'small' ? '.92' : settings.font === 'large' ? '1.08' : '1'};--avatar-fit:${settings.avatarFit === 'contain' ? 'contain' : 'cover'}">
    <div class="layout"><div class="main-column">
      <header class="topbar editorial-topbar">
        <div class="topbar-left"><button class="index-toggle" data-action="toggle-index" aria-expanded="${indexOpen}" aria-controls="world-index"><span class="index-bars" aria-hidden="true"><i></i><i></i></span><span>INDEX</span></button></div>
        <button class="editorial-brand" data-nav="overview" aria-label="World home"><img src="assets/world-mark.png" alt=""><span>WORLD</span></button>
        <div class="topbar-right"><button class="your-days-link" data-nav="timeline"><span class="bookmark-mark" aria-hidden="true">♧</span><span>YOUR DAYS</span></button><button class="profile-chip account-button" data-action="account" aria-label="${esc(t('account'))}">${avatarHTML('profile-avatar')}<span class="profile-copy"><strong>${esc(settings.name)}</strong><small>${esc(authAccount ? t('signedIn') : t('localMode'))}</small></span></button><button class="btn primary topbar-add" data-action="add">＋ ${esc(t('add'))}</button></div>
      </header>
      ${indexOpen ? `<button class="index-scrim" data-action="close-index" aria-label="Close index"></button><aside class="index-drawer" id="world-index" aria-label="Archive index"><div class="index-drawer-top"><span>WORLD / INDEX</span><button class="index-close" data-action="close-index" aria-label="Close index">×</button></div><p class="index-intro">${esc(settings.name)}<br><small>Personal memory archive</small></p><nav class="index-nav">${navItems.map(([key, icon], i) => `<button class="index-nav-item ${view === key ? 'active' : ''}" data-nav="${key}" aria-current="${view === key ? 'page' : 'false'}"><span class="index-number">0${i + 1}</span><span>${esc(t(key))}</span><span class="index-icon">${icon}</span></button>`).join('')}</nav><div class="index-footer">${esc(nowLabel())}<br><span>${esc(t('privacy'))}</span></div></aside>` : ''}
      <main id="content" class="content"></main>
    </div></div>
    <nav class="mobile-nav" aria-label="${esc(settings.lang === 'hi' ? 'Mobile navigation' : 'Mobile navigation')}">${mobileItems.map(([key, icon]) => `<button class="${view === key || (key === 'more' && ['favourites','archive','settings'].includes(view)) ? 'active' : ''}" data-nav="${key}"><span>${icon}</span><span>${esc(t(key === 'more' ? 'more' : key))}</span></button>`).join('')}</nav>
    <div id="modal-host"></div><div id="toast-host" aria-live="polite"></div></div>`;
  renderContent();
}

function renderContent() {
  const content = document.getElementById('content');
  if (!content) return;
  if (view === 'overview') content.innerHTML = overviewHTML();
  else if (view === 'memories') content.innerHTML = memoriesHTML(false);
  else if (view === 'favourites') content.innerHTML = memoriesHTML(true);
  else if (view === 'archive') content.innerHTML = archiveHTML();
  else if (view === 'timeline') content.innerHTML = timelineHTML();
  else if (view === 'collections') content.innerHTML = collectionsHTML();
  else if (view === 'settings') content.innerHTML = settingsHTML();
  else content.innerHTML = overviewHTML();
}

function emptyHTML(title, copy, button = true) {
  return `<div class="empty-state"><div class="empty-seal">✧</div><h3>${esc(title)}</h3><p>${esc(copy)}</p>${button ? `<button class="btn primary" data-action="add">＋ ${esc(t('start'))}</button>` : ''}${button ? `<div class="empty-steps"><span><b>01</b>${esc(t('stepOne'))}</span><span><b>02</b>${esc(t('stepTwo'))}</span><span><b>03</b>${esc(t('stepThree'))}</span></div>` : ''}</div>`;
}

function overviewHTML() {
  const all = activeMemories();
  const monthKey = today().slice(0, 7);
  const thisMonth = all.filter((m) => (m.date || '').startsWith(monthKey)).length;
  const todayMemories = all.filter((m) => (m.date || '').slice(5) === today().slice(5));
  const recent = [...all].sort((a,b) => (b.createdAt || '').localeCompare(a.createdAt || '')).slice(0, 3);
  const d = new Date();
  const month = new Intl.DateTimeFormat(locale(), { month: 'short' }).format(d);
  const greeting = settings.greetingText.trim() || t('greeting');
  return `<section class="folio-hero"><div class="folio-topline"><span>WORLD / PERSONAL ARCHIVE</span><span>COLLECTED MOMENTS · ${new Date().getFullYear()}</span></div><div class="folio-main"><div class="folio-copy"><div class="eyebrow">${esc(t('archiveSummary'))}</div><h1>Keep what<br><em>moves</em> you.</h1><p class="lead">${esc(t('welcome'))}</p><div class="hero-actions"><button class="btn primary folio-cta" data-action="add">＋ ${esc(t('add'))}</button><button class="text-link" data-nav="memories">${esc(t('allMemories'))} <span>↗</span></button></div><div class="folio-date"><span class="folio-date-rule"></span>${esc(nowLabel())}</div></div><aside class="folio-portrait" aria-label="${esc(greeting)} ${esc(settings.name)}">${settings.avatarData ? `<img class="hero-photo" src="${esc(settings.avatarData)}" alt="${esc(settings.name)}">` : `<img class="hero-photo hero-logo" src="assets/archive-engraving.svg" alt="Original illustrated landscape for your memory archive">`}<div class="portrait-index">PORTRAIT / 01</div><div class="hero-photo-shade"></div><div class="hero-caption"><span>${esc(greeting)}</span><strong>${esc(settings.name)}</strong><small>${esc(authAccount ? t('signedIn') : t('privacy'))}</small></div><button class="hero-edit" data-nav="settings" aria-label="Edit profile photo and greeting">↗</button></aside></div></section>
    <section class="stats folio-stats" aria-label="${esc(t('archiveSummary'))}"><button class="stat-card" data-stat="all"><span class="eyebrow">01 / ${esc(t('total'))}</span><span class="stat-number">${all.length}</span><span class="stat-label">${esc(t('memories'))}</span></button><button class="stat-card" data-stat="month"><span class="eyebrow">02 / ${esc(t('month'))}</span><span class="stat-number">${thisMonth}</span><span class="stat-label">${esc(t('month'))}</span></button><button class="stat-card" data-stat="favourites"><span class="eyebrow">03 / ${esc(t('saved'))}</span><span class="stat-number">${all.filter((m) => m.favorite).length}</span><span class="stat-label">${esc(t('favourites'))}</span></button><button class="stat-card" data-stat="collections"><span class="eyebrow">04 / INDEX</span><span class="stat-number">${archive.collections.length}</span><span class="stat-label">${esc(t('collections'))}</span></button></section>
    <div class="section-head editorial-section-head"><div><div class="eyebrow">01 — THE PRESENT</div><h2>${esc(t('today'))}</h2></div><span class="editorial-note">A small page in your story</span></div>
    ${todayMemories.length ? `<div class="memory-grid">${todayMemories.map(memoryCard).join('')}</div>` : `<div class="today-card"><div class="calendar-tile"><span>${esc(month)}</span><strong>${d.getDate()}</strong></div><div><h3>${esc(t('noneToday'))}</h3><p class="muted small">${esc(t('todayCopy'))}</p><button class="btn subtle" data-action="add">＋ ${esc(t('add'))}</button></div></div>`}
    <div class="section-head editorial-section-head"><div><div class="eyebrow">02 — THE ARCHIVE</div><h2>${esc(t('recent'))}</h2></div>${recent.length ? `<button class="text-link" data-nav="memories">${esc(t('allMemories'))} ↗</button>` : ''}</div>
    ${recent.length ? `<div class="memory-grid">${recent.map(memoryCard).join('')}</div>` : emptyHTML(t('emptyTitle'), t('emptyCopy'))}`;
}

function selectedMemories({ archived = false, favourites = false } = {}) {
  let list = archive.memories.filter((m) => Boolean(m.archived) === archived);
  if (favourites) list = list.filter((m) => m.favorite);
  if (filters.collection) list = list.filter((m) => m.collectionId === filters.collection);
  if (filters.mood) list = list.filter((m) => m.mood === filters.mood);
  if (filters.month) list = list.filter((m) => (m.date || '').startsWith(today().slice(0, 7)));
  const q = filters.query.trim().toLocaleLowerCase();
  if (q) list = list.filter((m) => [m.title,m.story,m.people,m.place,m.why,(m.tags || []).join(' '),collectionName(m.collectionId)].join(' ').toLocaleLowerCase().includes(q));
  list.sort((a,b) => filters.sort === 'oldest' ? (a.date || '').localeCompare(b.date || '') : filters.sort === 'title' ? a.title.localeCompare(b.title) : (b.date || '').localeCompare(a.date || ''));
  return list;
}

function memoriesHTML(favourites = false) {
  const list = selectedMemories({ favourites });
  const title = favourites ? t('favourites') : t('allMemories');
  const archived = false;
  return `<div class="eyebrow">${esc(t('memories'))}</div><div class="section-head" style="margin-top:8px"><div><h1>${esc(title)}</h1><p class="lead">${esc(favourites ? t('favoritesOnly') : t('welcome'))}</p></div><button class="btn primary" data-action="add">＋ ${esc(t('add'))}</button></div>
    <div class="toolbar"><label class="search-wrap"><span class="search-mark">⌕</span><input class="field" id="search-input" type="search" value="${esc(filters.query)}" placeholder="${esc(t('search'))}" aria-label="${esc(t('search'))}"></label><select class="select" id="collection-filter" aria-label="${esc(t('collection'))}"><option value="">${esc(t('allCollections'))}</option>${archive.collections.map((c) => `<option value="${esc(c.id)}" ${filters.collection === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select><select class="select" id="mood-filter" aria-label="${esc(t('mood'))}"><option value="">${esc(t('anyMood'))}</option>${moodOptions()}</select><select class="select" id="sort-filter" aria-label="${esc(t('sort'))}"><option value="newest" ${filters.sort === 'newest' ? 'selected' : ''}>${esc(t('newest'))}</option><option value="oldest" ${filters.sort === 'oldest' ? 'selected' : ''}>${esc(t('oldest'))}</option><option value="title" ${filters.sort === 'title' ? 'selected' : ''}>${esc(t('titleAZ'))}</option></select>${filters.month ? `<span class="pill">${esc(t('monthFilter'))}</span>` : ''}<button class="btn subtle" data-action="clear-filters">${esc(t('clear'))}</button></div>
    ${list.length ? `<div class="memory-grid ${settings.layout === 'list' ? 'list-mode' : ''}">${list.map((m) => memoryCard(m, { archived })).join('')}</div>` : emptyHTML((filters.query || filters.collection || filters.mood || filters.month) ? t('noResults') : favourites ? t('noData') : t('emptyTitle'), (filters.query || filters.collection || filters.mood || filters.month) ? t('noResults') : t('emptyCopy'), !favourites)}`;
}

function archiveHTML() {
  const list = [...archive.memories].filter((m) => m.archived).sort((a,b) => (b.date || '').localeCompare(a.date || ''));
  return `<div class="eyebrow">${esc(t('archive'))}</div><div class="section-head" style="margin-top:8px"><div><h1>${esc(t('archive'))}</h1><p class="lead">${esc(t('clearHint'))}</p></div></div>${list.length ? `<div class="memory-grid ${settings.layout === 'list' ? 'list-mode' : ''}">${list.map((m) => memoryCard(m, { archived: true })).join('')}</div>` : emptyHTML(t('archivedEmpty'), t('noData'), false)}`;
}

function memoryCard(m, { archived = false } = {}) {
  const photo = m.photos?.[0]?.data;
  const image = photo ? `<img class="card-photo" src="${photo}" alt="${esc(m.photos[0].caption || m.title)}">` : `<div class="card-photo-placeholder">✧</div>`;
  return `<article class="memory-card ${settings.layout === 'list' ? 'list-card' : ''}">${image}<div class="card-body"><div class="card-topline"><span>${esc(fmtDate(m.date))}</span><span>${m.favorite ? '♥' : ''}</span></div><h3 class="card-title">${esc(m.title)}</h3><p class="card-snippet">${esc(m.story || t('noStory'))}</p><div class="meta-row"><span class="pill">${esc(collectionName(m.collectionId))}</span>${m.place ? `<span class="pill">⌖ ${esc(m.place)}</span>` : ''}${m.mood ? `<span class="pill">${esc(moodLabel(m.mood))}</span>` : ''}</div></div><div class="card-actions"><button class="btn icon-only subtle" data-action="favorite" data-id="${esc(m.id)}" aria-label="${esc(t('favourite'))}" title="${esc(t('favourite'))}">${m.favorite ? '♥' : '♡'}</button>${archived ? `<button class="btn icon-only subtle" data-action="restore" data-id="${esc(m.id)}" aria-label="${esc(t('restore'))}" title="${esc(t('restore'))}">↶</button><button class="btn icon-only danger" data-action="delete" data-id="${esc(m.id)}" aria-label="${esc(t('delete'))}" title="${esc(t('delete'))}">×</button>` : `<button class="btn icon-only subtle" data-action="edit" data-id="${esc(m.id)}" aria-label="${esc(t('edit'))}" title="${esc(t('edit'))}">✎</button>`}<button class="btn icon-only subtle" data-action="detail" data-id="${esc(m.id)}" aria-label="${esc(t('open'))}" title="${esc(t('open'))}">↗</button></div></article>`;
}

function moodOptions() {
  return ['joyful','peaceful','grateful','nostalgic','hopeful','other'].map((v) => `<option value="${v}" ${filters.mood === v ? 'selected' : ''}>${esc(moodLabel(v))}</option>`).join('');
}
function moodLabel(value) { return t(`mood${value[0].toUpperCase()}${value.slice(1)}`) || value; }

function timelineHTML() {
  const list = archive.memories.filter((m) => !m.archived && (!timelineCollection || m.collectionId === timelineCollection) && (timelineYear === 'all' || (m.date || '').startsWith(timelineYear))).sort((a,b) => (b.date || '').localeCompare(a.date || ''));
  const years = [...new Set(archive.memories.filter((m) => !m.archived).map((m) => (m.date || '').slice(0,4)).filter(Boolean))].sort((a,b) => b.localeCompare(a));
  const grouped = list.reduce((acc, m) => { const year = (m.date || '').slice(0,4) || '—'; (acc[year] ||= []).push(m); return acc; }, {});
  return `<div class="eyebrow">${esc(t('timelineTitle'))}</div><div class="section-head" style="margin-top:8px"><div><h1>${esc(t('timelineTitle'))}</h1><p class="lead">${esc(t('timelineCopy'))}</p></div></div><div class="toolbar"><select class="select" id="timeline-year" aria-label="${esc(t('year'))}"><option value="all">${esc(t('allYears'))}</option>${years.map((y) => `<option value="${y}" ${timelineYear === y ? 'selected' : ''}>${y}</option>`).join('')}</select><select class="select" id="timeline-collection" aria-label="${esc(t('collection'))}"><option value="">${esc(t('allCollections'))}</option>${archive.collections.map((c) => `<option value="${esc(c.id)}" ${timelineCollection === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>${list.length ? Object.entries(grouped).map(([year, items]) => `<div class="timeline-year">${esc(year)}</div>${items.map((m) => `<div class="timeline-item"><span class="timeline-date">${esc(fmtDate(m.date))}</span><button class="timeline-link" data-action="detail" data-id="${esc(m.id)}"><span><strong>${esc(m.title)}</strong><span class="pill" style="margin-left:9px">${esc(collectionName(m.collectionId))}</span></span><span>↗</span></button></div>`).join('')}`).join('') : emptyHTML(t('emptyTitle'), t('emptyCopy'))}`;
}

function collectionsHTML() {
  return `<div class="eyebrow">${esc(t('collections'))}</div><div class="section-head" style="margin-top:8px"><div><h1>${esc(t('collections'))}</h1><p class="lead">${esc(t('stepTwo'))}</p></div><button class="btn primary" data-action="collection-add">＋ ${esc(t('createCollection'))}</button></div><div class="collection-grid">${archive.collections.map((c) => {
    const count = archive.memories.filter((m) => !m.archived && m.collectionId === c.id).length;
    return `<section class="collection-card"><div class="collection-card-top"><div><div class="collection-emblem">${esc(c.icon || '✧')}</div><h3>${esc(c.name)}</h3><div class="muted small">${count} ${esc(t('memoriesIn'))}</div></div>${c.system ? '<span class="pill">' + esc(t('custom') === 'Custom' ? 'Starter' : 'Default') + '</span>' : `<button class="btn icon-only subtle" data-action="collection-menu" data-id="${esc(c.id)}" aria-label="${esc(t('edit'))}">⋯</button>`}</div><div class="separator"></div><div class="inline-actions"><button class="btn" data-action="open-collection" data-id="${esc(c.id)}">${esc(t('open'))} →</button>${!c.system ? `<button class="btn" data-action="collection-edit" data-id="${esc(c.id)}">${esc(t('edit'))}</button><button class="btn danger" data-action="collection-delete" data-id="${esc(c.id)}">${esc(t('delete'))}</button>` : ''}</div></section>`;
  }).join('')}</div>`;
}

function settingsHTML() {
  const row = (label, hint, control) => `<div class="setting-row"><div><strong>${esc(label)}</strong><small>${esc(hint || '')}</small></div>${control}</div>`;
  const select = (key, options, value) => `<select class="select" data-setting="${key}">${options.map(([v, label]) => `<option value="${v}" ${value === v ? 'selected' : ''}>${esc(label)}</option>`).join('')}</select>`;
  const visualStyles = [['folio','01','Folio','Open editorial pages','F'],['gallery','02','Gallery','Photo-led chapters','G'],['studio','03','Studio','Bold, precise workspace','S'],['journal','04','Journal','Ruled paper and notes','J']];
  return `<div class="eyebrow">${esc(t('settings'))}</div><div class="section-head" style="margin-top:8px"><div><h1>${esc(t('settingsTitle'))}</h1><p class="lead">${esc(t('settingsCopy'))}</p></div></div><div class="settings-grid">
    <section class="settings-card"><h3>${esc(t('profile'))}</h3><div class="account-status-card"><span class="account-status-mark">${authAccount ? '✓' : 'W'}</span><div><strong>${esc(authAccount?.email || t('localMode'))}</strong><small>${esc(authAccount ? t('accountConnected') : t('accountLocal'))}</small></div><button class="btn" data-action="account">${esc(authAccount ? t('account') : t('signIn'))}</button></div>${row(t('displayName'), isHindi() ? 'Welcome screen par yahi naam dikhega.' : 'Shown in your archive welcome.', `<input class="field" data-setting="name" value="${esc(settings.name)}" maxlength="70" aria-label="${esc(t('displayName'))}">`)}${row('Greeting on your photo', 'Change the greeting shown over your profile photo.', `<input class="field" data-setting="greetingText" value="${esc(settings.greetingText)}" maxlength="48" placeholder="${esc(t('greeting'))}" aria-label="Greeting on your photo">`)}${row('Profile photo', 'Saved on this device. Choose how the photo fits its frame.', `<div class="profile-photo-controls">${avatarHTML('avatar-preview')}<label class="btn" for="profile-photo-input">Choose photo</label><input id="profile-photo-input" class="profile-photo-input" type="file" accept="image/*" aria-label="Choose profile photo">${settings.avatarData ? `<button class="btn subtle" type="button" data-action="remove-profile-photo">Remove</button>` : ''}</div>`)}${row('Photo fit', 'Fill crops the edges. Show full keeps the whole photo visible.', select('avatarFit', [['cover','Fill frame'],['contain','Show full photo']], settings.avatarFit))}${row(t('language'), 'Choose the interface and date language.', select('lang', languageOptions, settings.lang))}</section>
    <section class="settings-card appearance-settings"><h3>${esc(t('appearance'))}</h3>${row('Interface design', 'Choose a complete page composition, type system, and card treatment.', `<div class="visual-style-picker">${visualStyles.map(([id, number, title, hint, letter]) => `<button class="visual-style-option ${settings.visualStyle === id ? 'selected' : ''}" type="button" data-action="style-select" data-style="${id}" aria-pressed="${settings.visualStyle === id}"><span class="visual-style-preview preview-${id}"><i>${letter}</i><b></b><em></em></span><span class="visual-style-label"><strong>${number} · ${title}</strong><small>${hint}</small></span></button>`).join('')}</div>`)}${row('Colour palette', 'Sixteen coordinated palettes. This changes the colour mood only.', select('theme', [['aurora','01 · Warm Folio'],['obsidian','02 · Obsidian'],['ocean','03 · Deep Ocean'],['amethyst','04 · Amethyst'],['emerald','05 · Emerald'],['rose','06 · Rose Quartz'],['ember','07 · Solar Ember'],['midnight','08 · Midnight Blue'],['cyber','09 · Cyber Violet'],['glacier','10 · Glacier'],['forest','11 · Forest'],['nebula','12 · Nebula'],['sand','13 · Desert Gold'],['light','14 · Ivory Light'],['cobalt','15 · Cobalt'],['copper','16 · Copper Night']], settings.theme))}${row('Accent colour', '', select('accent', [['cyan','Aurora cyan'],['gold',t('gold')],['rose',t('rose')],['coral','Terracotta'],['violet','Violet'],['mint','Mint'],['amber','Amber']], settings.accent))}${row(t('fontSize'), '', select('font', [['small',t('compact')],['regular',t('regular')],['large',t('large')]], settings.font))}${row(t('layout'), '', select('layout', [['cards',t('cards')],['list',t('list')]], settings.layout))}</section>
    <section class="settings-card"><h3>${esc(t('settings'))}</h3>${row(t('dateFormat'), '', select('dateFormat', [['long',settings.lang === 'hi' ? '15 December 2025' : 'December 15, 2025'],['short',settings.lang === 'hi' ? '15 Dec 2025' : '15 Dec 2025']], settings.dateFormat))}${row(t('startPage'), '', select('startPage', [['overview',t('overview')],['memories',t('memories')],['timeline',t('timeline')],['collections',t('collections')]], settings.startPage))}${row(t('autosave'), settings.lang === 'hi' ? 'Likhe hue draft ko isi browser mein rakhein.' : 'Keep unfinished writing in this browser.', `<select class="select" data-setting="autosave"><option value="true" ${settings.autosave ? 'selected' : ''}>${esc(t('on'))}</option><option value="false" ${!settings.autosave ? 'selected' : ''}>${esc(t('off'))}</option></select>`)}</section>
    <section class="settings-card"><h3>${esc(t('data'))}</h3><div class="privacy-note">⌑ <span>${esc(t('localNotice'))}</span></div><div class="separator"></div><div class="inline-actions"><button class="btn primary" data-action="export">↓ ${esc(t('export'))}</button><button class="btn" data-action="import">↑ ${esc(t('import'))}</button></div><input class="hidden-input" id="import-file" type="file" accept="application/json,.json"><p class="muted small" style="margin:12px 0 0">${esc(t('stepThree'))}</p></section>
    <section class="settings-card danger-zone" style="grid-column:1/-1"><h3>${esc(t('clearArchive'))}</h3><p>${esc(t('clearHint'))}</p><button class="btn danger" data-action="clear-all">${esc(t('clearArchive'))}</button></section>
  </div>`;
}

function accountHTML() {
  const setupNote = accountConfig?.configured ? '' : `<div class="privacy-note account-note">ⓘ <span>${esc(t('accountMissing'))}<br>${esc(t('accountSetup'))}</span></div>`;
  const signedIn = authAccount ? `<div class="account-identity">${avatarHTML('account-avatar')}<div><strong>${esc(authAccount.displayName || settings.name)}</strong><small>${esc(authAccount.email || '')}</small></div></div><p class="muted small">${esc(t('accountConnected'))}</p><div class="modal-actions"><button class="btn" data-action="modal-close">${esc(t('close'))}</button><button class="btn danger" data-action="account-signout">${esc(t('signOut'))}</button></div>` : `${setupNote}${accountConfig?.configured ? `<div class="auth-providers"><button class="btn provider-button" type="button" data-action="account-google" ${window.worldDesktop ? 'disabled' : ''}><span class="provider-mark">G</span>${esc(t('google'))}</button><button class="btn provider-button" type="button" data-action="account-github" ${window.worldDesktop ? 'disabled' : ''}><span class="provider-mark">⌘</span>${esc(t('github'))}</button>${window.worldDesktop ? `<p class="form-help">${esc(t('oauthBrowser'))}</p>` : ''}</div><div class="auth-divider"><span>or use email</span></div><form id="auth-form"><p class="form-error" id="auth-error" role="alert"></p>${authMode === 'signup' ? `<div class="form-group"><label for="auth-name">${esc(t('fullName'))}</label><input class="field" id="auth-name" name="name" maxlength="70" autocomplete="name" required></div>` : ''}<div class="form-group"><label for="auth-email">${esc(t('email'))}</label><input class="field" type="email" id="auth-email" name="email" autocomplete="email" required></div><div class="form-group" style="margin-top:12px"><label for="auth-password">${esc(t('password'))}</label><input class="field" type="password" id="auth-password" name="password" minlength="8" autocomplete="${authMode === 'signup' ? 'new-password' : 'current-password'}" required></div><div class="modal-actions"><button class="btn" type="button" data-action="auth-mode">${esc(t(authMode === 'signup' ? 'signInInstead' : 'createInstead'))}</button><button class="btn primary" type="submit">${esc(t(authMode === 'signup' ? 'signUp' : 'signIn'))}</button></div></form>` : `<p class="muted small">${esc(t('accountSetup'))}</p>`}`;
  return `<div class="modal narrow account-modal"><div class="modal-head"><div><div class="eyebrow">WORLD · PRIVATE ARCHIVE</div><h2>${esc(t('accountTitle'))}</h2></div><button class="btn icon-only subtle" data-action="modal-close" aria-label="${esc(t('close'))}">×</button></div><div class="modal-body"><p class="muted small">${esc(authAccount ? t('accountConnected') : t('accountLocal'))}</p>${signedIn}</div></div>`;
}

function detailHTML(memory) {
  return `<div class="modal narrow"><div class="modal-head"><div><div class="eyebrow">${esc(t('details'))}</div><h2>${esc(memory.title)}</h2></div><button class="btn icon-only subtle" data-action="modal-close" aria-label="${esc(t('close'))}">×</button></div><div class="modal-body"><div class="detail-head"><div><div class="muted small">${esc(fmtDate(memory.date))}</div><div class="meta-row" style="margin-top:10px"><span class="pill">${esc(collectionName(memory.collectionId))}</span>${memory.mood ? `<span class="pill">${esc(moodLabel(memory.mood))}</span>` : ''}${memory.place ? `<span class="pill">⌖ ${esc(memory.place)}</span>` : ''}</div></div><div class="detail-actions"><button class="btn" data-action="favorite" data-id="${esc(memory.id)}">${memory.favorite ? '♥' : '♡'} ${esc(t('favourite'))}</button><button class="btn" data-action="edit" data-id="${esc(memory.id)}">✎ ${esc(t('edit'))}</button>${memory.archived ? `<button class="btn" data-action="restore" data-id="${esc(memory.id)}">↶ ${esc(t('restore'))}</button>` : `<button class="btn" data-action="archive" data-id="${esc(memory.id)}">${esc(t('archiveAction'))}</button>`}</div></div>
    <p class="detail-story">${esc(memory.story || t('noStory'))}</p>${memory.why ? `<section class="detail-section"><h3>${esc(t('why'))}</h3><p>${esc(memory.why)}</p></section>` : ''}${memory.people ? `<section class="detail-section"><h3>${esc(t('people'))}</h3><div class="meta-row">${memory.people.split(',').map((x) => `<span class="pill">${esc(x.trim())}</span>`).join('')}</div></section>` : ''}${memory.tags?.length ? `<section class="detail-section"><h3>${esc(t('tags'))}</h3><div class="meta-row">${memory.tags.map((x) => `<span class="pill"># ${esc(x)}</span>`).join('')}</div></section>` : ''}${memory.photos?.length ? `<section class="detail-section"><h3>${esc(t('photos'))}</h3><div class="photo-grid">${memory.photos.map((p) => `<figure class="photo-item"><img src="${p.data}" alt="${esc(p.caption || memory.title)}"><figcaption>${esc(p.caption || p.name || '')}</figcaption></figure>`).join('')}</div></section>` : ''}
    <div class="modal-actions"><button class="btn danger" data-action="delete" data-id="${esc(memory.id)}">${esc(t('delete'))}</button><button class="btn" data-action="modal-close">${esc(t('close'))}</button></div></div></div>`;
}

function composerHTML(memory = null, draft = null) {
  const source = draft || memory || {};
  composerPhotos = structuredClone(source.photos || []);
  const collections = archive.collections;
  const selectedCollection = source.collectionId || collections.find((c) => c.id === 'other')?.id || collections[0]?.id;
  const moods = ['','joyful','peaceful','grateful','nostalgic','hopeful','other'];
  return `<div class="modal"><div class="modal-head"><div><div class="eyebrow">${esc(memory ? t('edit') : t('addNew'))}</div><h2>${esc(memory ? t('edit') : t('addNew'))}</h2></div><button class="btn icon-only subtle" data-action="modal-close" aria-label="${esc(t('close'))}">×</button></div><div class="modal-body"><form id="memory-form" data-id="${esc(memory?.id || '')}"><p class="form-error" id="form-error" role="alert"></p><div class="form-grid">
    <div class="form-group full"><label for="memory-title">${esc(t('title'))} <span class="required">*</span></label><input class="field" id="memory-title" name="title" maxlength="140" required value="${esc(source.title || '')}" placeholder="${esc(settings.lang === 'hi' ? 'Jaise: Woh yaadgaar shaam' : 'A title for this moment')}"></div>
    <div class="form-group"><label for="memory-date">${esc(t('date'))}</label><input class="field" type="date" id="memory-date" name="date" value="${esc(source.date || today())}" required></div>
    <div class="form-group"><label for="memory-collection">${esc(t('category'))}</label><select class="select" id="memory-collection" name="collectionId">${collections.map((c) => `<option value="${esc(c.id)}" ${selectedCollection === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
    <div class="form-group full"><label for="memory-story">${esc(t('story'))}</label><textarea class="textarea" id="memory-story" name="story" placeholder="${esc(settings.lang === 'hi' ? 'Kya hua tha? Aapko kya mehsoos hua?' : 'What happened? What would you like to remember?')}">${esc(source.story || '')}</textarea></div>
    <div class="form-group"><label for="memory-people">${esc(t('people'))}</label><input class="field" id="memory-people" name="people" value="${esc(source.people || '')}" placeholder="${esc(settings.lang === 'hi' ? 'Naam, comma se alag' : 'Names, separated by commas')}"></div>
    <div class="form-group"><label for="memory-place">${esc(t('place'))}</label><input class="field" id="memory-place" name="place" value="${esc(source.place || '')}" placeholder="${esc(settings.lang === 'hi' ? 'Shehar ya jagah' : 'City or place')}"></div>
    <div class="form-group"><label for="memory-mood">${esc(t('mood'))}</label><select class="select" id="memory-mood" name="mood">${moods.map((m) => `<option value="${m}" ${(source.mood || '') === m ? 'selected' : ''}>${m ? esc(moodLabel(m)) : esc(t('optional'))}</option>`).join('')}</select></div>
    <div class="form-group"><label for="memory-tags">${esc(t('tags'))}</label><input class="field" id="memory-tags" name="tags" value="${esc((source.tags || []).join(', '))}" placeholder="${esc(settings.lang === 'hi' ? 'Safar, ghar, khushi' : 'Travel, home, joy')}"></div>
    <div class="form-group full"><label for="memory-why">${esc(t('why'))}</label><input class="field" id="memory-why" name="why" value="${esc(source.why || '')}" placeholder="${esc(settings.lang === 'hi' ? 'Baad mein yeh yaad kyun khaas lagegi?' : 'Why will this moment matter later?')}"></div>
    <div class="form-group"><label class="favorite-toggle"><input type="checkbox" name="favorite" ${source.favorite ? 'checked' : ''}> ♥ ${esc(t('favourite'))}</label></div>
    <div class="form-group"><label for="photo-input">${esc(t('photos'))}</label><label class="btn" for="photo-input">＋ ${esc(t('addPhotos'))}</label><input class="hidden-input" type="file" id="photo-input" accept="image/*" multiple><span class="form-help">${esc(settings.lang === 'hi' ? 'Tasveerein isi browser mein save hongi.' : 'Photos stay in this browser.')}</span></div>
    <div class="form-group full"><div id="photo-editor-list">${photoEditorHTML()}</div></div>
    </div><div class="modal-actions"><button type="button" class="btn" data-action="modal-close">${esc(t('cancel'))}</button><button type="submit" class="btn primary">${esc(t('save'))}</button></div></form></div></div>`;
}

function photoEditorHTML() {
  return composerPhotos.length ? composerPhotos.map((p, i) => `<div class="photo-editor"><img src="${p.data}" alt="${esc(p.caption || p.name || '')}"><input class="field" data-photo-caption="${i}" value="${esc(p.caption || '')}" placeholder="${esc(t('changePhoto'))}"><button type="button" class="btn danger icon-only" data-action="photo-remove" data-index="${i}" aria-label="${esc(t('remove'))}">×</button></div>`).join('') : `<span class="form-help">${esc(t('noPhotos'))}</span>`;
}

function showModal(html, narrow = false) {
  const host = document.getElementById('modal-host');
  if (!host) return;
  host.innerHTML = `<div class="modal-backdrop" data-action="backdrop"><div ${narrow ? 'class="modal narrow"' : ''} role="dialog" aria-modal="true">${html}</div></div>`;
  modal = true;
  document.body.style.overflow = 'hidden';
  const first = host.querySelector('form input:not([type=hidden]), form textarea, form select, input:not([type=hidden]), button, select, textarea');
  first?.focus({ preventScroll: true });
}
function closeModal() {
  modal = null;
  const host = document.getElementById('modal-host');
  if (host) host.innerHTML = '';
  document.body.style.overflow = '';
}
function showToast(message) {
  const host = document.getElementById('toast-host');
  if (!host) return;
  host.innerHTML = `<div class="toast" role="status">${esc(message)}</div>`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { if (host) host.innerHTML = ''; }, 2800);
}

function openComposer(memory = null, draft = null) {
  if (!memory && !draft) {
    try { draft = JSON.parse(localStorage.getItem(draftKey()) || 'null'); } catch { draft = null; }
    if (draft) {
      showModal(confirmHTML(t('recoverDraft'), t('recoverDraft'), 'draft', '', { options: [{ action:'recover-draft', label:t('recover'), primary:true }, { action:'discard-draft', label:t('discard') }] }), true);
      return;
    }
  }
  showModal(composerHTML(memory, draft));
  if (draft) showToast(t('draftRestored'));
}
function saveDraftFromForm() {
  const form = document.getElementById('memory-form');
  if (!form || !settings.autosave) return;
  const data = Object.fromEntries(new FormData(form).entries());
  data.favorite = form.elements.favorite.checked;
  data.tags = String(data.tags || '').split(',').map((x) => x.trim()).filter(Boolean);
  data.photos = composerPhotos;
  data.date = data.date || today();
  localStorage.setItem(draftKey(), JSON.stringify(data));
}

function confirmHTML(title, copy, action, idValue, { needsText = false, options = null } = {}) {
  const optionButtons = options ? options.map((o) => `<button class="btn ${o.primary ? 'primary' : ''}" data-action="${o.action}">${esc(o.label)}</button>`).join('') : `<button class="btn danger" data-action="confirm-do" data-confirm="${action}" data-id="${esc(idValue || '')}">${esc(t('confirm'))}</button>`;
  return `<div class="modal narrow"><div class="modal-head"><div><div class="eyebrow">${esc(t('confirm'))}</div><h2>${esc(title)}</h2></div><button class="btn icon-only subtle" data-action="modal-close" aria-label="${esc(t('close'))}">×</button></div><div class="modal-body"><p class="muted" style="line-height:1.7">${esc(copy)}</p>${needsText ? `<div class="form-group"><label for="confirm-word">${esc(t('clearPrompt'))}</label><input class="field" id="confirm-word" autocomplete="off"></div>` : ''}<div class="modal-actions"><button class="btn" data-action="modal-close">${esc(t('cancel'))}</button>${optionButtons}</div></div></div>`;
}
function askConfirm(title, copy, action, idValue, options = {}) { showModal(confirmHTML(title, copy, action, idValue, options), true); }

function openCollectionModal(collection = null) {
  const heading = collection ? t('renameCollection') : t('createCollection');
  showModal(`<div class="modal narrow"><div class="modal-head"><div><div class="eyebrow">${esc(t('collections'))}</div><h2>${esc(heading)}</h2></div><button class="btn icon-only subtle" data-action="modal-close">×</button></div><div class="modal-body"><form id="collection-form" data-id="${esc(collection?.id || '')}"><div class="form-group"><label for="collection-name">${esc(t('collectionName'))}</label><input class="field" id="collection-name" name="name" maxlength="45" required value="${esc(collection?.name || '')}" placeholder="${esc(t('collectionName'))}"><span class="form-help">${esc(t('collectionHint'))}</span></div><div class="modal-actions"><button type="button" class="btn" data-action="modal-close">${esc(t('cancel'))}</button><button type="submit" class="btn primary">${esc(t('save'))}</button></div></form></div></div>`);
}

function navigate(next) {
  indexOpen = false;
  if (next === 'more') {
    showModal(`<div class="modal narrow"><div class="modal-head"><h2>${esc(t('more'))}</h2><button class="btn icon-only subtle" data-action="modal-close">×</button></div><div class="modal-body"><div class="nav-list">${[['favourites','♡'],['archive','▱'],['settings','⚙']].map(([key, icon]) => `<button class="nav-button" data-nav="${key}"><span class="nav-icon">${icon}</span>${esc(t(key))}</button>`).join('')}</div></div></div>`);
    return;
  }
  view = next;
  if (!['memories','favourites'].includes(view)) filters = { query:'', collection:'', mood:'', sort:'newest', month:false };
  closeModal();
  renderShell();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function findMemory(memoryId) { return archive.memories.find((m) => m.id === memoryId); }
async function toggleFavorite(memoryId) {
  const memory = findMemory(memoryId);
  if (!memory) return;
  memory.favorite = !memory.favorite;
  await persist();
  renderContent();
  if (modal) openDetail(memory);
}
function openDetail(memory) { showModal(detailHTML(memory)); }
async function doAction(action, memoryId) {
  const memory = findMemory(memoryId);
  if (!memory) return;
  if (action === 'favorite') return toggleFavorite(memoryId);
  if (action === 'detail') return openDetail(memory);
  if (action === 'edit') { closeModal(); return openComposer(memory); }
  if (action === 'archive') { memory.archived = true; await persist(); renderContent(); closeModal(); showToast(t('archivedToast')); return; }
  if (action === 'restore') { memory.archived = false; await persist(); renderContent(); closeModal(); showToast(t('restoredToast')); return; }
  if (action === 'delete') { askConfirm(t('delete'), t('confirmDelete'), 'delete-memory', memoryId); return; }
}

async function readImage(file) {
  if (!file.type.startsWith('image/')) throw new Error('not image');
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('bad image'));
      img.onload = () => {
        const scale = Math.min(1, 1800 / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve({ id: id(), data: canvas.toDataURL('image/jpeg', .84), name: file.name, caption: '' });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function exportBackup() {
  const payload = { format: 'world-memory-backup', version: 1, exportedAt: new Date().toISOString(), settings, archive };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `world-backup-${today()}.json`; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(t('backupReady'));
}
function validBackup(data) {
  return data && ['world-memory-backup','smriti-local-backup'].includes(data.format) && data.version === 1 && data.archive && Array.isArray(data.archive.memories) && Array.isArray(data.archive.collections) && data.archive.memories.every((m) => m && typeof m.id === 'string' && typeof m.title === 'string' && Array.isArray(m.photos || []));
}
async function processImport(mode) {
  if (!importCandidate) return;
  const incoming = importCandidate.archive;
  if (mode === 'replace') archive = { memories: incoming.memories, collections: incoming.collections };
  else {
    const existingIds = new Set(archive.memories.map((m) => m.id));
    archive.memories.push(...incoming.memories.filter((m) => !existingIds.has(m.id)));
    const current = new Set(archive.collections.map((c) => c.id));
    archive.collections.push(...incoming.collections.filter((c) => !current.has(c.id)));
  }
  if (importCandidate.settings) settings = { ...settings, ...importCandidate.settings };
  importCandidate = null;
  await persist(); saveSettings(); closeModal(); renderContent(); showToast(t('importDone'));
}

async function handleClick(event) {
  const nav = event.target.closest('[data-nav]');
  if (nav) { navigate(nav.dataset.nav); return; }
  const stat = event.target.closest('[data-stat]');
  if (stat) {
    if (stat.dataset.stat === 'collections') return navigate('collections');
    if (stat.dataset.stat === 'favourites') return navigate('favourites');
    navigate('memories');
    if (stat.dataset.stat === 'month') { filters.month = true; renderContent(); }
    return;
  }
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  if (action === 'toggle-index') { indexOpen = !indexOpen; renderShell(); return; }
  if (action === 'close-index') { indexOpen = false; renderShell(); return; }
  if (action === 'style-select') { settings.visualStyle = button.dataset.style; saveSettings(); showToast('Interface design updated.'); return; }
  if (action === 'backdrop' && event.target === button) { closeModal(); return; }
  if (action === 'account') { authMode = 'signin'; showModal(accountHTML(), true); return; }
  if (action === 'remove-profile-photo') { settings.avatarData = ''; saveSettings(); showToast(isHindi() ? 'Profile photo hata di.' : 'Profile photo removed.'); return; }
  if (action === 'auth-mode') { authMode = authMode === 'signin' ? 'signup' : 'signin'; showModal(accountHTML(), true); return; }
  if (action === 'account-google' || action === 'account-github') {
    try {
      if (!accountConfig?.configured) throw new Error(t('accountMissing'));
      if (action === 'account-google' && window.worldDesktop) throw new Error(t('googleDesktop'));
      if (action === 'account-google') await signInWithGoogle(); else await signInWithGitHub();
    } catch (error) { showToast(error?.message || t('accountError')); }
    return;
  }
  if (action === 'account-signout') {
    try { await signOutAccount(); } catch (error) { showToast(error?.message || t('accountError')); }
    return;
  }
  if (action === 'add') {
    openComposer(); return;
  }
  if (['detail','edit','favorite','archive','restore','delete'].includes(action)) return doAction(action, button.dataset.id);
  if (action === 'modal-close') { closeModal(); return; }
  if (action === 'clear-filters') { filters = { query:'', collection:'', mood:'', sort:'newest', month:false }; renderContent(); return; }
  if (action === 'collection-add') { openCollectionModal(); return; }
  if (action === 'collection-edit') { openCollectionModal(archive.collections.find((c) => c.id === button.dataset.id)); return; }
  if (action === 'collection-menu') { const c = archive.collections.find((x) => x.id === button.dataset.id); if (c) openCollectionModal(c); return; }
  if (action === 'collection-delete') { const c = archive.collections.find((x) => x.id === button.dataset.id); if (c) askConfirm(t('deleteCollection'), t('deleteCollectionCopy'), 'delete-collection', c.id); return; }
  if (action === 'open-collection') { navigate('memories'); filters.collection = button.dataset.id; renderContent(); return; }
  if (action === 'archive') return doAction('archive', button.dataset.id);
  if (action === 'photo-remove') { composerPhotos.splice(Number(button.dataset.index), 1); document.getElementById('photo-editor-list').innerHTML = photoEditorHTML(); saveDraftFromForm(); return; }
  if (action === 'export') { exportBackup(); return; }
  if (action === 'import') { document.getElementById('import-file')?.click(); return; }
  if (action === 'clear-all') { askConfirm(t('clearArchive'), t('confirmClear'), 'clear-all', '', { needsText: true }); return; }
  if (action === 'confirm-do') {
    const type = button.dataset.confirm;
    const itemId = button.dataset.id;
    if (type === 'delete-memory') {
      archive.memories = archive.memories.filter((m) => m.id !== itemId);
      await persist(); closeModal(); renderContent(); showToast(t('deletedToast'));
    } else if (type === 'delete-collection') {
      archive.memories.forEach((m) => { if (m.collectionId === itemId) m.collectionId = 'other'; });
      archive.collections = archive.collections.filter((c) => c.id !== itemId);
      await persist(); closeModal(); renderContent(); showToast(t('collectionDeleted'));
    } else if (type === 'clear-all') {
      const confirmWord = document.getElementById('confirm-word')?.value.trim();
      if (confirmWord !== 'DELETE') { document.getElementById('confirm-word')?.focus(); showToast('Type DELETE to continue.'); return; }
      archive = { memories: [], collections: structuredClone(starterCollections) };
      localStorage.removeItem(draftKey());
      await persist(); closeModal(); renderContent(); showToast(t('deletedAll'));
    }
    return;
  }
  if (action === 'import-replace') { await processImport('replace'); return; }
  if (action === 'import-merge') { await processImport('merge'); return; }
  if (action === 'recover-draft') { const draft = JSON.parse(localStorage.getItem(draftKey()) || 'null'); closeModal(); if (draft) openComposer(null, draft); return; }
  if (action === 'discard-draft') { localStorage.removeItem(draftKey()); closeModal(); openComposer(); return; }
}

let draftTimer;
function attachEvents() {
  root.addEventListener('click', handleClick);
  root.addEventListener('change', async (event) => {
    const target = event.target;
    if (target.id === 'profile-photo-input') {
      const file = target.files?.[0];
      if (!file) return;
      try {
        if (file.size > 8 * 1024 * 1024) throw new Error('file too large');
        settings.avatarData = (await readImage(file)).data;
        saveSettings();
        showToast(isHindi() ? 'Profile photo save ho gayi.' : 'Profile photo saved.');
      } catch { showToast(isHindi() ? 'Image select nahi ho paayi. 8 MB se chhoti photo try karein.' : 'Could not use that image. Try one under 8 MB.'); }
      target.value = '';
    } else if (target.id === 'collection-filter') { filters.collection = target.value; renderContent(); }
    else if (target.id === 'mood-filter') { filters.mood = target.value; renderContent(); }
    else if (target.id === 'sort-filter') { filters.sort = target.value; renderContent(); }
    else if (target.id === 'timeline-year') { timelineYear = target.value; renderContent(); }
    else if (target.id === 'timeline-collection') { timelineCollection = target.value; renderContent(); }
    else if (target.matches('[data-setting]')) {
      const key = target.dataset.setting;
      settings[key] = key === 'autosave' ? target.value === 'true' : target.value;
      if (key === 'lang') settings.languageChosen = true;
      if (key === 'name' && !settings.name.trim()) { settings.name = 'Kuldeep Ambedkar'; showToast(t('nameMissing')); }
      saveSettings(); showToast(t('settingsSaved'));
    } else if (target.id === 'photo-input') {
      const files = [...(target.files || [])];
      try {
        const added = await Promise.all(files.map(readImage));
        composerPhotos.push(...added);
        document.getElementById('photo-editor-list').innerHTML = photoEditorHTML();
        saveDraftFromForm();
      } catch { showToast(t('fileTooLarge')); }
      target.value = '';
    } else if (target.id === 'import-file') {
      const file = target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (!validBackup(parsed)) throw new Error('invalid');
        importCandidate = parsed;
        showModal(confirmHTML(t('import'), `${t('backupChoose')} ${t('importConflict')}`, 'import', '', { options: [{ action:'import-replace', label:t('replace'), primary:true }, { action:'import-merge', label:t('merge') }] }), true);
      } catch { showToast(t('backupInvalid')); }
      target.value = '';
    } else if (target.dataset.photoCaption !== undefined) {
      const photo = composerPhotos[Number(target.dataset.photoCaption)];
      if (photo) photo.caption = target.value;
      saveDraftFromForm();
    }
  });
  root.addEventListener('input', (event) => {
    const target = event.target;
    if (target.id === 'search-input') { filters.query = target.value; const start = target.selectionStart; renderContent(); const search = document.getElementById('search-input'); if (search) { search.focus(); search.setSelectionRange(start, start); } return; }
    if (target.closest('#memory-form')) {
      clearTimeout(draftTimer);
      draftTimer = setTimeout(() => saveDraftFromForm(), 350);
    }
  });
  root.addEventListener('submit', async (event) => {
    const form = event.target;
    if (form.id === 'auth-form') {
      event.preventDefault();
      const data = new FormData(form);
      try {
        if (!accountConfig?.configured) throw new Error(t('accountMissing'));
        if (authMode === 'signup') await createEmailAccount(String(data.get('email') || '').trim(), String(data.get('password') || ''), String(data.get('name') || '').trim());
        else await signInWithEmail(String(data.get('email') || '').trim(), String(data.get('password') || ''));
      } catch (error) {
        const message = error?.message || t('accountError');
        const output = document.getElementById('auth-error');
        if (output) { output.textContent = message; output.classList.add('show'); }
      }
    } else if (form.id === 'memory-form') {
      event.preventDefault();
      const formData = new FormData(form);
      const title = String(formData.get('title') || '').trim();
      const error = document.getElementById('form-error');
      if (!title) { error.textContent = t('titleRequired'); error.classList.add('show'); document.getElementById('memory-title')?.focus(); return; }
      const memoryId = form.dataset.id;
      const previous = memoryId ? findMemory(memoryId) : null;
      const memory = { id: memoryId || id(), title, date: String(formData.get('date') || today()), story: String(formData.get('story') || '').trim(), collectionId: String(formData.get('collectionId') || 'other'), people: String(formData.get('people') || '').trim(), place: String(formData.get('place') || '').trim(), mood: String(formData.get('mood') || ''), tags: String(formData.get('tags') || '').split(',').map((x) => x.trim()).filter(Boolean), why: String(formData.get('why') || '').trim(), favorite: form.elements.favorite.checked, photos: composerPhotos, archived: previous?.archived || false, createdAt: previous?.createdAt || new Date().toISOString(), updatedAt: new Date().toISOString() };
      if (previous) archive.memories = archive.memories.map((m) => m.id === memory.id ? memory : m); else archive.memories.unshift(memory);
      await persist(); localStorage.removeItem(draftKey()); closeModal(); renderContent(); showToast(previous ? t('updatedToast') : t('savedToast'));
    } else if (form.id === 'collection-form') {
      event.preventDefault();
      const name = String(new FormData(form).get('name') || '').trim();
      if (!name) return;
      const collectionId = form.dataset.id;
      if (archive.collections.some((c) => c.id !== collectionId && c.name.toLocaleLowerCase() === name.toLocaleLowerCase())) { showToast(settings.lang === 'hi' ? 'Is naam ka sangrah pehle se hai.' : 'A collection with this name already exists.'); return; }
      if (collectionId) { const c = archive.collections.find((x) => x.id === collectionId); if (c) c.name = name; }
      else archive.collections.push({ id: id(), name, icon: '✧', system: false });
      await persist(); closeModal(); renderContent(); showToast(collectionId ? t('collectionUpdated') : t('collectionCreated'));
    }
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && modal) closeModal(); });
}

async function init() {
  try {
    db = await openDb();
    accountConfig = await initializeAccount();
    authAccount = accountConfig.user || null;
    activeStoreKey = `archive:${authAccount?.uid || 'guest'}`;
    if (authAccount) settings.name = authAccount.displayName || authAccount.email?.split('@')[0] || defaultSettings.name;
    let saved = await dbRead(activeStoreKey);
    if (!saved && !authAccount) saved = await dbRead(STORE_KEY); // One-time migration from the earlier Smriti build.
    if (saved && Array.isArray(saved.memories) && Array.isArray(saved.collections)) archive = saved;
    await dbWrite(archive, activeStoreKey);
  } catch (error) {
    console.error(error);
    root.innerHTML = `<div style="max-width:650px;margin:12vh auto;padding:28px;font:16px system-ui;color:#eee;background:#211a27;border:1px solid #806b4a;border-radius:14px"><h1 style="font:32px Georgia">World storage could not start</h1><p>Open this folder through the local server command in README.md. IndexedDB is required to save your archive.</p><p>${esc(error.message || error)}</p></div>`;
    return;
  }
  attachEvents();
  renderShell();
  accountReady = true;
    if (accountConfig.watch) accountConfig.watch((user) => { handleAccountChanged(user).catch((error) => console.error('Account archive switch failed', error)); });
}
init();
