// Intervio AI Interviewer Engine for BTech Engineering Disciplines

const BTECH_QUESTION_BANK = {
  'Computer Science & Engineering': {
    technical: [
      {
        question: "Explain the difference between Process and Thread in Operating Systems. How does context switching overhead differ between them?",
        idealAnswer: "A process is an independent executing program with its own memory space (code, data, heap, stack). A thread is a lightweight unit of execution within a process that shares memory and resources with sibling threads. Context switching between processes requires OS memory page map swapping and flushing CPU caches, making it slow. Thread context switching only requires swapping CPU registers and stack pointers, which is much faster.",
        keywords: ['memory space', 'lightweight', 'context switching', 'register', 'cache', 'heap', 'stack'],
        followUp: "Can you explain what a deadlock is and the four coffman conditions required for it to occur?"
      },
      {
        question: "How does HashMap work internally in Java/C++? What happens in case of a hash collision?",
        idealAnswer: "A HashMap uses an array of buckets and a hash function to map keys to bucket indices. When two keys yield the same bucket index (collision), traditional implementations use Separate Chaining (linked lists) or Open Addressing. In Java 8+, if a bucket's linked list exceeds 8 items, it converts into a Red-Black Tree to optimize worst-case search time from O(N) to O(log N).",
        keywords: ['hash function', 'bucket', 'collision', 'separate chaining', 'open addressing', 'red-black tree', 'O(1)', 'O(log N)'],
        followUp: "What is load factor in HashMap and when does re-hashing trigger?"
      },
      {
        question: "Compare REST API vs GraphQL. When would you choose one over the other for a scalable system?",
        idealAnswer: "REST APIs use fixed endpoints returning fixed data structures, which can lead to over-fetching or under-fetching of data. GraphQL allows client-defined queries via a single POST endpoint to request exact fields needed. REST is simpler to cache with HTTP standards, while GraphQL is ideal for mobile apps or complex graph data where network payload must be minimized.",
        keywords: ['endpoint', 'over-fetching', 'under-fetching', 'caching', 'schema', 'payload'],
        followUp: "How do you handle authentication and rate limiting in REST APIs?"
      },
      {
        question: "What is indexing in DBMS (Database Management Systems) and why do B-Trees/B+ Trees preferred over Binary Search Trees?",
        idealAnswer: "Database indexing speeds up data retrieval without searching every row. B+ Trees are preferred because node fan-out is large (fitting disk block sizes), keeping tree height low (3-4 levels for millions of records). All data pointers are stored in leaf nodes linked sequentially, making range queries fast.",
        keywords: ['indexing', 'B+ tree', 'fan-out', 'disk block', 'leaf node', 'range query'],
        followUp: "What is ACID compliance and what does Isolation level mean?"
      }
    ],
    hr: [
      {
        question: "Tell me about a challenging engineering project you worked on during your BTech. What was your specific role and how did you resolve technical conflicts?",
        idealAnswer: "Structured answer using STAR method (Situation, Task, Action, Result). Highlighting individual initiative, code reviews, architectural trade-offs, and measurable outcome.",
        keywords: ['STAR', 'role', 'conflict', 'trade-off', 'resolution', 'outcome'],
        followUp: "If you had to rebuild that project today from scratch, what technical stack or architecture would you change?"
      }
    ]
  },

  'Electronics & Communication Engineering (ECE)': {
    technical: [
      {
        question: "What is the difference between Microprocessor and Microcontroller? Give an example of where you would use each.",
        idealAnswer: "A microprocessor contains only a CPU core and requires external RAM, ROM, and timers (e.g. Intel Core in PCs). A microcontroller integrates CPU, RAM, ROM (Flash), GPIO pins, and timers onto a single chip (e.g. ATmega328 in Arduino, ESP32). Microcontrollers are used in embedded control systems, while microprocessors are used for high-performance general computing.",
        keywords: ['CPU', 'RAM', 'ROM', 'GPIO', 'embedded', 'integrated', 'on-chip'],
        followUp: "What is UART, SPI, and I2C communication? Compare their speed and wire requirements."
      },
      {
        question: "Explain the Nyquist-Shannon Sampling Theorem and what happens during Aliasing in Signal Processing.",
        idealAnswer: "The Nyquist theorem states that to sample a continuous signal accurately without distortion, the sampling frequency (Fs) must be at least twice the maximum frequency component (Fmax) of the signal. If sampled below 2*Fmax, high-frequency components alias into lower frequencies as artifacts. Anti-aliasing low-pass filters are placed before sampling to prevent this.",
        keywords: ['sampling frequency', 'Nyquist rate', 'aliasing', 'distortion', 'low-pass filter'],
        followUp: "What is FFT (Fast Fourier Transform) and how does it optimize DFT complexity?"
      }
    ]
  },

  'Mechanical Engineering': {
    technical: [
      {
        question: "What is the difference between Stress and Strain? Explain the Stress-Strain curve for Ductile Materials like Mild Steel.",
        idealAnswer: "Stress is internal resisting force per unit cross-sectional area (N/m²). Strain is proportional deformation (change in length / original length). In mild steel, the curve shows an Elastic Region (Hooke's law), Yield Points (Upper & Lower yield), Strain Hardening, Ultimate Tensile Strength (UTS), and Necking leading to Fracture.",
        keywords: ['force per area', 'deformation', 'elastic region', 'yield point', 'Hooke law', 'UTS', 'necking'],
        followUp: "What is the significance of Factor of Safety in engineering design?"
      },
      {
        question: "Explain the 1st and 2nd Laws of Thermodynamics. What is Entropy?",
        idealAnswer: "The First Law is energy conservation (energy cannot be created or destroyed, delta Q = delta U + W). The Second Law states that heat cannot spontaneously flow from a colder body to a hotter body, and natural processes increase total system entropy (disorder). Entropy measures energy unavailability to do work.",
        keywords: ['conservation of energy', 'heat flow', 'entropy', 'disorder', 'work', 'system'],
        followUp: "What is Carnot Cycle efficiency and why can't any real heat engine reach 100% efficiency?"
      }
    ]
  },

  'Artificial Intelligence & Data Science': {
    technical: [
      {
        question: "What is the Overfitting vs Underfitting trade-off in Machine Learning? How do you detect and fix overfitting?",
        idealAnswer: "Overfitting occurs when a model learns noise in training data, giving low training error but high test error. Underfitting occurs when the model is too simple to capture patterns. Overfitting is detected via cross-validation curves and fixed by adding L1/L2 Regularization, Dropout, getting more data, or reducing model complexity.",
        keywords: ['training error', 'test error', 'variance', 'bias', 'regularization', 'dropout', 'cross-validation'],
        followUp: "Explain the difference between L1 (Lasso) and L2 (Ridge) regularization."
      },
      {
        question: "How does Attention Mechanism work in Transformer neural network architectures?",
        idealAnswer: "Self-attention computes dynamic weights between words in a sequence using Query (Q), Key (K), and Value (V) matrices. Attention(Q,K,V) = softmax(Q * K^T / sqrt(dk)) * V. It allows parallel computation and captures long-range dependencies far better than sequential RNNs/LSTMs.",
        keywords: ['Query', 'Key', 'Value', 'softmax', 'parallel', 'long-range dependencies', 'Transformer'],
        followUp: "What is the difference between BERT (encoder) and GPT (decoder) models?"
      }
    ]
  }
};

