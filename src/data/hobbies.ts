export interface FitnessProfile {
  motivation: string;
  weightClass: string;
  activities: string[];
  maxLifts: { label: string; value: string }[];
  fastestRuns: { distance: string; time: string }[];
  longestRun: string;
}

export interface BookEntry {
  isbn: string;
  title: string;
  authors: string[];
  coverUrl: string | null;
  url: string | null;
  notes: string;
}

export interface JourneyStop {
  id: string;
  name: string;
  lat: number;
  lng: number;
  notes: string;
}

const RAW_BOOKS: { isbn: string; notes: string }[] = [
  {
    isbn: '9780268035044',
    notes:
      "A classic critique by Alasdair MacIntyre arguing that modern moral discourse suffers from 'emotivism,' where moral judgments are mere expressions of feeling and lack rational foundation. The book traces this crisis to the Enlightenment's rejection of the Aristotelian tradition of virtue ethics. MacIntyre advocates for a recovery of virtue—defined by its role within coherent social practices and a 'narrative unity' of life—to restore meaning to ethical discussions and offer an important philosophical critique of modernity.",
  },
  {
    isbn: '9780735211292',
    notes:
      "James Clear’s bestseller offers a proven framework for continuous improvement by mastering 'atomic habits'—small, incremental changes that compound over time. The core philosophy is that success is determined by your *systems*, not your goals. It provides four practical 'Laws of Behavior Change' (Make it Obvious, Attractive, Easy, and Satisfying) to engineer an environment where good habits are inevitable and bad habits are impossible. This book offers practical strategies for forming good habits and breaking bad ones.",
  },
  {
    isbn: '9780684832722',
    notes:
      "This highly prescient book by Davidson and Rees-Mogg forecasts the massive socio-economic shift from the industrial to the Information Age, which they call the 'fourth stage of human society.' They argue that cryptographic technology and cyberspace will radically decentralize power and irrevocably weaken the nation-state, thereby challenging government authority. The book details the strategies needed for the 'Sovereign Individual' to thrive financially and politically in a world where genius is unleashed from centralized control. A fascinating look at the impact of technology on state power and identity.",
  },
  {
    isbn: '9780544334502',
    notes:
      "Rana Mitter’s definitive history restores China to its proper place as a 'Forgotten Ally' and the 'fourth great ally' in World War II, arguing the conflict began there in 1937. Based on groundbreaking research, the book chronicles China's grueling eight-year resistance against Japanese invasion and occupation. It details the roles of key leaders like Chiang Kai-shek and Mao Zedong, recounts the horrific sacrifices of the Chinese people (including the Rape of Nanking), and demonstrates how this pivotal struggle shaped China’s modern worldview and its relationship with the West. Essential history covering China's pivotal role in WWII.",
  },
  {
    isbn: '9780399176135',
    notes:
      'A classic in self-help, this book introduces "Psycho-Cybernetics"—the practice of \'steering your mind to a productive, useful goal.\' Author Dr. Maxwell Maltz coined this term and popularized the idea that our personal success is entirely controlled by our "self-image". He draws on the technical term "Cybernetics" to explain how we are equipped with a \'Success Mechanism.\' The book provides techniques like visualization and mental rehearsal to fundamentally improve the self-image and use the mind to achieve success, offering a road map for transforming one’s life.',
  },
  {
    isbn: '9781838853273',
    notes:
      'Science journalist David Robson explores the cutting-edge neuroscience of the "\'expectation effect\'"—the powerful phenomenon where your beliefs about an outcome can physically alter the outcome itself. Moving beyond the popular concept of the "placebo effect", the book demonstrates how our mindset and expectations influence health, intelligence, pain, and performance. It is not \'magical thinking,\' but scientifically-backed psychology. Robson provides practical insights, pointing out that believing is seeing and showing how your mindset can physically change your world.',
  },
];

export const fitnessProfile: FitnessProfile = {
  motivation: 'Personal achievements',
  weightClass: '-93 kg',
  activities: ['Running', 'Cycling', 'Hiking', 'Weightlifting', 'Bouldering'],
  maxLifts: [
    { label: 'Squat', value: '150 kg' },
    { label: 'Bench Press', value: '100 kg' },
    { label: 'Deadlift', value: '160 kg' },
    { label: 'Overhead Press', value: '72.5 kg' },
    { label: 'Rows', value: '100 kg' },
  ],
  fastestRuns: [
    { distance: '1k', time: '00:04:29' },
    { distance: '5k', time: '00:25:42' },
    { distance: '10k', time: '00:52:36' },
    { distance: '21k', time: '2:33:08' },
  ],
  longestRun: '21.42 km',
};

