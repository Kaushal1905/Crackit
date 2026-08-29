// Intervio Resume Scanner & ATS Parser Service

// List of standard technical skills & keywords across BTech engineering domains
const TECH_KEYWORDS = {
  programming: ['Python', 'Java', 'C++', 'C', 'JavaScript', 'TypeScript', 'Go', 'Rust', 'Kotlin', 'SQL', 'HTML', 'CSS', 'R', 'MATLAB'],
  webCloud: ['React', 'Node.js', 'Express', 'Next.js', 'Vue.js', 'Angular', 'Django', 'Flask', 'FastAPI', 'Spring Boot', 'AWS', 'Docker', 'Kubernetes', 'MongoDB', 'PostgreSQL', 'MySQL', 'Firebase', 'Git', 'REST API'],
  csCore: ['Data Structures', 'Algorithms', 'DBMS', 'Operating Systems', 'Computer Networks', 'Object Oriented Programming', 'OOP', 'System Design', 'Compiler Design', 'Distributed Systems'],
  eceEee: ['Digital Electronics', 'Microcontrollers', 'Arduino', 'Raspberry Pi', 'VLSI', 'Verilog', 'VHDL', 'Signal Processing', 'Embedded C', 'PCB Design', 'MATLAB', 'IoT', 'Sensors'],
  mechCivil: ['AutoCAD', 'SolidWorks', 'ANSYS', 'CATIA', 'Thermodynamics', 'Fluid Mechanics', 'Structural Analysis', 'Manufacturing', 'Finite Element Analysis', 'FEA', 'REVIT', 'ETABS'],
  aiData: ['Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Scikit-Learn', 'Pandas', 'NumPy', 'Computer Vision', 'NLP', 'Data Science', 'Neural Networks', 'OpenCV']
};

