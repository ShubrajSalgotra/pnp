// Text of the Terms of Service and the Privacy Policy, from the owner's Word files
// ("Pawnsposes Terms of Service.docx", "Pawnsposes Privacy Policy.docx"). Edit the wording here.

export type LegalBlock =
  | { type: 'p'; lead?: string; text: string }
  | { type: 'list'; items: { lead?: string; text: string }[] };

export interface LegalSection {
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalDoc {
  title: string;
  updated: string;
  intro: LegalBlock[];
  sections: LegalSection[];
}

export const TERMS: LegalDoc = {
  "title": "Pawnsposes Terms of Service",
  "updated": "8 December 2026",
  "intro": [
    {
      "type": "p",
      "text": "These terms apply when you book or take chess lessons with Pawnsposes, or use the Pawnsposes game analysis and practice platform at pawnsposes.com. By booking a lesson, paying an invoice or creating an account, you agree to these terms. If you are booking for a child, you agree to them on the child's behalf."
    },
    {
      "type": "p",
      "text": "Pawnsposes is run by Karan Pandita, a sole proprietor based in India (\"Pawnsposes\", \"we\", \"us\"). You can reach us at contact@pawnsposes.com or on WhatsApp at +91 78951 08392. Our Privacy Policy explains how we handle personal information and forms part of these terms."
    }
  ],
  "sections": [
    {
      "heading": "1. Who can use Pawnsposes",
      "blocks": [
        {
          "type": "list",
          "items": [
            {
              "text": "Adults can book lessons and create accounts for themselves."
            },
            {
              "text": "A parent or guardian must book lessons for anyone under 18, and must create and manage any platform account for a child under 13."
            },
            {
              "text": "Coaches, schools and clubs that add students to the platform must have permission from each student, or that student's parent, to do so."
            }
          ]
        }
      ]
    },
    {
      "heading": "2. Coaching lessons",
      "blocks": [
        {
          "type": "p",
          "lead": "Free demo.",
          "text": "Your first class is a free demo. The coach assesses the student's level and goals, and we suggest a coach and a plan. There is no obligation to continue."
        },
        {
          "type": "p",
          "lead": "Lessons.",
          "text": "Lessons are 60 minutes, either 1:1 or in small groups of 3 to 5 students. Online lessons run on Google Meet. We may also offer in-person or hybrid classes where available. We try to keep the same coach for a student, but we may assign another qualified coach if needed."
        },
        {
          "type": "p",
          "lead": "Scheduling.",
          "text": "We agree a regular lesson time with you and send calendar invitations and reminders. All times are confirmed in your own time zone."
        },
        {
          "type": "p",
          "lead": "Rescheduling.",
          "text": "To move a lesson, tell us at least 24 hours before it starts and we will reschedule it."
        },
        {
          "type": "p",
          "lead": "Missed lessons and late cancellations.",
          "text": "A lesson missed without notice, or cancelled less than 24 hours before it starts, counts as a lesson taken. Group lessons that a student misses are not rescheduled."
        },
        {
          "type": "p",
          "lead": "If we cancel.",
          "text": "If we or the coach have to cancel a lesson, you choose between a rescheduled lesson at no cost and a full refund or credit for that lesson."
        },
        {
          "type": "p",
          "lead": "Fees.",
          "text": "Lesson fees are shared with you before you start and depend on the lesson type, package and your country. Packages of several lessons may be discounted. There are no hidden charges. We may change our fees for the future, and we will tell you at least 30 days before a change affects you."
        },
        {
          "type": "p",
          "lead": "Invoices and payment.",
          "text": "We send invoices by email, either monthly in advance or for each package. Please pay by the due date shown on the invoice, by bank transfer or another method we agree with you. You pay any bank or currency conversion fees on your side. If an invoice stays unpaid, we may pause lessons until it is settled."
        },
        {
          "type": "p",
          "lead": "Refunds and unused lessons.",
          "text": "Payments for lessons and packages are not refundable. Unused lessons in a package carry over and can be used within 12 months of payment. The only exception is a lesson we cancel, which we refund or credit as described above."
        }
      ]
    },
    {
      "heading": "3. The Pawnsposes platform",
      "blocks": [
        {
          "type": "p",
          "lead": "Accounts.",
          "text": "You can sign up with your email and a password, or with Google. Keep your login details private. You are responsible for what happens under your account, so tell us at once if you think someone else has used it."
        },
        {
          "type": "p",
          "lead": "Linking Chess.com or Lichess.",
          "text": "Only link a Chess.com or Lichess username that belongs to you or to the child you manage. We import public games from that username to create analysis, puzzles and progress reports. Chess.com and Lichess are separate services with their own terms, and we are not responsible for them."
        },
        {
          "type": "p",
          "lead": "Plans.",
          "text": "The Free plan includes a limited number of game analyses each month. If we offer paid plans, we will show the price, the billing period and how to cancel before you subscribe, and those details will form part of these terms."
        },
        {
          "type": "p",
          "lead": "Analysis is guidance, not a guarantee.",
          "text": "Game analysis, style detection, puzzles and reports are produced by software, including chess engines and AI tools. They help you find patterns to work on, but they can be wrong or incomplete. Use them alongside your coach's judgement."
        },
        {
          "type": "p",
          "lead": "Acceptable use.",
          "text": "You agree not to:"
        },
        {
          "type": "list",
          "items": [
            {
              "text": "use the platform or our analysis to cheat in any game or tournament, or to break the fair-play rules of Chess.com, Lichess, FIDE or any event;"
            },
            {
              "text": "copy, resell or share features or reports outside your own use (or, for coaches, your own students);"
            },
            {
              "text": "try to break, overload, scrape or reverse-engineer the platform;"
            },
            {
              "text": "upload anything unlawful, abusive or that belongs to someone else without permission."
            }
          ]
        },
        {
          "type": "p",
          "text": "We may suspend or close an account that breaks these rules."
        }
      ]
    },
    {
      "heading": "4. Children and safety",
      "blocks": [
        {
          "type": "list",
          "items": [
            {
              "text": "For students under 18, a parent or guardian is our main contact for scheduling, invoices and progress updates."
            },
            {
              "text": "For online lessons with young children, we ask that a parent or another adult stays nearby during the lesson."
            },
            {
              "text": "Coaches talk with child students only about chess. Outside lessons, coaches message the parent or guardian, not the child."
            },
            {
              "text": "Please tell us straight away if anything in a lesson worries you. Email contact@pawnsposes.com."
            }
          ]
        }
      ]
    },
    {
      "heading": "5. Conduct in lessons",
      "blocks": [
        {
          "type": "p",
          "text": "We expect students, parents and coaches to treat each other with respect. We may end a lesson, or stop working with a student or family, in cases of abusive behaviour, harassment or repeated no-shows."
        }
      ]
    },
    {
      "heading": "6. Lesson recordings and materials",
      "blocks": [
        {
          "type": "list",
          "items": [
            {
              "text": "We record lessons on Google Meet so students can rewatch them, and Google Meet's note-taker (Gemini) creates written notes and a short video recap. These are shared only with the student's family and coach, and are handled as our Privacy Policy describes. If you would rather a lesson is not recorded, tell us before it starts."
            },
            {
              "text": "Lesson plans, homework, puzzles, reports and other materials we create remain ours. You may use them for your own study, but not sell or publish them."
            },
            {
              "text": "Please do not record, share or publish lessons or coach materials yourself without our permission."
            },
            {
              "text": "With your permission, we may share a student's first name, photo and chess results on our website and social media. You can withdraw that permission at any time and we will remove them going forward."
            }
          ]
        }
      ]
    },
    {
      "heading": "7. Results",
      "blocks": [
        {
          "type": "p",
          "text": "Chess improvement depends on practice, effort and many things outside our control. We do not guarantee any rating, title or tournament result."
        }
      ]
    },
    {
      "heading": "8. Availability of the service",
      "blocks": [
        {
          "type": "p",
          "text": "We work to keep lessons on schedule and the platform running, but we cannot promise it will always be available or free of errors. Lessons can be affected by internet, video or power problems on either side. If a lesson is cut short by a problem on our side, we will make up the lost time."
        }
      ]
    },
    {
      "heading": "9. Limits on our liability",
      "blocks": [
        {
          "type": "p",
          "text": "To the extent the law allows, Pawnsposes is not liable for indirect or consequential losses, and our total liability to you for any claim is limited to the fees you paid us in the 3 months before the claim. Nothing in these terms limits any rights you have under consumer protection laws in your country that cannot be excluded."
        }
      ]
    },
    {
      "heading": "10. Ending the service",
      "blocks": [
        {
          "type": "p",
          "text": "You can stop lessons at any time by telling us. Unused lessons you have paid for stay available for 12 months from payment, as described in section 2. You can delete your platform account at any time. We may stop providing lessons or close an account if these terms are broken, with notice where reasonable. If we stop working with you for any other reason, we will refund lessons you have paid for and not yet taken."
        }
      ]
    },
    {
      "heading": "11. Changes to these terms",
      "blocks": [
        {
          "type": "p",
          "text": "We may update these terms as our services change. We will post the new version here with a new \"Last updated\" date and tell enrolled families about important changes by email or WhatsApp. Continuing to take lessons or use the platform after that means you accept the updated terms."
        }
      ]
    },
    {
      "heading": "12. Governing law and disputes",
      "blocks": [
        {
          "type": "p",
          "text": "These terms are governed by the laws of India, and the courts of Mumbai have jurisdiction, unless the law of your country gives you the right to bring a claim where you live. If something goes wrong, please contact us first so we can try to put it right."
        }
      ]
    },
    {
      "heading": "13. Contact us",
      "blocks": [
        {
          "type": "p",
          "text": "Pawnsposes (Karan Pandita) Email: contact@pawnsposes.com WhatsApp: +91 78951 08392"
        }
      ]
    }
  ]
};

export const PRIVACY: LegalDoc = {
  "title": "Pawnsposes Privacy Policy",
  "updated": "8 December 2026",
  "intro": [
    {
      "type": "p",
      "text": "Pawnsposes offers chess coaching for kids and adults, plus a game analysis and practice platform at pawnsposes.com. This policy explains what information we collect, why, who we share it with and the choices you have. Many of our students are children, so section 3 explains how we handle their information."
    },
    {
      "type": "p",
      "text": "Pawnsposes is run by Karan Pandita, a sole proprietor based in India (\"Pawnsposes\", \"we\", \"us\"). You can reach us at contact@pawnsposes.com or on WhatsApp at +91 78951 08392."
    }
  ],
  "sections": [
    {
      "heading": "1. Information we collect",
      "blocks": [
        {
          "type": "p",
          "lead": "When you book a free demo.",
          "text": "Our demo form asks for the student's or parent's name, email address, WhatsApp number, the student's age group, preferred class mode (online, in person or hybrid), what you are interested in, and a message about the student's level, goals and timings."
        },
        {
          "type": "p",
          "lead": "When you create an account.",
          "text": "We ask for your name, email address, a password, and your Chess.com or Lichess username. If you choose \"Continue with Google\", Google shares your name, email address and profile picture with us. We never see your Google password."
        },
        {
          "type": "p",
          "lead": "Your chess games.",
          "text": "When you link a Chess.com or Lichess username, we import that account's games. These games are already public on Chess.com and Lichess. We analyse them to find recurring mistakes and to build puzzles, practice and progress reports."
        },
        {
          "type": "p",
          "lead": "Lessons and coaching.",
          "text": "We keep what we need to run lessons: schedules, calendar invitations, attendance, homework, lesson notes, progress notes and tournament results you share with us. Online lessons take place on Google Meet. We record lessons, and Google Meet's note-taker (Gemini) creates written notes and a short video recap of each session. Recordings, notes and recaps are shared only with the student's family and coach."
        },
        {
          "type": "p",
          "lead": "Messages with us.",
          "text": "When you email us, message us on WhatsApp or call us, we keep those conversations so we can reply, schedule lessons and follow a student's progress."
        },
        {
          "type": "p",
          "lead": "Payments.",
          "text": "We send invoices by email and most families pay by bank transfer. We keep the payer's name, the amount, the date, the currency and the payment reference. We do not collect or store card numbers. If we introduce paid online plans, card payments will be handled by a payment provider on its own secure systems."
        },
        {
          "type": "p",
          "lead": "Website and device information.",
          "text": "Like most websites, our site and our hosting provider automatically receive basic technical information such as your IP address, browser type, device type and the pages you visit."
        },
        {
          "type": "p",
          "lead": "Photos and achievements.",
          "text": "With a parent's permission (or the student's, if an adult), we may share a student's first name, photo and tournament results on our website and social media to celebrate their progress."
        }
      ]
    },
    {
      "heading": "2. How we use your information",
      "blocks": [
        {
          "type": "p",
          "text": "We use your information to:"
        },
        {
          "type": "list",
          "items": [
            {
              "text": "reply to your demo request and arrange the free demo class;"
            },
            {
              "text": "schedule lessons, send reminders and share lesson links;"
            },
            {
              "text": "coach the student and track their progress;"
            },
            {
              "text": "analyse imported games and create puzzles, practice and reports;"
            },
            {
              "text": "run your account and keep it secure;"
            },
            {
              "text": "send invoices and keep payment records;"
            },
            {
              "text": "send updates about classes, tournaments and offers, which you can opt out of at any time;"
            },
            {
              "text": "improve our coaching and our platform;"
            },
            {
              "text": "meet our legal, tax and accounting obligations."
            }
          ]
        },
        {
          "type": "p",
          "text": "We use software tools, including AI tools, to help with scheduling, reminders, lesson notes, record-keeping and game analysis. These tools work for us under our instructions. We do not sell your information, and we do not let these providers use it for their own advertising."
        }
      ]
    },
    {
      "heading": "3. Children's privacy",
      "blocks": [
        {
          "type": "p",
          "text": "Many of our students are under 18, and many are under 13. We take extra care with their information."
        },
        {
          "type": "list",
          "items": [
            {
              "lead": "Parents book for children.",
              "text": "For students under 13, the demo booking and all communication should come from a parent or guardian. We contact the parent, not the child."
            },
            {
              "lead": "Parental consent.",
              "text": "When a parent books a demo or enrols a child, the parent consents to us using the child's information to provide coaching as described here. We do not collect more from a child than coaching needs."
            },
            {
              "lead": "What we collect from children.",
              "text": "Usually only the child's first name, age group, chess level, Chess.com or Lichess username, games, lesson recordings and notes, and progress. We do not ask children for their address, school or photos."
            },
            {
              "lead": "Platform accounts.",
              "text": "Children under 13 should not create a Pawnsposes account themselves. A parent can create and manage the account for them."
            },
            {
              "lead": "No advertising to children.",
              "text": "We do not sell children's information or use it for targeted advertising."
            },
            {
              "lead": "Parents' rights.",
              "text": "A parent can ask to see the information we hold about their child, ask us to correct or delete it, or tell us to stop collecting it. Email contact@pawnsposes.com."
            }
          ]
        },
        {
          "type": "p",
          "text": "In the United States, we follow the Children's Online Privacy Protection Act (COPPA) for children under 13. In India, under the Digital Personal Data Protection Act, 2023, anyone under 18 is a child, and we process their data only with a parent's or guardian's consent. In the UK and the European Union, we rely on a parent's consent for children below the age set by local law (13 to 16, depending on the country)."
        },
        {
          "type": "p",
          "text": "If you believe we have collected information from a child without a parent's consent, contact us and we will delete it."
        }
      ]
    },
    {
      "heading": "4. Who we share information with",
      "blocks": [
        {
          "type": "p",
          "text": "We share information only as needed to run Pawnsposes:"
        },
        {
          "type": "list",
          "items": [
            {
              "lead": "Our coaches.",
              "text": "The coach assigned to a student sees that student's name, level, schedule, games, lesson notes and recordings, and the parent's contact details. Coaches may use this information only for coaching."
            },
            {
              "lead": "Service providers",
              "text": "who help us operate, including Google (email, calendar, Google Meet, Gemini notes and Google sign-in), WhatsApp (messaging), and our website hosting, database and software providers."
            },
            {
              "lead": "Banks and payment services",
              "text": "that process the payments you send us."
            },
            {
              "lead": "Chess.com and Lichess.",
              "text": "We read public game data from these platforms. We do not send your personal information to them."
            },
            {
              "lead": "The public, with permission.",
              "text": "Student achievements, as described in section 1."
            },
            {
              "lead": "Legal reasons.",
              "text": "If the law requires it, or to protect the safety of a student, our coaches or others."
            },
            {
              "lead": "Business changes.",
              "text": "If Pawnsposes is merged, sold or reorganised, information may pass to the new owner, who must keep protecting it under this policy."
            }
          ]
        },
        {
          "type": "p",
          "text": "We do not sell or rent personal information to anyone."
        }
      ]
    },
    {
      "heading": "5. International transfers",
      "blocks": [
        {
          "type": "p",
          "text": "Pawnsposes is based in India, and our coaches and service providers work from several countries. Your information may be stored or processed in India, the United States, Singapore and other countries where our providers operate. When we move information from the UK or the EU, we rely on the safeguards the law requires, such as standard contractual clauses offered by our providers."
        }
      ]
    },
    {
      "heading": "6. How long we keep information",
      "blocks": [
        {
          "type": "p",
          "text": "We keep information only as long as we need it for the purposes in this policy, then delete it:"
        },
        {
          "type": "list",
          "items": [
            {
              "lead": "Demo enquiries that do not lead to classes:",
              "text": "up to 12 months."
            },
            {
              "lead": "Student records, recordings and notes:",
              "text": "while the student is with us, and up to 2 years after the last lesson, unless a parent asks us to delete them sooner."
            },
            {
              "lead": "Invoices and payment records:",
              "text": "as long as tax and accounting law requires."
            },
            {
              "lead": "Platform accounts:",
              "text": "until you delete the account. Deleting it also removes your imported game analysis."
            }
          ]
        }
      ]
    },
    {
      "heading": "7. Your choices and rights",
      "blocks": [
        {
          "type": "p",
          "text": "Wherever you live, you can ask us to:"
        },
        {
          "type": "list",
          "items": [
            {
              "text": "show you the information we hold about you or your child;"
            },
            {
              "text": "correct anything that is wrong;"
            },
            {
              "text": "delete your information or your child's information;"
            },
            {
              "text": "stop sending you marketing messages (reply STOP on WhatsApp or use the unsubscribe link in emails);"
            },
            {
              "text": "withdraw consent you have given us."
            }
          ]
        },
        {
          "type": "p",
          "text": "Email contact@pawnsposes.com and we will reply within 30 days. We may need to check your identity first."
        },
        {
          "type": "p",
          "lead": "If you are in the UK or the EU:",
          "text": "We use your information to provide the coaching and services you asked for (contract), with your consent (for example, sharing achievements and marketing), and for our legitimate interests in running and improving Pawnsposes. You can also object to some uses, ask us to limit how we use your information, and receive your information in a portable format. You can complain to your local data protection authority, such as the ICO in the UK."
        },
        {
          "type": "p",
          "lead": "If you are in India:",
          "text": "You have the rights above under the Digital Personal Data Protection Act, 2023, including the right to nominate someone to exercise your rights if you cannot. Our Grievance Officer is Karan Pandita, reachable at contact@pawnsposes.com. If you are not satisfied with our response, you may approach the Data Protection Board of India."
        },
        {
          "type": "p",
          "lead": "If you are in the United States:",
          "text": "We honour requests to access and delete information from all US residents, whatever state you live in. We do not sell or share personal information for cross-context behavioural advertising."
        }
      ]
    },
    {
      "heading": "8. How we protect information",
      "blocks": [
        {
          "type": "p",
          "text": "We limit access to student information to the people who need it and use reputable providers with strong security. No system is completely secure, so if we learn of a breach that affects you, we will tell you and the relevant authorities as the law requires."
        }
      ]
    },
    {
      "heading": "9. Cookies",
      "blocks": [
        {
          "type": "p",
          "text": "Our website uses cookies and similar storage to keep you signed in and to make the site work. If we add analytics or advertising cookies, we will update this page first. You can block or delete cookies in your browser settings, but some parts of the site may stop working."
        }
      ]
    },
    {
      "heading": "10. Links to other sites",
      "blocks": [
        {
          "type": "p",
          "text": "Our site links to services such as WhatsApp, Chess.com, Lichess and Google. Their own privacy policies apply when you use them."
        }
      ]
    },
    {
      "heading": "11. Changes to this policy",
      "blocks": [
        {
          "type": "p",
          "text": "We may update this policy as our services change. We will post the new version here with a new \"Last updated\" date, and tell enrolled families about important changes by email or WhatsApp."
        }
      ]
    },
    {
      "heading": "12. Contact us",
      "blocks": [
        {
          "type": "p",
          "text": "Questions or requests about your privacy:"
        },
        {
          "type": "p",
          "text": "Pawnsposes (Karan Pandita) Email: contact@pawnsposes.com WhatsApp: +91 78951 08392"
        }
      ]
    }
  ]
};