export const journeyStops: JourneyStop[] = [
  { id: 'batumi', name: 'Batumi, Georgia', lat: 41.6423, lng: 41.6339, notes: 'A beautiful coastal city on the Black Sea.' },
  { id: 'kutaisi', name: 'Kutaisi, Georgia', lat: 42.2679, lng: 42.6946, notes: 'Explored the rich history and monasteries of the region.' },
  { id: 'nur-sultan', name: 'Nur-Sultan, Kazakhstan', lat: 51.1333, lng: 71.4333, notes: 'The futuristic architecture was incredible to see.' },
  { id: 'yakutsk', name: 'Yakutsk, Russia', lat: 62.03, lng: 129.7331, notes: "Experienced the legendary cold of the world's coldest major city." },
  { id: 'tokyo', name: 'Tokyo, Japan', lat: 35.6895, lng: 139.6917, notes: 'The energy of Shibuya crossing was unforgettable!' },
  { id: 'budapest', name: 'Budapest, Hungary', lat: 47.4979, lng: 19.0402, notes: 'Relaxing in the thermal baths after exploring the Danube.' },
  { id: 'dusseldorf', name: 'Düsseldorf, Germany', lat: 51.2277, lng: 6.7735, notes: 'Enjoyed the Altstadt and the modern media harbor.' },
  { id: 'ljubljana', name: 'Ljubljana, Slovenia', lat: 46.0569, lng: 14.5058, notes: 'The beautiful Dragon Bridge and castle offered stunning views.' },
  { id: 'istanbul', name: 'Istanbul, Turkey', lat: 41.0082, lng: 28.9784, notes: 'A fascinating city where East meets West.' },
  { id: 'antalya', name: 'Antalya, Turkey', lat: 36.8969, lng: 30.7132, notes: 'Relaxed by the beautiful Mediterranean coast.' },
  { id: 'lourdes', name: 'Lourdes, France', lat: 43.0914, lng: -0.0457, notes: 'A spiritual and historic town in the foothills of the Pyrenees.' },
  { id: 'monaco', name: 'Monaco, Monaco', lat: 43.7383, lng: 7.4244, notes: 'The beautiful views of the Mediterranean and the famous Formula 1 circuit.' },
  { id: 'klagenfurt', name: 'Klagenfurt, Austria', lat: 46.6247, lng: 14.3053, notes: 'Enjoyed the beautiful Wörthersee lake and the Renaissance architecture.' },
  { id: 'vienna', name: 'Vienna, Austria', lat: 48.2082, lng: 16.3738, notes: "Explored the imperial palaces and experienced the city's musical heritage." },
];

interface OpenLibraryBookPayload {
  title?: string;
  authors?: { name?: string }[];
  cover?: { medium?: string; large?: string };
  url?: string;
}

export async function getEnrichedBooks(): Promise<BookEntry[]> {
  const results = await Promise.all(
    RAW_BOOKS.map(async (item): Promise<BookEntry> => {
      const key = `ISBN:${item.isbn}`;
      const apiUrl = `https://openlibrary.org/api/books?bibkeys=${encodeURIComponent(key)}&format=json&jscmd=data`;

      try {
        const res = await fetch(apiUrl);
        if (!res.ok) {
          return {
            isbn: item.isbn,
            title: `ISBN ${item.isbn}`,
            authors: ['Unknown Author'],
            coverUrl: null,
            url: `https://openlibrary.org/isbn/${item.isbn}`,
            notes: item.notes,
          };
        }

        const data = (await res.json()) as Record<string, OpenLibraryBookPayload>;
        const book = data?.[key];
        const authors =
          book?.authors?.map((a) => a.name).filter((n): n is string => Boolean(n)) ?? [];

        return {
          isbn: item.isbn,
          title: book?.title || `ISBN ${item.isbn}`,
          authors: authors.length > 0 ? authors : ['Unknown Author'],
          coverUrl: book?.cover?.medium || book?.cover?.large || null,
          url: book?.url || `https://openlibrary.org/isbn/${item.isbn}`,
          notes: item.notes,
        };
      } catch {
        return {
          isbn: item.isbn,
          title: `ISBN ${item.isbn}`,
          authors: ['Unknown Author'],
          coverUrl: null,
          url: `https://openlibrary.org/isbn/${item.isbn}`,
          notes: item.notes,
        };
      }
    })
  );

  return results;
}