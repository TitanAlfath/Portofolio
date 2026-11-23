/**
 * FIRESTORE INITIAL SEEDING SCRIPT
 * Injects verified default data into Firestore collections
 */
import admin from 'firebase-admin';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

dotenv.config();

async function main() {
  console.log('🌱 Starting Firestore Seed...');

  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || path.resolve(process.cwd(), 'serviceAccountKey.json');
  if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
    admin.initializeApp({
      credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)),
    });
  } else if (fs.existsSync(serviceAccountPath)) {
    admin.initializeApp({
      credential: admin.credential.cert(JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'))),
    });
  } else {
    console.warn('⚠️ No Firebase service account key found. Seed aborted.');
    process.exit(0);
  }

  const db = admin.firestore();

  // Seed Settings / Global Profile
  await db.collection('settings').doc('global_profile').set({
    fullName: "Titan Alfatah",
    title: "Senior Full-Stack Engineer & Software Architect",
    bioHeadline: "Membangun sistem terdistribusi berskala besar, arsitektur cloud berkinerja tinggi, dan pengalaman digital dengan presisi rekayasa.",
    aboutParagraphs: [
      "Saya adalah seorang software engineer dan tech enthusiast dengan dedikasi mendalam pada perancangan sistem software yang tangguh, efisien, dan berskala tinggi.",
      "Dalam perjalanan profesional dan akademik, saya telah memimpin tim pengembang, merancang fondasi arsitektur mission-critical, serta aktif berkontribusi dalam riset rekayasa perangkat lunak.",
      "Prinsip utama saya dalam rekayasa adalah kejernihan arsitektur (architectural clarity), performa tanpa kompromi, dan penciptaan nilai nyata bagi ekosistem pengguna melalui kode yang bersih dan teruji."
    ],
    education: [
      {
        institution: "Institut Teknologi Sepuluh Nopember (ITS)",
        degree: "Sarjana Teknik (S.T.) / S1",
        major: "Teknik Informatika / Software Engineering",
        startYear: "2020",
        endYear: "2024",
        achievements: [
          "Lulusan berpredikat Sangat Memuaskan dengan fokus riset Sistem Terdistribusi",
          "Penerima Beasiswa Prestasi & Asisten Dosen Rekayasa Perangkat Lunak Lanjut"
        ]
      }
    ],
    technicalSkills: {
      languages: ["TypeScript", "JavaScript", "Go (Golang)", "Python", "SQL", "HTML/CSS"],
      frameworks: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "Next.js", "Gin", "Vite"],
      cloudAndDevOps: ["Google Cloud Platform", "Firebase", "Docker", "Kubernetes", "Vercel", "CI/CD GitHub Actions"],
      architectureAndDatabases: ["PostgreSQL", "Firestore", "Redis", "Distributed Event-Driven Architecture", "REST API"],
      toolsAndMethods: ["Git/GitHub", "Domain-Driven Design (DDD)", "Microservices", "TDD"]
    },
    interests: [
      "Distributed Systems & Cloud Computing",
      "High-Performance Web Architectures",
      "Application Security & Zero-Trust",
      "Open-Source Software Engineering",
      "Tech Leadership & Engineering Management"
    ],
    socialLinks: {
      github: "https://github.com/titanalfatah",
      linkedin: "https://linkedin.com/in/titanalfatah",
      twitter: "https://twitter.com/titanalfatah",
      email: "titan.alfatah@example.com",
      resumeUrl: "#"
    },
    maintenanceMode: false,
    updatedAt: admin.firestore.FieldValue.serverTimestamp()
  });

  console.log('✅ Global Profile settings seeded');
  console.log('🎉 Firestore seed finished successfully.');
  process.exit(0);
}

main();