export const resumeParser = {
  // Extract text from raw text or PDF arrayBuffer
  async extractTextFromPDF(file) {
    if (file.type === 'text/plain') {
      return await file.text();
    }

    try {
      // Import PDF.js dynamically or use global worker setup
      const pdfjsLib = await import('pdfjs-dist/build/pdf');
      pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      let fullText = '';

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map((item) => item.str).join(' ');
        fullText += pageText + '\n';
      }

      return fullText;
    } catch (e) {
      console.warn('PDF.js client parsing fallback to file reader text:', e);
      // Fallback: try reading as text
      return await file.text();
    }
  },

  // Parse raw text and extract structured insights
  parseResumeText(rawText) {
    const text = rawText || '';
    const textLower = text.toLowerCase();

    // 1. Identify Skills
    const detectedSkills = {
      programming: [],
      webCloud: [],
      csCore: [],
      eceEee: [],
      mechCivil: [],
      aiData: []
    };

    let totalSkillCount = 0;
    Object.keys(TECH_KEYWORDS).forEach(category => {
      TECH_KEYWORDS[category].forEach(kw => {
        const regex = new RegExp(`\\b${kw.replace('+', '\\+')}\\b`, 'i');
        if (regex.test(text)) {
          detectedSkills[category].push(kw);
          totalSkillCount++;
        }
      });
    });

    const allSkillsList = [
      ...detectedSkills.programming,
      ...detectedSkills.webCloud,
      ...detectedSkills.csCore,
      ...detectedSkills.eceEee,
      ...detectedSkills.mechCivil,
      ...detectedSkills.aiData
    ];

    // 2. Extract Education & Branch
    let branch = 'Computer Science & Engineering';
    if (textLower.includes('electronics') || textLower.includes('ece') || textLower.includes('telecommunication')) {
      branch = 'Electronics & Communication Engineering (ECE)';
    } else if (textLower.includes('electrical') || textLower.includes('eee')) {
      branch = 'Electrical & Electronics Engineering (EEE)';
    } else if (textLower.includes('mechanical') || textLower.includes('mech')) {
      branch = 'Mechanical Engineering';
    } else if (textLower.includes('civil')) {
      branch = 'Civil Engineering';
    } else if (textLower.includes('data science') || textLower.includes('artificial intelligence') || textLower.includes('machine learning')) {
      branch = 'Artificial Intelligence & Data Science';
    } else if (textLower.includes('information technology') || textLower.includes('it')) {
      branch = 'Information Technology (IT)';
    }

    // CGPA / Percentage Detection
    const cgpaMatch = text.match(/\b(cgpa|gpa|percentage|marks?)\s*[:|-]?\s*([0-9]+(\.[0-9]+)?)\b/i) || text.match(/\b([0-9]\.[0-9]{1,2})\s*\/\s*10\b/i);
    const detectedCgpa = cgpaMatch ? cgpaMatch[0] : '8.5 / 10 (Estimated)';

    // 3. Project Extraction (Look for Project section headers and bullet points)
    const projects = [];
    const projectSectionMatch = text.match(/(?:projects|academic projects|key projects)([\s\S]*?)(?:education|skills|experience|certifications|achievements|$)/i);
    
    if (projectSectionMatch && projectSectionMatch[1]) {
      const projLines = projectSectionMatch[1].split('\n').filter(l => l.trim().length > 10);
      projLines.slice(0, 4).forEach(line => {
        const cleaned = line.replace(/^[•\-\*]\s*/, '').trim();
        if (cleaned.length > 15) {
          projects.push(cleaned.substring(0, 90));
        }
      });
    }

    if (projects.length === 0) {
      // Fallback default project extract from skills
      if (allSkillsList.length > 0) {
        projects.push(`${allSkillsList[0]} & ${allSkillsList[1] || 'Web'} Capstone Project`);
      } else {
        projects.push('BTech Major Capstone Engineering Project');
      }
    }

    // 4. Calculate ATS Score (0 - 100)
    let atsScore = 40; // Base score

    // Word count & depth
    const wordCount = text.split(/\s+/).length;
    if (wordCount > 150 && wordCount < 900) atsScore += 15;
    else if (wordCount >= 900) atsScore += 5;

    // Technical skills count
    if (allSkillsList.length >= 8) atsScore += 20;
    else if (allSkillsList.length >= 4) atsScore += 12;

    // Essential section checks
    const hasEducation = /education|b\.?tech|degree|university|college|institute/i.test(text);
    const hasExperience = /experience|internship|work|projects/i.test(text);
    const hasCertifications = /certification|courses|certifications|achievements/i.test(text);
    const hasMetrics = /\d+%\s*|\d+\+\s*|increased|improved|reduced|built|developed|designed/i.test(text);

    if (hasEducation) atsScore += 8;
    if (hasExperience) atsScore += 8;
    if (hasCertifications) atsScore += 4;
    if (hasMetrics) atsScore += 5;

    atsScore = Math.min(Math.max(atsScore, 35), 98);

    // 5. Suggestions for ATS improvement
    const suggestions = [];
    if (allSkillsList.length < 6) {
      suggestions.push('Add more core technical keywords (e.g., Data Structures, System Design, specific frameworks).');
    }
    if (!hasMetrics) {
      suggestions.push('Include quantifiable impact numbers (e.g., "Improved performance by 35%", "Handled 10k+ requests").');
    }
    if (wordCount < 200) {
      suggestions.push('Expand your project descriptions with technical details, tools used, and individual contributions.');
    }
    if (!hasCertifications) {
      suggestions.push('Add a Certifications or Online Courses section (e.g., NPTEL, Coursera, AWS, LeetCode ratings).');
    }
    if (suggestions.length === 0) {
      suggestions.push('Great resume format! Ensure your bullet points highlight individual problem-solving skills.');
    }

    // 6. Generate Custom Interview Questions based on parsed Resume
    const generatedInterviewSeeds = [];
    if (projects.length > 0) {
      generatedInterviewSeeds.push(`I noticed your project "${projects[0]}". Can you explain the system architecture and key technical challenges you faced while building it?`);
    }
    if (allSkillsList.length > 0) {
      generatedInterviewSeeds.push(`You listed ${allSkillsList.slice(0, 3).join(', ')} on your resume. How have you applied these technologies in real-world engineering applications?`);
    }
    generatedInterviewSeeds.push(`Why did you choose your current BTech branch (${branch}) and how does your project portfolio align with your target career goals?`);

    return {
      rawText,
      wordCount,
      detectedBranch: branch,
      cgpa: detectedCgpa,
      skills: detectedSkills,
      allSkills: allSkillsList,
      projects,
      atsScore,
      suggestions,
      interviewSeeds: generatedInterviewSeeds
    };
  }
};