// Fallback questions for any engineering branch
const GENERAL_ENGINEERING_QUESTIONS = [
  {
    question: "Walk me through your BTech final year project. What was the core problem statement, your methodology, and the key technical outcome?",
    idealAnswer: "Clear breakdown of problem statement, architecture/design choice, individual contribution, tools used, and quantitative validation results.",
    keywords: ['problem statement', 'methodology', 'contribution', 'validation', 'tools', 'results'],
    followUp: "What were the limitations of your approach and how would you scale it?"
  },
  {
    question: "Explain Object-Oriented Programming (OOP) concepts with real-world examples: Encapsulation, Abstraction, Inheritance, and Polymorphism.",
    idealAnswer: "Encapsulation binds data and methods together (like a medical capsule hiding contents). Abstraction hides background details showing only essentials (like driving a car without knowing internal engine mechanics). Inheritance allows sub-classes to inherit base properties. Polymorphism lets one interface handle different data types (method overloading/overriding).",
    keywords: ['Encapsulation', 'Abstraction', 'Inheritance', 'Polymorphism', 'interface', 'override'],
    followUp: "What is the difference between compile-time polymorphism and runtime polymorphism?"
  }
];

export const aiInterviewer = {
  // Generate question sequence for an interview session
  generateQuestions({ branch, interviewType, resumeParsedData, questionCount = 4 }) {
    let pool = [];

    // Check branch pool
    const branchKey = Object.keys(BTECH_QUESTION_BANK).find(k => 
      k.toLowerCase().includes(branch.toLowerCase()) || branch.toLowerCase().includes(k.toLowerCase())
    );

    if (branchKey && BTECH_QUESTION_BANK[branchKey]) {
      if (interviewType === 'HR & Behavioral') {
        pool = BTECH_QUESTION_BANK[branchKey].hr || [];
      } else {
        pool = [...(BTECH_QUESTION_BANK[branchKey].technical || [])];
      }
    }

    // Add resume custom seeds if available
    if (resumeParsedData && resumeParsedData.interviewSeeds) {
      resumeParsedData.interviewSeeds.forEach(seedQ => {
        pool.unshift({
          question: seedQ,
          idealAnswer: "Demonstrate deep familiarity with your resume project implementation details, metrics, and architecture decisions.",
          keywords: (resumeParsedData.allSkills || ['project', 'architecture', 'technology']).slice(0, 5),
          followUp: "What was the hardest bug or bottleneck you ran into during this project?"
        });
      });
    }

    // Mix in general engineering if pool is small
    if (pool.length < questionCount) {
      pool = [...pool, ...GENERAL_ENGINEERING_QUESTIONS];
    }

    // Shuffle and pick desired count
    const shuffled = pool.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, questionCount);
  },

  // Evaluate candidate answer using keyword matching, length analysis, and Gemini API fallback
  async evaluateAnswer({ question, candidateAnswer, targetRole, geminiApiKey }) {
    const text = candidateAnswer ? candidateAnswer.trim() : '';

    if (!text || text.length < 5) {
      return {
        score: 15,
        clarity: 'Needs Improvement',
        technicalDepth: 'Very Brief',
        feedback: "Your answer was extremely short or empty. In engineering interviews, elaborate on concepts, give examples, and use technical terms.",
        followUp: "Could you expand on the core technical concept with an example?",
        suggestedKeyPoints: question.keywords || ['technical depth', 'examples']
      };
    }

    // Check optional Gemini API for deep AI evaluation
    if (geminiApiKey) {
      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `You are an expert BTech technical interviewer evaluating a student candidate for the role of ${targetRole}.
Question: "${question.question}"
Candidate's Answer: "${text}"

Provide a JSON object response strictly in this format:
{
  "score": <number 0 to 100>,
  "technicalDepth": "<Good/Average/Needs Improvement>",
  "clarity": "<Clear/Structured/Vague>",
  "feedback": "<2-3 sentence constructive feedback>",
  "followUp": "<1 relevant follow-up question>",
  "matchedKeywords": ["list", "of", "used", "terms"]
}`
              }]
            }]
          })
        });

        const data = await res.json();
        const geminiText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (geminiText) {
          const jsonMatch = geminiText.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
          }
        }
      } catch (e) {
        console.warn('Gemini API evaluation fallback to built-in evaluator:', e);
      }
    }

    // Built-in Intelligent Evaluator
    const keywords = question.keywords || [];
    let matchedKeywords = [];
    keywords.forEach(kw => {
      if (new RegExp(`\\b${kw}\\b`, 'i').test(text)) {
        matchedKeywords.push(kw);
      }
    });

    const wordCount = text.split(/\s+/).length;
    let baseScore = 50;

    // Word length points
    if (wordCount >= 40 && wordCount <= 250) baseScore += 20;
    else if (wordCount > 15) baseScore += 10;

    // Keyword match ratio
    if (keywords.length > 0) {
      const matchRatio = matchedKeywords.length / keywords.length;
      baseScore += Math.round(matchRatio * 25);
    } else {
      baseScore += 15;
    }

    // Cap score range
    const finalScore = Math.min(Math.max(baseScore, 25), 96);

    let feedback = "";
    let technicalDepth = "Average";

    if (finalScore >= 80) {
      feedback = "Excellent response! You clearly articulated the core concepts and used appropriate technical terminology.";
      technicalDepth = "Strong";
    } else if (finalScore >= 60) {
      feedback = `Good attempt. You mentioned key ideas like ${matchedKeywords.join(', ') || 'the basics'}, but try to explain the underlying mechanics more deeply.`;
      technicalDepth = "Moderate";
    } else {
      feedback = "Your answer covers the surface but lacks technical depth. Be sure to explain 'why' and 'how', not just 'what'.";
      technicalDepth = "Needs Focus";
    }

    return {
      score: finalScore,
      technicalDepth,
      clarity: wordCount > 30 ? 'Structured' : 'Brief',
      feedback,
      followUp: question.followUp || "Can you share a practical example or edge case related to this?",
      matchedKeywords,
      suggestedKeyPoints: keywords
    };
  },

  // Calculate final comprehensive scorecard after full interview session
  calculateFinalScorecard(transcript = [], branch, targetRole) {
    if (!transcript || transcript.length === 0) {
      return {
        overallScore: 70,
        technicalRating: 72,
        communicationRating: 75,
        problemSolvingRating: 70,
        starMethodRating: 68,
        strengths: ["Willingness to attempt questions", "Good communication speed"],
        weaknesses: ["Add more specific code/architecture examples"],
        studyRecommendations: ["Review Operating System primitives & Memory Management", "Practice STAR method for HR questions"]
      };
    }

    const evaluations = transcript.filter(t => t.eval).map(t => t.eval);
    const avgScore = evaluations.length > 0
      ? Math.round(evaluations.reduce((sum, e) => sum + (e.score || 60), 0) / evaluations.length)
      : 75;

    const technicalRating = Math.min(avgScore + 3, 98);
    const communicationRating = Math.min(avgScore - 2, 95);
    const problemSolvingRating = Math.min(avgScore + 1, 96);
    const starMethodRating = Math.min(avgScore - 4, 92);

    const strengths = [];
    const weaknesses = [];

    if (technicalRating >= 75) {
      strengths.push(`Strong core knowledge in ${branch}`);
    } else {
      weaknesses.push(`Revise core ${branch} fundamentals & standard interview questions`);
    }

    if (communicationRating >= 75) {
      strengths.push("Clear articulation and structured thought process");
    } else {
      weaknesses.push("Elaborate answers with concrete examples rather than 1-line responses");
    }

    strengths.push("Effective use of technical domain vocabulary");
    weaknesses.push("Practice handling unexpected follow-up architectural probes");

    return {
      overallScore: avgScore,
      technicalRating,
      communicationRating,
      problemSolvingRating,
      starMethodRating,
      strengths,
      weaknesses,
      studyRecommendations: [
        "GeeksforGeeks BTech Core Subjects MasterSheet",
        "LeetCode / HackerRank Technical Problem Solving",
        "System Design Primer & Architectural Patterns",
        "Mock Interview STAR Framework Video Tutorials"
      ]
    };
  }
};
