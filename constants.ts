
import { Clue, Suspect } from './types';
import { FingerprintIcon, LibraryCardIcon, CctvIcon, PostItIcon, KeyIcon, PowerIcon, DocumentTextIcon } from './components/Icons';


export const CLUES: Record<string, Clue> = {
  FINGERPRINTS: { 
    id: 'FINGERPRINTS', 
    text: "เบาะแส: รอยนิ้วมือปริศนา", 
    details: "พบลายนิ้วมือบางส่วนที่ไม่ชัดเจนบนชั้นวางหนังสือใกล้จุดที่หนังสือหายไป ไม่สามารถระบุตัวตนได้ทันที แต่ขัดแย้งกับคำให้การของบางคนที่อ้างว่าระมัดระวังอย่างดี",
    icon: FingerprintIcon,
  },
  LIBRARY_CARD: { 
    id: 'LIBRARY_CARD', 
    text: "เบาะแส: บัตรห้องสมุด", 
    details: "บันทึกการยืมแสดงให้เห็นว่านักศึกษาปริญญาโทได้ยืมหนังสือหลายเล่มที่เกี่ยวข้องกับวิทยานิพนธ์ของเขาไปเมื่อวาน และคืนทั้งหมดแล้ว เขาไม่ได้ยืมหนังสือเล่มที่หายไป",
    icon: LibraryCardIcon,
  },
  CCTV_EDITED: { 
    id: 'CCTV_EDITED', 
    text: "เบาะแส: ไฟฟ้าขัดข้องน่าสงสัย", 
    details: "บันทึกของยามระบุว่ามีไฟกระชากทำให้ไฟฟ้าและกล้องวงจรปิดดับไปประมาณ 10 นาที เป็นเรื่องแปลกที่เกิดขึ้นในช่วงเวลาที่หนังสือหายไปพอดี",
    icon: CctvIcon,
  },
  POST_IT_NOTE: { 
    id: 'POST_IT_NOTE', 
    text: "เบาะแส: โพสต์อิทปริศนา", 
    details: 'พบโพสต์อิทใต้โต๊ะทำงานของอาจารย์ มีข้อความเขียนว่า "คืนนี้แผนสำเร็จแน่" ลายมือดูคุ้นตา แต่ไม่สามารถยืนยันได้ว่าเป็นของใคร',
    icon: PostItIcon,
  },
  LOCKER_KEY: { 
    id: 'LOCKER_KEY', 
    text: "เบาะแส: กุญแจที่หายไป", 
    details: "กุญแจล็อกเกอร์ของเด็กฝึกงานถูกพบใกล้ๆ ที่เกิดเหตุ เขาอ้างว่าทำหายไปเมื่อวาน แต่ก็ไม่มีหลักฐานอื่นเชื่อมโยงเขาเข้ากับคดี",
    icon: KeyIcon,
  },
  POWER_OUTAGE_CONFIRMED: { 
    id: 'POWER_OUTAGE_CONFIRMED', 
    text: "เบาะแส: คำยืนยันเรื่องไฟดับ", 
    details: "บรรณารักษ์ยืนยันว่าเกิดเหตุไฟดับจริง ทำให้เธอต้องออกจากโต๊ะไปที่ห้องควบคุม นี่เป็นการสร้างโอกาสให้คนร้ายลงมือโดยไม่มีใครเห็น",
    icon: PowerIcon,
  },
  MOTIVE_NOTE: {
    id: 'MOTIVE_NOTE',
    text: "เบาะแส: บันทึกน่าสงสัย",
    details: "ในกองเอกสารของนักศึกษาปริญญาโท พบบันทึกที่เขียนว่า 'ต้องเอาต้นฉบับมาให้ได้' แสดงให้เห็นถึงแรงจูงใจที่ชัดเจนในการขโมยหนังสือ",
    icon: DocumentTextIcon,
  }
};

export const SUSPECTS: Record<string, Suspect> = {
  librarian: {
    id: 'librarian',
    name: 'คุณสมศรี',
    title: 'บรรณารักษ์รุ่นเก๋า',
    location: 'โต๊ะทำงานบรรณารักษ์',
    imageUrl: 'https://api.dicebear.com/8.x/personas/svg?seed=SomseeLibrarian',
    questions: {
      q1: {
        question: 'เมื่อคืนคุณอยู่ที่ไหน ตอนตีสอง?',
        answer: 'ฉันอยู่ที่นี่ กำลังตรวจนับหนังสือ แต่จู่ๆ ไฟก็ดับไปชั่วขณะ ฉันก็เลยรีบไปดูที่ห้องควบคุม พอไฟติดก็รีบกลับมา',
        isInitiallyUnlocked: true,
        revealsClueId: 'POWER_OUTAGE_CONFIRMED',
        unlocksQuestion: { suspectId: 'guard', questionKey: 'q3' }
      },
      q2: {
        question: 'คุณมีปัญหากับใครในห้องสมุดนี้ไหม?',
        answer: 'ก็... ไม่ได้มีปัญหากับใครเป็นพิเศษนะ ยกเว้นอาจารย์ประวัติศาสตร์นั่นแหละ เขาชอบแอบเอาหนังสือหายากไปดูแบบลับๆ ฉันเคยเตือนเขาหลายครั้งแล้ว',
        isInitiallyUnlocked: true,
      },
      q3: {
        question: 'ผมได้ยินจากยามว่าระบบไฟถูกใครบางคนปิดไป คุณเห็นอะไรไหม?',
        answer: 'จริงเหรอ! มิน่าล่ะมันถึงดับแปลกๆ ตอนฉันไปดูที่ห้องควบคุม ก็ไม่เห็นใครนะ แต่ห้องนั้นอยู่ใกล้โต๊ะทำงานของอาจารย์วิชัยพอดี...',
        isInitiallyUnlocked: false, // Locked initially
        revealsClueId: 'CCTV_EDITED',
      }
    },
  },
  student: {
    id: 'student',
    name: 'มานะ',
    title: 'นักศึกษาปริญญาโท',
    location: 'ห้องนักศึกษาปริญญาโท',
    imageUrl: 'https://api.dicebear.com/8.x/personas/svg?seed=ManaStudent',
    questions: {
        q1: {
          question: 'คุณมีแรงจูงใจที่จะขโมยหนังสือเล่มนั้นหรือไม่?',
          answer: 'แน่นอนว่าผมอยากได้มัน! มันเป็นแหล่งข้อมูลสำคัญสำหรับวิทยานิพนธ์ของผมเลยนะ... แต่ผมไม่โง่พอที่จะทำลายอนาคตตัวเองหรอก!',
          isInitiallyUnlocked: true,
          revealsClueId: 'MOTIVE_NOTE'
        },
        q2: {
          question: 'คุณรู้จักอาจารย์ประวัติศาสตร์ไหม?',
          answer: 'ก็...เขาคืออาจารย์ที่ปรึกษาของผมเองแหละครับ เขากดดันให้ผมต้องทำวิทยานิพนธ์ให้สมบูรณ์แบบที่สุดเสมอ แล้วก็เคยคุยกับผมเรื่องความสำคัญของต้นฉบับหนังสือเล่มนี้หลายครั้ง',
          isInitiallyUnlocked: true,
        },
        q3: {
          question: 'เราพบประวัติการยืมหนังสือของคุณ คุณช่วยอธิบายหน่อยได้ไหม?',
          answer: 'อ๋อ บัตรของผมน่ะเหรอครับ ใช่ครับ ผมยืมหนังสือไปเยอะมากเมื่อวาน แต่ผมคืนไปหมดแล้วก่อนห้องสมุดจะปิด ลองตรวจสอบดูสิครับ',
          isInitiallyUnlocked: false, // Locked initially
          revealsClueId: 'LIBRARY_CARD',
        }
    },
  },
  guard: {
    id: 'guard',
    name: 'ลุงชม',
    title: 'เจ้าหน้าที่รักษาความปลอดภัย',
    location: 'ห้องควบคุมความปลอดภัย',
    imageUrl: 'https://api.dicebear.com/8.x/personas/svg?seed=ChomGuard',
    questions: {
      q1: {
        question: 'คุณเห็นอะไรผิดปกติในกล้องวงจรปิดไหม?',
        answer: 'อืม... มันแปลกมาก กล้องไม่ได้เสีย แต่มันดับไปประมาณ 10 นาที เหมือนมีคนไปสับเบรกเกอร์เลย',
        isInitiallyUnlocked: true,
        unlocksQuestion: { suspectId: 'librarian', questionKey: 'q3' }
      },
      q2: {
        question: 'คุณได้ยินเสียงอะไรผิดปกติไหมในคืนนั้น?',
        answer: 'ผมได้ยินเสียงอะไรบางอย่างตกใกล้ๆ ชั้นหนังสือ แต่ก็ไม่ได้คิดอะไรมาก เพราะคิดว่าเป็นเด็กฝึกงานที่กำลังจัดหนังสืออยู่',
        isInitiallyUnlocked: true,
      },
      q3: {
        question: 'บรรณารักษ์บอกว่าเธอไปที่ห้องควบคุมตอนไฟดับ คุณเห็นเธอบ้างไหม?',
        answer: 'อ๋อ... ผมก็งงเหมือนกัน อยู่ดีๆ ไฟก็ดับไปเฉยๆ ผมตรวจสอบแล้วแต่ไม่พบสาเหตุที่ชัดเจน...มันดูแปลกๆ นะครับ',
        isInitiallyUnlocked: false, // Locked initially
      }
    },
  },
  professor: {
    id: 'professor',
    name: 'ดร. วิชัย',
    title: 'อาจารย์ประวัติศาสตร์',
    location: 'โต๊ะอาจารย์ประวัติศาสตร์',
    imageUrl: 'https://api.dicebear.com/8.x/personas/svg?seed=WichaiProfessor',
    questions: {
      q1: {
        question: 'คุณรู้รายละเอียดของหนังสือเล่มนี้มากผิดปกติ ทำไม?',
        answer: 'ผมศึกษาประวัติศาสตร์ของมันมาหลายปีแล้ว! หนังสือนี้มีค่ามากกว่าที่คุณคิด... และผมเป็นคนสุดท้ายที่ได้เห็นมัน',
        isInitiallyUnlocked: true,
      },
      q2: {
        question: 'คุณทิ้งรอยนิ้วมือไว้ที่ชั้นหนังสือใช่ไหม?',
        answer: 'เป็นไปไม่ได้! ผม... ผมต้องสวมถุงมือทุกครั้งที่จับหนังสือโบราณเพื่อรักษาสภาพของมัน',
        isInitiallyUnlocked: true,
        revealsClueId: 'FINGERPRINTS',
      },
      q3: {
        question: 'เราพบโพสต์อิทที่มีข้อความน่าสงสัยใกล้โต๊ะของคุณ คุณอธิบายเรื่องนี้ได้ไหม?',
        answer: 'โพสต์อิท? ผมไม่ได้เขียนอะไรแบบนั้น... คุณกำลังกล่าวหาผมอยู่เหรอ?',
        isInitiallyUnlocked: true,
        revealsClueId: 'POST_IT_NOTE',
      }
    },
  },
  intern: {
    id: 'intern',
    name: 'ปิติ',
    title: 'เด็กฝึกงานห้องสมุด',
    location: 'มุมหนังสือใหม่ (ใกล้ล็อกเกอร์)',
    imageUrl: 'https://api.dicebear.com/8.x/personas/svg?seed=PitiIntern',
    questions: {
      q1: {
        question: 'ทำไมกุญแจล็อกเกอร์ถึงไปอยู่ใกล้ชั้นหนังสือ?',
        answer: 'เอ๊ะ? กุญแจของฉันหายไปตั้งแต่เมื่อวานแล้ว… แต่ฉันก็ไม่ได้ไปใกล้ชั้นหนังสือเลยนะ ผมทำงานแค่ที่เคาน์เตอร์กับโซนหนังสือใหม่เท่านั้นครับ',
        isInitiallyUnlocked: true,
        revealsClueId: 'LOCKER_KEY',
      },
      q2: {
        question: 'คุณเห็นใครใกล้ๆ โต๊ะของนักศึกษาปริญญาโทไหม?',
        answer: 'อืม... ไม่เห็นนะครับ แต่ผมเห็นเขาวางบัตรห้องสมุดทิ้งไว้บนโต๊ะตอนที่เขารีบออกไป เลยหยิบไปคืนให้ที่เคาน์เตอร์',
        isInitiallyUnlocked: true,
        unlocksQuestion: { suspectId: 'student', questionKey: 'q3' }
      },
      q3: {
        question: 'มีคนบอกว่าได้ยินเสียงของตกใกล้ๆ ชั้นหนังสือตอนที่คุณทำงานดึก มีอะไรจะบอกไหม?',
        answer: 'ผมก็...อาจจะทำของหล่นบ้างครับเวลาจัดหนังสือ แต่ผมเก็บมันขึ้นมาหมดแล้วนะ ไม่น่าจะมีอะไรตกค้าง',
        isInitiallyUnlocked: true,
      }
    },
  },
};
