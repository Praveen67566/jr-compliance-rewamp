import type { LegalPageData, LegalPageSlug } from "@/lib/types";
import { cookiePolicyFallback } from "@/data/cookie-policy-fallback";

/**
 * Normalized legal copy from the three approved legacy footer pages. The
 * records contain semantic Blocks data only—no Webflow markup or behavior.
 * Cookie Policy is original copy based on the active frontend's behaviour.
 */
export const fallbackLegalPages = [
  {
    "slug": "privacy-policy",
    "eyebrow": "Policies & terms",
    "title": "Privacy Policy",
    "introduction": [
      {
        "type": "paragraph",
        "children": [
          {
            "type": "text",
            "text": "At JR Compliance, accessible from "
          },
          {
            "type": "link",
            "url": "/",
            "children": [
              {
                "type": "text",
                "text": "https://www.jrcompliance.com"
              }
            ]
          },
          {
            "type": "text",
            "text": "/, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by JR Compliance and how we use it."
          }
        ]
      },
      {
        "type": "paragraph",
        "children": [
          {
            "type": "text",
            "text": "If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us."
          }
        ]
      },
      {
        "type": "paragraph",
        "children": [
          {
            "type": "text",
            "text": "This Privacy Policy applies only to our online activities and is valid for visitors to our website with regards to the information that they shared and/or collect in JR Compliance. This policy is not applicable to any information collected offline or via channels other than this website."
          }
        ]
      },
      {
        "type": "paragraph",
        "children": [
          {
            "type": "text",
            "text": "Consent -"
          }
        ]
      },
      {
        "type": "paragraph",
        "children": [
          {
            "type": "text",
            "text": "By using our website, you hereby consent to our Privacy Policy and agree to its terms."
          }
        ]
      }
    ],
    "sections": [
      {
        "title": "Information we collect",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "If you contact us directly, we may receive additional information about you such as your name, email address, phone number, the contents of the message and/or attachments you may send us, and any other information you may choose to provide."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "When you register for an Account, we may ask for your contact information, including items such as name, company name, address, email address, and telephone number."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "How we use your information-"
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "We use the information we collect in various ways, including to:"
              }
            ]
          },
          {
            "type": "list",
            "format": "unordered",
            "children": [
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Provide, operate, and maintain our website."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Improve, personalize, and expand our website."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Understand and analyze how you use our website."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Develop new products, services, features, and functionality."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Communicate with you, either directly or through one of our partners, including for customer service, to provide you with updates and other information relating to the website, and for marketing and promotional purposes."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Send you emails."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Find and prevent fraud."
                  }
                ]
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "Log Files-"
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "JR Compliance follows a standard procedure of using log files. These file log visitors when they visit websites. All hosting companies do this and a part of hosting services' analytics. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable. The purpose of the information is for analyzing trends, administering the site, tracking users' movement on the website, and gathering demographic information. Our Privacy Policy was created with the help of the Privacy Policy Generator and the Online Privacy Policy Generator."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "Cookies and Web Beacons-"
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Like any other website, JR Compliance uses 'cookies'. These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users' experience by customizing our web page content based on visitors' browser type and/or other information."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "Our Advertising Partners-"
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Some of advertisers on our site may use cookies and web beacons. Each of our advertising partners has their own Privacy Policy for their policies on user data."
              }
            ]
          }
        ]
      },
      {
        "title": "Google",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "https://policies.google.com/technologies/adsAdvertising Partners Privacy Policies"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Third-party ad servers or ad networks uses technologies like cookies, JavaScript, or Web Beacons that are used in their respective advertisements and links that appear on JR Compliance, which are sent directly to users' browser. They automatically receive your IP address when this occurs. These technologies are used to measure the effectiveness of their advertising campaigns and/or to personalize the advertising content that you see on websites that you visit."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Note that JR Compliance has no access to or control over these cookies that are used by third-party advertisers."
              }
            ]
          }
        ]
      },
      {
        "title": "Third Party Privacy Policies",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "JR Compliance's Privacy Policy does not apply to other advertisers or websites. Thus, we are advising you to consult the respective Privacy Policies of these third-party ad servers for more detailed information. It may include their practices and instructions about how to opt-out of certain options."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "You can choose to disable cookies through your individual browser options. To know more detailed information about cookie management with specific web browsers, it can be found at the browsers' respective websites."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Request that a business that collects a consumer's personal data disclose the categories and specific pieces of personal data that a business has collected about consumers."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Request that a business delete any personal data about the consumer that a business has collected."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Request that a business that sells a consumer's personal data, not sell the consumer's personal data."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "If you make a request, we have one month to respond to you. If you would like to exercise any of these rights, please contact us."
              }
            ]
          }
        ]
      },
      {
        "title": "GDPR Data Protection Rights",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "We would like to make sure you are fully aware of all of your data protection rights."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "As per the Data Protection Laws and Regulation in India, below-mentioned are the individual rights in regard to processing of thier personal information:"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The right to access data or copies – You have the right to request copies of your personal data through a written consent. However, we may charge you a small fee for this service."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The right to error rectification – You have the right to seek corrections or amendments if you believe any information is inaccurate. You also have the right to request that we complete the information you believe is incomplete."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The right to erasure – You have the right to request that we erase your personal data, under certain conditions."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The right to withdraw consent - You have the right to withdraw consent from corporate body at any point of time through a written notice."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The right to complain to appropriate data protection authorities - You have the right to register your complaints with \"Grievance Officer.\""
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "If you make a request, we have one month to respond to you. If you would like to exercise any of these rights, please contact us."
              }
            ]
          }
        ]
      },
      {
        "title": "Children's Information",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Another part of our priority is adding protection for children while using the internet. We encourage parents and guardians to observe, participate in, and/or monitor and guide their online activity."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "JR Compliance does not knowingly collect any Personal Identifiable Information from children under the age of 18. If you think that your child provided this kind of information on our website, we strongly encourage you to contact us immediately and we will do our best efforts to promptly remove such information from our records."
              }
            ]
          }
        ]
      }
    ],
    "seo": {
      "title": "Privacy Policy | JR Compliance",
      "description": "This Privacy Policy explains the types of information collected and recorded by JR Compliance and how we use it.",
      "robots": "index,follow",
      "noIndex": false
    }
  },
  {
    "slug": "terms-and-conditions",
    "eyebrow": "Policies & terms",
    "title": "Terms and Conditions",
    "introduction": [
      {
        "type": "paragraph",
        "children": [
          {
            "type": "text",
            "text": "JR Compliance has the authority to control this site, from K8, Sector- 3, Bawana Industrial Area, Delhi-110034 (India), and other Branch Offices. While using our website and receiving our data, organizations, items, devices, and services you are acknowledging our Terms and Conditions."
          }
        ]
      },
      {
        "type": "paragraph",
        "children": [
          {
            "type": "text",
            "text": "These Terms and Conditions governing the use of this Service and the agreement that operates between you and the company establishes the rights and obligations of all users regarding the use of the Service."
          }
        ]
      },
      {
        "type": "paragraph",
        "children": [
          {
            "type": "text",
            "text": "Your access to and use of the Service is conditioned on your acceptance of and compliance with these Terms and Conditions which apply to all visitors, users, and others who access or use the Service."
          }
        ]
      },
      {
        "type": "paragraph",
        "children": [
          {
            "type": "text",
            "text": "By accessing or using the Service you agree to be bound by these Terms and Conditions. If you disagree with any part of the Terms and Conditions then you may not access the Service."
          }
        ]
      },
      {
        "type": "paragraph",
        "children": [
          {
            "type": "text",
            "text": "Moreover, by agreeing to our Terms and Conditions, you are representing that you are over the age of 18. However, if you are not, you are not permitted to avail of our Service."
          }
        ]
      },
      {
        "type": "paragraph",
        "children": [
          {
            "type": "text",
            "text": "Additionally, your access to and use of the Service is also conditioned on the acceptance of and compliance with the Privacy Policy of the Company because our policies and procedures on the collection, use, and disclosure of your personal information while using our website informs you about your privacy rights and how the law protects you."
          }
        ]
      },
      {
        "type": "paragraph",
        "children": [
          {
            "type": "text",
            "text": "Please read Our Privacy Policy carefully before using Our Service."
          }
        ]
      }
    ],
    "sections": [
      {
        "title": "Accountable Use and Conduct",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "By using our website, data, organizational items, resources, and devices you are directly or by indication agreeing to use these solely as authorized in the terms of the Users Agreement, appropriate laws, and regulations for most of the parts which recognize online use or rules."
              }
            ]
          }
        ]
      },
      {
        "title": "Prohibited Activities",
        "body": [
          {
            "type": "list",
            "format": "unordered",
            "children": [
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Use of any of our services other than the authorized purpose is prohibited."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Contributing to a program that disappoints or interferes with our Resources (including server and system) to which our resources are consolidated is restricted."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "To use our registration services or to use part of your capacity resources, you are required to provide your personal information (email, contact address, identity proof, mobile number, etc). That’s why it is requested to provide accurate information."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Reproduction, copying, imitating, proposal, conversation, or exchange of our assets is prohibited.The user is responsible for each activity that has happened under his/ her record. Moreover, you are also responsible for the classification of log-in credentials associated with any of your records."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "You are solely responsible for any misfortune, results, and troubles which we might precisely or in an indirect way carry or suffer due to unapproved workout led by you, as explained earlier, and might obtain illegal or mutual risk."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "We do not use, screen, pre-screen, or record any activity which is published by users on different open, focused websites such as online journal comments, blog entries, public entries, etc."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "It is illegal to use any offensive, debilitating, harmful, tapping, degrading, false, obtrusive, racist, or covers any type of indicative, inappropriate, and explicit language."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Impersonating any individual or material, including employees or negotiators of JR Compliance."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "We do not accept any obligation of any material published by you or third parties customers from our website."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "We do not accept unauthorized use of our website, including a collection of usernames, email addresses of users for the purpose of sending unsolicited emails, creating users’ accounts, and obtaining users’ passwords by using automated means, and for pretentious activities."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Use of the site for advertising or to offer sales/ services is restricted."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Unauthorized framing of or linking of the website is prohibited."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Using our support service or submission of inaccurate reports of false or abuse is prohibited."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "We do not accept the engagement of any individual in any automated use of the system, such as data mining, or using scripts to comment or message, robots, similar data gathering, and extraction tools."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Interfering, disrupting, or creating an undue burden on the website, networks, and other services associated with the website is restricted."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Selling or transfer of your profile is prohibited."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Use of any information provided on the site to abuse, harass or harm other individuals."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Use of the site/ content in an effort to compete with us or to generate revenue or commercial interest is prohibited."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Attempt to bypass any measure of the site design to prohibit or restrict access to the site or its portion is restricted."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "We do not accept deletion of any copyright or proprietary rights notice from content."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Copying or adapting site’s software, including but not limited to Flash, JavaScript, HTML, PHP, and other codes."
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "title": "Completion of the Task",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Task completion timelines are completely estimated due to dependent externalities on the part of the government departments and third-party merchants such as payment gateways, CA, CS, etc."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "JR Compliance would not be responsible for any immediate, backhanded, coincidental, substantial, or model issues, which might be brought by you through the use of our Resources or as a side effect of any development, misfortune, violation, withdrawal, loss of access or downtown, to the appropriate limits of obligation laws that apply."
              }
            ]
          }
        ]
      },
      {
        "title": "Refund and Cancellation Policy",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "JR Compliance does not refund the payment which has been made to avail of our service neither we provide any discount exclusion in case of termination or non-execution of administration by us. However, there may be some cases where we may do refunds based on case to case basis for any refund-related queries please email us “admin@jrcompliance.com”."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Moreover, in case of no satisfactory response by the clients, including non-submission of documents after on-boarding the project JR Compliance holds the complete authority to nullify the on-boarded project. However, if clients wants to go forward with the project in future, they are liable to pay 50% of the amount of obtaining certification."
              }
            ]
          }
        ]
      },
      {
        "title": "Links to Other Websites",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Our Service may contain links to third-party websites or services that are not owned or controlled by the Company."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Company has no control over and assumes no responsibility for the content, privacy policies, or practices of any third-party websites or services. You further acknowledge and agree that the Company shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods, or services available on or through any such web sites or services."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "We strongly advise you to read the terms and conditions and privacy policies of any third-party websites or services that you visit."
              }
            ]
          }
        ]
      },
      {
        "title": "Termination",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "We may terminate or suspend your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if You breach these Terms and Conditions."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Upon termination, Your right to use the Service will cease immediately. Moreover, you are prohibited to create or register yourself under your name, fake name, or borrowed name, including the name of a third party (even if you might act on the behalf of the third party)."
              }
            ]
          }
        ]
      },
      {
        "title": "Limitation of Liability",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "To the maximum extent permitted by applicable law, in no event shall the Company or its Directors, employees, or agents be liable for any special, incidental, indirect, or consequential damages whatsoever (including, but not limited to, damages for loss of profits, loss of data, or other information, for business interruption, for personal injury, loss of privacy arising out of or in any way related to the use of or inability to use the Service, third-party software and/ or third-party hardware used with the Service, or otherwise in connection with any provision of this Terms), even if the Company or any supplier has been advised of the possibility of such damages and even if the remedy fails of its essential purpose."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Some states do not allow the exclusion of implied warranties or limitation of liability for incidental or consequential damages, which means that some of the above limitations may not apply. In these states, each party's liability will be limited to the greatest extent permitted by law."
              }
            ]
          }
        ]
      },
      {
        "title": "Indemnification",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "You are agreeing to defend and indemnify, and hold us harmless from and against any loss, damage, liability, claim, or demand made by third parties, including reasonable attorneys fees and expenses arising directly or indirectly of,"
              }
            ]
          },
          {
            "type": "list",
            "format": "unordered",
            "children": [
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Use of website"
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Infringement of Terms and Conditions"
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Any violation of your representations and warranties mentioned in these Terms and Conditions"
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Your breach of any rights of a third party including but not limited to intellectual property rights"
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Any harmful act towards other site users with whom you have connected through the site."
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "title": "User Data",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "We will maintain certain data which you transmit to the site and data relating to the site for the purpose of site management. However, we perform regular routine backups of your data and you are exclusively responsible for all the data transmission and activities which are untaken by you."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "You are agreeing that we would not be responsible or held liable for any loss or corruption of any such data and hereby relinquish any right of legal action against us arising out of any loss or corruption of such data."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The information submited in Giveaway, Lucky draw, and Contest organized by JR Compliance would be treated as sole property of us and the provided data can be used in whatsoever manner. To be noted, the winner of Giveaway, Lucky draw, and Contest will be decided by JR Compliance and our decison will be considered as final, without any discrepancy and no legal action can be taken against us."
              }
            ]
          }
        ]
      },
      {
        "title": "The License of Your Uploaded Content",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "By uploading any content or submitting any material to us, you are permitting us a perpetual, royalty-free, unaltered, completely paid, and non-exclusive right to copy, reproduce, modify, publish, sell, resell, retitle, archive, publicly display/ perform, translate, transmit, extract (completely or partially), adapt, translate, and create derivative work."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "It applies to the use of content or material in any form, media, technology, contemporary known and subsequently developed, including our use of your name, company name, franchise name, as applicable along with any trademarks, service marks, trade names, logos, personal or commercial images you will provide."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Additionally, we do not own any of Your Contributions. Thus, you have complete ownership of your Contributions, intellectual proprietary rights, and other proprietary rights. You are responsible for your Contributions to the site and you have exclusively exonerated us from all responsibilities and any legal action against us from the use of your Contribution."
              }
            ]
          }
        ]
      },
      {
        "title": "Modifications and Interruptions",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "JR Compliance have the exclusive right to modify, amend, expire or remove any of the contents mentioned on the site including but not limited to any offers or discounts provided. The Company has the sole discretion to modify or discontinue complete or a part of its website without any prior reason and notice to its users and beneficiaries."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Moreover, at times when our website is under maintenance due to some technical modifications which may include software or hardware updates, there might be a situation where our website may not be functioning properly causing delay, interruptions, errors, etc. and may not be available round the clock."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "However, any offer given to you on behalf of any third party, JR Compliance has the authority to expire or remove such offers or benefits at any given time and without any prior notice. In case there is non-completion of the offer by the third party, JR Compliance will not be responsible to any user to provide such benefits or offers, it is solely the responsibility of the third party to complete such offers or benefits provided."
              }
            ]
          }
        ]
      },
      {
        "title": "Corrections",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "This site might include typographic errors, inaccuracies, or omissions, including pricing, descriptions, and other information. Thus, we reserve the right to correct errors, omissions, or inaccuracies, including modifying or updating the information regardless of time, without prior notice."
              }
            ]
          }
        ]
      },
      {
        "title": "Electronic Communications, Transactions, and Signature",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "By visiting the site, sending us emails, or completing online forms, you are agreeing to constitute an online communication with us, including permitting to receive communications electronically. Moreover, you are agreeing that all the agreements, notices, disclosures, and other communications that we provide you through email are and on the website, satisfy that requirement that such communication is in writing."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "HEREBY YOU ARE AGREEING TO THE USE OF ELECTRONIC SIGNATURES, CONTRACTS, ORDERS, AND OTHER RECORDS, AND TO ELECTRONIC DELIVERY OF NOTICES, POLICIES, AND RECORDS OF TRANSACTIONS INITIATED OR COMPLETED BY US OR THROUGH THE SITE.",
                "bold": true
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Moreover, you suspend any right or requirement under any laws, regulations, ordinance, statutes, and any law under any jurisdiction for the submission, retention, delivery, or signature of non-electronic records, or payments, or to grant credits by any means, except electronic."
              }
            ]
          }
        ]
      },
      {
        "title": "Governing Law",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The laws of the Country, excluding its conflicts of law rules, shall govern this Term and your use of the Service. Your use of the Application may also be subject to other local, state, national, or international laws."
              }
            ]
          }
        ]
      },
      {
        "title": "Disputes Resolution",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "If you have any concern or dispute about the Service, you are agreeing to first try to resolve the dispute informally by contacting the Company."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Contact us on,"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Email: support@jrcompliance.com",
                "bold": true
              }
            ]
          }
        ]
      },
      {
        "title": "Overseeing Laws",
        "body": [
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "All the information or content on our website is based on Indian laws and regulations. Moreover, we understand that the laws and regulations of each state and country are different. Therefore, you are agreeing to the rules and regulations of India."
              }
            ]
          }
        ]
      }
    ],
    "seo": {
      "title": "Terms and Conditions | JR Compliance",
      "description": "These Terms and Conditions govern the use of JR Compliance services and establish the rights and obligations of all users.",
      "robots": "index,follow",
      "noIndex": false
    }
  },
  {
    "slug": "purchase-and-billing",
    "eyebrow": "Policies & terms",
    "title": "Purchase and Billing",
    "introduction": [],
    "sections": [
      {
        "title": "General Term and Conditions of purchase « Services »",
        "body": [
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "1. Scope",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "These General Terms and Conditions of the Provision of Services (hereafter referred to as \"these Conditions\") are applied to each purchase order from "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE AND TESTING LABS",
                "bold": true
              },
              {
                "type": "text",
                "text": " with its registered office at K8, Sector 3, Bhawana Industrial Area, Delhi - 110034 (India) (hereafter referred to as \""
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": "'') accepted by the Client and each quote issued by the Service Provider accepted, i.e., "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " (henceforth referred to as \"the Order''), by virtue of which the Service Provider performs particular work and/or services (hereafter referred to as “Services'') for Client, prepares and submits items to "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " (technical, computing, analyses, examinations, or others) (the “Deliverables'') in conformance with the specifications which the Parties might have defined. The Services may be tangible and/or intellectual. These Conditions are prone to change and only govern the Orders issued during their application period."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The execution or the outset of the execution of the Service by the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " shall constitute acceptance of these Terms and Conditions by the Client when signing or returning the approved Order."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "As the relations between the Parties are controlled by the Order and these Conditions, under no situations shall the general terms and conditions or other documents of the Service Provider, notwithstanding of the medium, be considered to be applicable and binding on Client."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "2. Execution of the Services",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "2.1 Nature of the Service Provider Obligations"
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Service Provider obligation is a performance obligation concerning, particularly, the Services, the handover of the Deliverables, their quality, their volume, and their lead-time. Adhering with the deadlines by the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " constitutes a fundamental condition without which "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " would not have entered into a contract with the Client. The Client accepts to use all resources in certain human, material, and the logistic required to ensure the ideal execution of the Order."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "2.2 Duty to inform, advise and warn"
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " is responsible to perform the general duty to inform, advise and warn with regard to Client and in this respect responsible in particular to:"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- Contribute to the requirements and specifics analysis of the Client by requesting, whensoever necessary, all information and/or documents required to completely understand them;"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- Promptly notify all omissions, errors, contradictions, or inaccuracies, recognized by an expert in the field, perceive in the items or instructions given by the Service Provider and which might stave off the contractual requirements from being achieved;"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- Notify the Client of the progress of the Services and inform the company, promptly and in writing, concerning the consequences, particularly, technical and financial, of all new requests or choices made by "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ";"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- Notify Client of any issues experienced in performing the Services and submit proposals to resolve them. The "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " shall only be able to implement these proposals subsequently to obtain the written agreement with the Client."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- In case of defects, errors, or omissions which may be observed in the forwarded information or documents, "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " must be immediately informed, and confirm it in writing;"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- Apprise Client of all directives, laws, and regulations regarding its Service."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- Notify the Client of anything which might affect the use of the Service by Client or a third party."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Client shall not invoke an absence of information when it could have been acquired by requesting it. In this respect, it assures that it has all the skills and human, material, financial and informative resources required for the ideal execution of the Service. The Client shall notify "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " in writing of any condition which may imperil or affect the satisfactory execution of the Order, particularly in the event of insolvency proceedings affecting its company, winding up or ceasing trading either partly or completely."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "2.3 Resources made available by Service Provider"
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "All rights not expressly granted herein are retained by "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " and/or its grantors. Under no circumstances may the Client claim intellectual property right concerning an item provided or deriving from an item provided by "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": "."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Service Provider and its grantors reserve all of the property rights, particularly intellectual property rights, with respect to the items provided and their derivatives. The Service Provider and its grantors shall remain owners, in an unrestricted manner, of all the items, information, data, technical files, specifications, tools, and documents provided within the framework of the Order. If Client makes equipment or goods available to the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", the latter undertakes, at its expenditure and under its responsibility, to:"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- use them in a way which abides by and respects the obligations of these Conditions;"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- treat them cautiously and return them in the same condition in which they were delivered, the latter being consider delivered detect if no reservations were made by the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " upon delivery;"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- affix any signage enabling these items to be recognized as the property of "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ";"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- said equipment or goods once the Services have been executed and/or upon request must be returned."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "If all or part of the items made available to the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " are impaired or demolish because of its fault or lack of care (with this also applicable to any sub-contractors used), the Client takes responsibility at the discretion of "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", to replace said items to their normal condition or replace them with equipment or goods of alike quality or pay "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " an amount corresponding to their market price. This provision shall under no condition be deemed to be a penalty clause."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "2.4 Requests for changes",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "If Client might request additional services, verbal or in writing, which might materially change the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE’s",
                "bold": true
              },
              {
                "type": "text",
                "text": " obligations by adding or eliminating elements (“Request for Change”). The Client shall reply in written form to this Request for Change within an appropriate time period which must not exceed five (5) working days followed by receipt of the request."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The response from the Client must include a replica of the Request for Change with a report about the availability of the personnel, the resources of the Client, the impact on the schedule, and, if applicable, any extra costs required to carry out the Service. If Client wishes to make a Request for Change, Client must notify the Service Provider in written form. This document shall constitute acceptance on the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE’s",
                "bold": true
              },
              {
                "type": "text",
                "text": " part of this Request for Change based on the terms established in the response of the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " (or the manner in which the Parties have reached an agreement in written form)."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "2.5 Corrections",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "At the request of "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", the Client shall make all the corrections or improvements required: (i) for the Service execution, (ii) for the possible Service integration, (iii) to adapt the Service to a specific medium, (iv) to make sure that the Service operates ideally, (v) for the delivery of a Service of appropriate quality (vi) for compliance with the Order, specifications, technical files or all other changes which are not a Request for Change. These corrections are deemed to be part of the Service and are not, under any conditions, extra services. If the Client refuses or is unable to make the required Changes, the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " might cancel the Order and/or make these Changes itself or entrust a third party to make them at the expenditure of the Client."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "2.6 Title of ownership and risk",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Title of ownership of the Service shall pass as it is performed."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Risk shall pass to Client upon acceptance of the Services."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "3. Acceptance",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Client must remedy the faults within a period fixed by "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ". The Service Provider shall then have 10 working days prior to receiving the corrected version to signify its acceptance or the cause for its refusal."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " reserves the right to refuse all or part of the Services in the event of non-conformance with the specifications, technical files, and/or the Order."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "If the Client is not able or unwilling to correct the issue, "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " might, in the exercise of its unconstrained discretion and at the expenditure of the Client, correct or the Service will be corrected by a third party. Should this prove necessary, this third party shall then become the co-author of the Service. Should Client commence to use the Deliverables or pay all or part of the Price of the Services this shall not constitute reception or acceptance of the Service."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "4. Ownership and Granting Rights",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "4.1 Generalities",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "With this, the Client accepts that the Service and all the work carried out in regard to preparing the Service are considered as a commissioned work created within the framework of a mutual collaboration, and that, consequently, the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " shall be the owner of each related rights and titles, including but not limited to, all copyright, related rights, derivative rights, patents, trademarks, designs and models, production secrets and other property rights."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "In all cases and even if the Service is not considered to be a commissioned work or a collective work, the Client grants and transfers to the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " and its successors all copyright, related rights, derivative rights, patents, designs and models, production secrets and other property rights linked to this Service."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Client hereby grants to the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " all of the rights attached to the Service (including but not limited to: drawings, sketches, design, still and/or animated images, texts, objects, textures, computer programs, engines, management tools, navigation systems, architecture, plans and tree structures, source codes, object codes, logs, preparatory design documents, technical documentation used to design and execute the Service, organization charts, algorithms) for all formats, uses, forms or media, both known and unknown as of today."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The rights granted concerning the Service and each item of which it is comprised, all replicates or copies, all secondary and derivative uses, permanently or temporarily, completely or partially, whether against payment or free of charge, regardless of the deliberative purpose, for all process and/or media even if not foresee or not predict in the Order or in these Conditions, for all formats, forms, and definitions, in any language or multilingual, for all the uses referred to hereunder making it possible to communicate it/them to the public in a direct or indirect manner, in private places and/or locations attainable by the public (e.g. school network)."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Client, therefore, grants the intellectual property rights, transferable and sublicensable (literary and artistic property, copyright, industrial property right, rights related to copyright, in particular in its capacity as author, producer, performer, publisher), production secrets, and other property rights attached to the Service on an exclusive basis and for the whole world (hereinafter referred to as “Territory”), for the legal duration of protection of the copyright granted or the duration which shall be granted by the Indian Intellectual Property Code (hereinafter referred to as “Duration”). This act of granting covers, in particular, for each of the above-mentioned rights, the rights concerning distribution, production, reproduction, performance, and all of the adaptation rights making it possible for each of these reproductions, performances, adaptations, be they whole or partial, separately, or within the framework of all products (robotic or not) and/ or service, related or not to any other product and/or service, in particular, to:"
              }
            ]
          },
          {
            "type": "list",
            "format": "unordered",
            "children": [
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "sell, market, give, rent out, exchange or have sold, have marketed, have rented out, directly or indirectly to all types of public, distribute or have distributed,"
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "publish, disseminate, or have published, disseminated,"
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "license or sublicense,"
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "promote, market, or have promoted and marketed by any process and in any network."
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "Particularly through the following distribution networks:"
                  }
                ]
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- exclusively through:",
                "bold": true
              }
            ]
          },
          {
            "type": "list",
            "format": "unordered",
            "children": [
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "wholesalers, retailers, distributors…,"
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "sale through integrators (OEM),"
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "tied selling (robot, computer, smartphone, tablet, machine,…)"
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "direct sales (telesales or door-to-door sales, interactive kiosk, online sales, streaming, mail order, telephony…) rental, loans, and exchanges,"
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "all techniques making it possible to transfer free of charge or not the property defined herein in particular within the framework of competitions, lotteries, donations, or for advertising or promotional purposes,"
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "schools, universities, laboratories,"
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "all other networks referred to or not in the Order.  (Hereafter referred to together as \"Network(s)\")"
                  }
                ]
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "4.2 Ownership",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Client shall not hold any title or right of ownership regarding the Service."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "4.3 Pre-existing technology(ies)",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Parties understood that the JR COMPLIANCE shall remain the owner of all already existing technology(ies). Each item falling within the framework of the Service and not identified in an appendix to the Order as a Pre-Existing Technology are governed by articles 4.1 to 4.5 and thus, not considered as Existing Technologies."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Without prejudice to the foregoing, it is agreed by them that the Pre-Existing Technology(ies) are 2 granted to Client charge-free, for the Duration, the Territory, the media, and intended uses stated in this article. This granting of rights suggests the granting of the rights of Reproduction, Performance, and Adaptation mentioned above in addition to sublicensing rights. The previously mentioned rights are transferable, granted on a non-exclusive basis, and are subject to the same guarantees."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "4.4 Validation/Execution of documents"
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Client shall cooperate with the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", at the expenditure of Client, to procure, apply and register all patents, drawings and models, trademarks, and any other protection, attestation, and/or property rights associated with the Service. If required and should it prove possible, the Client shall commission the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " which might make, for itself in the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE’s",
                "bold": true
              },
              {
                "type": "text",
                "text": " name or in its own name, all applicable to file, search and register patents, trademarks, designs, and models or any other form of protection, certificate and/or property rights in respect to the Service. The Client shall cooperate with "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", at the expenditure of the latter, to avail of the benefit of "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", any tax credits, any financial aid, and/or public or private grants in respect to the production, design and publishing of the Service. If required and as far as possible, the Client commissions the JR COMPLIANCE, which might make, for itself in the"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE’s",
                "bold": true
              },
              {
                "type": "text",
                "text": " name or in its own name, all applications in this respect. The Client is aware that all of the sums collected in this manner shall remain permanently forfeited to Client. The Client is aware that all of the sums collected in this manner shall remain irreversibly forfeited to the Service. The"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " guarantees having been approved by the (Indian Ministry of Higher Education and Research) in respect of (R&D Tax Credit) for the period covered by this agreement."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "5. Guarantees",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "5.1 Quality",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Client, as a specialist in its field, must provide Services that are professional and in compliance with the finest practices and standards in the profession."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Client guarantees that the Service is free from any fault and that it will operate in conformance with the Order, the technical files, and any specifications provided."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "5.2 Compliance",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Client guarantees that the Services are performed as per all the laws and regulations applicable regarding employment law, taxation law, patent law, trademark rights, copyright, and other intellectual property rights and including health, safety, and protection of the environment."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "5.3 Insurance",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Client guarantees that it has taken out an insurance policy - and that it shall ensure the said policy remains valid for the appropriate period - covering the risks of liability, in respect to "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " and/or third parties, for damage of each type: bodily injury, property damage, and consequential loss, consecutive or not, caused in regard to or during the process of performing the Services. The Client takes the responsibility to provide an annual basis and without being requested to do so a replica of its professional indemnity insurance certificate and payment proof of the latest insurance premium due by the Client. Without this restricted legal and contractual liability of the Client, the latter takes the responsibility to take out insurance covering all the items made available to it and all items enabling it to ensure the consistency of its activity and, in particular, all the goods it requires for the Service execution."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "6. Liability",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "6.1 The Client is responsible to "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " and, if applicable, to third parties, regarding any non-performance, poor execution, and/or delay in completing the Order and the resulting damage."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Additionally, the Client shall be liable for all harm caused to a third party, within the framework of the Service execution because of its act or the act of its employees, including the goods placed in its custody. Consequently, the Client shall not hold"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " responsible for all claims made and legal action taken by third parties. The Client accepts to assist and protect "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " against all complaints, legal action, claims, writs and court proceedings, court rulings, and to indemnify, reimburse and protect "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " at the same time as they occur, in respect of all damages, losses, liability, costs, expenses, and expenditure (solicitor, bailiff…) which may result, in particular, from"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- All use, distribution, reproduction, the performance of the Service;"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- The exercise or the violation of a provision of the Agreement by the Service Provider;"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- A violation of intellectual or industrial property rights."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "In the event of actual or claimed infringement, if the claim, action or complaint is made or is liable to be made, the Client must, at its expense and following the choice of "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", (i) obtain, for Client, the right to constantly use the concerned Services, or (ii) alter them in order to eliminate any infringing item, or (iii) replace them with similar Services with equivalent functionalities which do not constitute an infringement."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Each of the Parties undertakes to instantly inform the other Party in written form and keep it notify regarding third parties’ actions in progress in addition to the developments which occur."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Parties undertake to use all the means in their possession in order to ensure a joint defense during any dispute and to protect and defend the rights they hold within the framework of these Terms and Conditions or the applicable laws and regulations. Each of the Parties may, if required, instigate legal proceedings against a third party, after notifying the other Party. However, the Client might not bring to an end any claim, action, proceedings, dispute, arbitration, regarding the Service without the prior written agreement of "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": "."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "7. Confidentiality",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The term “Confidential Information” means all or part of the information as of now are exhaustively defined hereby which could come to the knowledge of or be disclosed by one Party to the other Party (verbal or in writing) during the Order execution:"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- All information, data, and analysis related to research, products, services, clients, suppliers, shareholders, investors, employees, co contractors, partners, markets;"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- All financial, accounting, taxation, social, and/or legal data;"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- All marketing and advertising documents, product sheets;"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- All the objects, textures, equipment, sounds, still or animated images, texts, software, architectures, tree structures, source codes, object codes, designs, creation, technical documentation used to design and create, developments, inventions liable to be patented, patents, sketches, rough outlines, prototypes, specifications, designs and models, databases, computer files, trademarks, names of products and services, graphs, techniques, procedures, know-how, machines, devices, tools, data;"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- The Order, the related negotiations and the existence of a potential business relationship between the Parties; - all information exchanged between the Parties;"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- All information, material, and/or documents to which a Party might have had access during a visit, working meeting, execution of services, presentations, etc."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Confidential Information must not, under any condition, be revealed to any third party or any employee of the Receiving Party not necessarily to be aware of it."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Each Party shall take all the required steps to steer clear of any dissemination of the Confidential Information. For this purpose, the Parties take responsibility to ensure that this Confidential Information is kept in a strictly confidential manner and is treated with the equivalent degree of protection which they give to their own confidential information and ensure that it is only communicated to the members of their appropriate personnel who necessarily must know this information and that it is only used for the purposes of executing the Order."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "8. Price-Terms of Payment",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "8.1 Price",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "In consideration for the ideal Services execution and the granting of the related rights, the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " shall receive a payment in the form of an inclusive financial compensation."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The expenses incurred due to unforeseen trips requested by Client to the Service Provider within the framework of the Services execution shall be the subject of a special agreement between the Parties. These expenses shall only be reimbursed if receipts and/or supporting documents are provided and if prior approval was given."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "8.2 Taxes",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The prices due are net of GST, taxes on the turnover, or similar taxes."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Parties agree to pay GST, all taxes on the turnover, or all comparable taxes payable in the application of the national legislation in addition to the price mentioned (including all late-payment interest, penalties, or related additional amounts)."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "When a taxation agreement specifies a reduced rate or exemption from withholding tax, the Client takes responsibility to provide, as immediately as possible, and before any payment, all the supporting documents enabling the application of this reduced rate or this exemption. In the event of these supporting documents not provided by the Client to "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " might choose to a) delay the Services until the appropriate documents are provided without it having to pay any late-payment interest, or b) pay the concerned invoices while withholding the tax at the rate mentioned in the agreement and paid by the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": "."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "8.3 Invoicing",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Unless otherwise agreed between the Parties in the Order, an invoice shall be issued on the date of reception of the Services. The invoice must include the Order Number given by Client to the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " or, failing to which, the reference of the estimate issued by the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " accepted by the Client."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "8.4 Payment",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Unless otherwise agreed in the Order, each invoice shall be payable by bank transfer 45 days after the end of the month during which the invoice is received."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "In the event of payment delay, the Client might invoice late-payment interest at a rate equivalent to three (3) times the legal interest rate for all of the amounts not paid by the due date and an amount of at Least FIVE Thousand (5000) INR corresponding to debt recovery costs or any other cost as an when required per actuals basis. The period taken into consideration for calculating this interest is the duration between the contractual date of payment and the effective date of payment."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "9. Labour Law",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "9.1 Personnel of the Client",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Client shall be completely and solely responsible for its employees to perform the assigned Services. The Client is the sole Party authorized to issue orders and instructions."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "All the members of the personnel assigned by the Client to carry out the Services shall remain, at all times, the employees of the Client in respect to whom the latter assumes all the obligations as an employer for said employees. They shall remain completely independent and shall not be considered as employees of "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": "."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Client exclusively recruits, manages, and pays the members of its personnel carrying out the Services. It directly ensures, through its representative, by the means, it deems appropriate and under its exclusive responsibility, the supervision, management, discipline, and safety of said personnel."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Client takes responsibility to ensure its personnel respects the safety instructions applied to the location in which they are tasked with conducting the Services and takes responsibility for this purpose to communicate to it all necessary instructions. The Client takes responsibility to inform"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " in advance and in written form regarding any change in terms of the members of its personnel assigned to perform the Services."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "10.Sub-contracting",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Client shall not subcontract the execution of complete or partial Service without having received the express authorization of "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " in written form. In the event of sub-contracting, the Client takes responsibility to ensure that all the rights regarding the work of the sub-contractor are granted to it and that it, in return, reverses these rights to"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " within the framework of granting rights."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Client accepts to provide all the assurances needed by all laws that are applicable to its employees, agents, and the third parties it uses for the Service execution. The Client takes responsibility to assist and protect"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " against all complaints, legal action, claims, writs, court-ordered proceedings, and court rulings, and to indemnify, reimburse and protect"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " from all damages, losses, liability, costs, and expenditure (solicitor, bailiff…) which may occur due to its employees, agents and/or their families."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "11. Non-sollicitation, Advertising"
              }
            ],
            "level": 3
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "11.1 Non-sollicitation"
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Client takes responsibility not to poach or take on any "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " employee, in any condition whatsoever, to work for it or for any other company in which it has a shareholding during the time period of twelve (12) months with effect from the date of the end of the Service, except if it procures the prior written agreement of "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": "."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "11.2 Advertising"
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Unless it has a prior express, and written authorization, the Client is not permitted to use the “"
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": "” or “"
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE AND TESTING LABS",
                "bold": true
              },
              {
                "type": "text",
                "text": "” names and the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " logo. If authorization is given to do so, the use must be limited with the motive of Service execution and during the mentioned time limits."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "12. Termination"
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The cases of termination below-mentioned shall not affect the foreseen granting and transferring of rights with these remaining forfeited to "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": "."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "12.1 Termination for convenience"
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Client might cease the Order by operation of law at all times by issuing a notice of thirty (30) calendar days notified by a registered letter with receipt acknowledgment. In such an event Client must pay the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " for the executed Deliverables, finalized, delivered, and approved by"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " on the termination date."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "12.2 Termination due to non-fulfillment of contractual obligations"
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "In the event of failure on the Party’s part to fulfill its contractual obligations, not remedied within the duration of fifteen (15) calendar days with effect from notification by registered letter with receipt acknowledgment going to be neglected, the other Party might nullify the Order by operation of law without prejudice to any damages which the Party canceling the Order might claim from the Party at fault."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "12.3 Termination due to non-acceptance"
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "If the Service is rejected by Client because of a quality issue or a major deviation in respect to the technical file and/or the Order, or because the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " is more than five (5) days late in Service execution and this delay cannot be attributed to "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " might then instantly cancel the Order by sending written notification to the Client. In this case, no sum shall be due for the Services not executed, not approved, and/or which cannot be used."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "12.4 Termination on objective grounds"
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "A Party might cease the Order by operation of law with instant effect in the event of insolvency protection, administration, or court-ordered liquidation in regard to the other Party subject to the statutory provisions in force. In the event of voluntary cessation of trading of the Client or the Client being bought by a company competing with "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " may cancel the Order by operation of law."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "12.5 Continued validity of the provisions"
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The provisions of articles 4, 5, 6, 7, 12.5, and 13 of these Conditions shall remain in force upon the expiry or the termination of the Order."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "13. General provisions",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "13.1 Governing Law"
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Order, the manner in which it is prepared and its execution, shall be governed by Indian law, excluding its conflict of laws rules."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "13.2 Conciliation and jurisdiction"
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "If the Parties fail to reach an agreement within a duration of a month, all disputes resulting from or in relation to the Order or the violations referred to hereunder shall be submitted to the exclusive jurisdiction of the Indian Laws."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "13.3 Force majeure",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Neither of the Parties shall be held liable in regard to any non-performance of its obligations stipulated in the Order as a result of an event of force majeure as defined by the law and case law of the Indian courts. The Client shall nevertheless notify "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE,",
                "bold": true
              },
              {
                "type": "text",
                "text": " in written form, immediately, and no later than five (5) calendar days after this event occurs. It must also notify "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " of the means which it intends to use in order to restrict the effects of this event on its obligations."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "However, should the duration of this event exceed thirty (30) calendar days, the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " shall be entitled to cease the Order completely or partially."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "13.4 Entire Agreement",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The provisions of the Order contain the complete agreement between the Parties and replace all proposals or communications, written or verbal, between the Parties regarding the content of the Order."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "13.5 Severability"
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "If any provision of the Order becomes invalid or otherwise unenforceable, the validity and enforceability of the other provisions of the Order shall not be affected. In the event of a clause of the Order being deemed invalid and void by any court whatsoever, the Parties take responsibility to come together in order to replace it with a legally valid clause having the same effects."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "13.6 Non-waiver"
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The omission or the failure of one of the Parties to enforce any clause or right as a result of the Order shall not constitute a precedent, novation, or a waiver in respect to the future enforcement of any clause or right because of the Order, or failure to respect its clauses."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "13.7 Independence of the Parties",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Parties shall fulfill their contractual obligations in an absolutely independent manner. No part of these Conditions shall be interpreted as creating a relationship of employer/employee, a EIG (Economic Interest Group or any Relevant Economic Relations ), or a joint venture between the Parties. No Party shall contract any obligation in the name of the other Party."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "13.8 Successors and Subsidiaries"
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "These Conditions are drawn up for the attention of the Parties and the successors and assignees of "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": "."
              }
            ]
          }
        ]
      },
      {
        "title": "General Terms and Conditions of Purchase \"Products\"",
        "body": [
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "1. Scope"
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "1.1 ",
                "bold": true
              },
              {
                "type": "text",
                "text": "These terms and conditions of purchase (hereafter referred to as \"these Terms\") shall be applicable to each purchase order (from now on referred to as \"the Order\") from "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE AND TESTING LABS",
                "bold": true
              },
              {
                "type": "text",
                "text": " (from this time on referred to as \""
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": "\") and accepted by the Client, pursuant to which the Supplier delivers products (from now referred to as \"the Products\") to "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ". These Terms are likely to modify and shall only govern the Orders issued during their period of applicability."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "1.2",
                "bold": true
              },
              {
                "type": "text",
                "text": " The signature or return of a replica of the Order approved by the Supplier, the delivery made in according to the Order, shall be regarded as an acceptance of the Order and of these Terms by the Supplier."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "1.3",
                "bold": true
              },
              {
                "type": "text",
                "text": " Under no condition, the Supplier's general terms or any other document issued by Supplier, be imposed on the Customer or applied to the Order."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "In case of a discrepancy between these Terms and the Incoterm mentioned in the Order, these Terms shall exist. If no Incoterm is mentioned on the Order, the Order shall be completely governed by these Terms."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "2. Delivery"
              }
            ],
            "level": 3
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "2.1 Lead times",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "2.1.1 The lead times are mentioned on the Order.",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Supplier shall inform "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " of any stoppage in the manufacturing of a Product, within 24 hours, by registered letter with notice of receipt, as well as by email. Such a stoppage cannot be implemented without a transition duration of 6 months following said notification to "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ". In such a case, and even if the same product cannot be delivered by another supplier, the Supplier shall provide "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " with the most appropriate alternate solution. If not, "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " has the right to claim damages, without prejudice to any other legal rights it might have. If for any cause, the Supplier anticipates challenges to comply with the delivery schedule, it shall so inform "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " in written form within 24 hours following the time it became aware of the challenges encountered and provide the information and causes of such challenges(ies), the action taken to correct the problem, and the planned delivery date. Such notification shall have no effect on "
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE's",
                "bold": true
              },
              {
                "type": "text",
                "text": " rights resulting from the delay on the Supplier's part."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "2.1.2",
                "bold": true
              },
              {
                "type": "text",
                "text": " If the Supplier does not conform with the lead times of the Products, "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " shall be entitled to claim liquidated damages without having to send a formal notice."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "2.1.3",
                "bold": true
              },
              {
                "type": "text",
                "text": " Unless provided otherwise in the Order, the liquidated damages applied in case of the Supplier's delay will be equal to 2% of the Order amount per week or part of a week of delay, with a cap of 10% of the Order amount."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "2.1.4",
                "bold": true
              },
              {
                "type": "text",
                "text": " Liquidated damages shall be applied without prejudice to any legal rights that "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " might have as a result of such delay. Liquidated damages shall be invoiced and might be claimed as soon as they are due."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "2.2 Delivery and identification of the Products",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "2.2.1",
                "bold": true
              },
              {
                "type": "text",
                "text": " All Products will be delivered according to the Incoterm 2010 (ICC India) mentioned in the Order and at the place mentioned in the Order."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The packaging, loading, and bracing for Products transportation and spare parts will be made by the Supplier, at its expense, and under its responsibility. The packaging shall comply with the Supplier's requirements and with the applicable laws and regulations. All packaging must provide appropriate protection against shipping and palletization risks for air, sea, or road transportation. Each delivery shall be accompanied by a delivery note that must clearly state the Supplier's references of the Products delivered; the quantities of Products delivered and "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " Order number."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Supplier shall not modify the specifications or shape of the Product without"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE's",
                "bold": true
              },
              {
                "type": "text",
                "text": " written consent."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "2.2.2",
                "bold": true
              },
              {
                "type": "text",
                "text": " If the Products are delivered in excess, "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " is not liable to pay for the excess and the excess delivered Products, but it shall remain at Supplier's risks. "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " holds the right, either to ship the Products in excess to Supplier, at Supplier's risks or to request that Supplier collects the Products in excess, at its own expense."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "2.2.3",
                "bold": true
              },
              {
                "type": "text",
                "text": " In case of incomplete delivery, "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " might, at its own discretion, cumulatively or not, (a) obtain a price reduction; (b) obtain the Products reimbursement ; (c) Cease the Order completely or in part; (d) suspend the Order for a duration of 60 business days maximum ; (e) return or destroy the Products at Supplier's expense and obtain their reimbursement instantly ; (f) request a new delivery on the basis of the method of transportation chosen by the Customer (sea, air,…), the Supplier paying any extra charges ; (g) request the replacement or reconditioning of the rejected Products within the term provided by the Customer, conduct or have their replacement or reconditioning performed by a third party of its choice according to Article 2.3.2. This provision shall not be considered as a penalty clause and shall be applied without prejudice to any claim by"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " for damages or liability."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "2.3 Non-compliance and refusal of delivery",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "2.3.1",
                "bold": true
              },
              {
                "type": "text",
                "text": " If the Products are non-compliant upon their arrival at the delivery location, "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " might refuse them completely or partially. The delivery will then be considered as not having taken place and incomplete. All risks and expenses in regard to these Products shall be borne by the Supplier."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "2.3.2 JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " might proceed to the adjustments mentioned in article 2.2.3 and especially choose to remedy the non-conformance itself and/or have a third party of its choice remedy said non-compliance, at the Supplier's expenses and risks, after sending a notice to rectify the non-compliance to the Supplier by registered letter with seven (7) calendar days prior notice, which remains unanswered. The Supplier must facilitate"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE's",
                "bold": true
              },
              {
                "type": "text",
                "text": " and/or third-party interference under the best terms and conditions and, particularly, provide all tools, drawings, studies, and all other documents already performed and required to produce and/ or procure the Products."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "2.4 Products subject to acceptance",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "2.4.1",
                "bold": true
              },
              {
                "type": "text",
                "text": " If the Order states that the Products shall be tested after their completion and/or delivery at "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", the Products will be deemed accepted once the tests have indicated the compliance of the Products with the requirements stated in the Order."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "2.4.2",
                "bold": true
              },
              {
                "type": "text",
                "text": " If the Order indicates a mutual acceptance procedure, the Parties shall sign the acceptance report upon its completion if they find that the Products conform with the Order. The mutual acceptance report shall be drafted in two (2) replicas."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "2.4.3",
                "bold": true
              },
              {
                "type": "text",
                "text": " The signature by the Parties of the acceptance report without any reserve shall permit the Supplier to bill the Customer for the payment owed for the acceptance. The report signature does not relinquish the application of the guarantees."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "2.4.4",
                "bold": true
              },
              {
                "type": "text",
                "text": " The Supplier shall remedy the non-compliances within the mentioned duration in the acceptance report. In this case, complete or part of the payments owed upon acceptance might be withheld by the Customer until the Parties mutually agree that the Products concerned are compliant with the Order."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "3. Transfer of ownership and transfer of risk",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The ownership of the Products sold to"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " shall be transferred to "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " upon their complete payment. In the case of partial payment or prior payment, the transfer of ownership is divided into the payments made in the first case and instantly in the second case. In derogation of the applicable Incoterm, the Parties agree that the risks in regard to the Product delivery shall be transferred to "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " upon receipt of the Products without reserve. In case the Product ownership was transferred to any other party without "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " physically possessing the Products, the Supplier commits to store the Products separately from its own products and to identify them in order to be able to give them back to"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " if required."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Without prejudice to any other possible action, in case of transformation, assembly, or incorporation of the Products subject to reservation of this ownership clause with other Supplier's or third party's goods, "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " shall be the co-owner of the new goods for a value equivalent to its billed value."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "When the new good or Product is destroyed, damaged, or stolen, the Supplier instantly sells and transfers its rights to compensation and/or compensation to"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", which it might have or have received in accordance with the insurance policies, without being released from its obligations to reimburse"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " in case of difference between the insurance policy payout and the damages suffered by the Customer."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "4. Guarantee",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "4.1",
                "bold": true
              },
              {
                "type": "text",
                "text": " Despite the causes of the failure, subject to its operation or use according to the uses and requirements of the Supplier, the Supplier assures that the material mentioned in the Order for the duration of three (3) years from its date of delivery, against any design, manufacturer, presentation and material disparity."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "This guarantee does not limit the applicability of any criminal and legal laws as per Indian Civil Code. This assures that it shall repair or replace the material (as per "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE's",
                "bold": true
              },
              {
                "type": "text",
                "text": " choice), the manpower, and transportation and the direct and indirect outcome of the failure."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Supplier shall keep in all conditions in respect to an adequate safety stock ready to be shipped upon "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE's",
                "bold": true
              },
              {
                "type": "text",
                "text": " request any replacement or repair, including partial, of a Product due to a fault or failure, shall result in the application of a new warranty period for the certain Product, for the duration equal to the original warranty period, commencing on the date of repair or replacement. This warranty shall be applicable without prejudice to any potential actions. This Supplier warranty does not cover the faults due to normal wear and tear of the Products, from use not compliant with the agreed documentation or"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " and/or its staff negligence. The Supplier agrees to ensure the availability of the Products and their subsystems, components, or spare parts, pursuant to the Specifications, for the duration of thirty (30) years from the date of the Order."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Otherwise, the Supplier shall send to"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", free of charge, all the drawings, specifications, certain tools, documents, and other information, nevertheless of the support, to enable "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " to find a substitute source of production, repair, and/or maintenance for the Products, their sub-systems, components, and spare parts."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "4.2 Dangerous Products",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Supplier assures that the Products do not affect the environment and are not hazardous in accordance with the applicable regulations."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "4.3 Specific warranties"
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Supplier guarantees:"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "4.3.1",
                "bold": true
              },
              {
                "type": "text",
                "text": " That the Products are available and from any operational fault and that they will function according to their documentation and "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE's",
                "bold": true
              },
              {
                "type": "text",
                "text": " needs."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "4.3.2",
                "bold": true
              },
              {
                "type": "text",
                "text": " That the Products delivered conform with the Order, specifications, and applicable documents."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "4.3.3",
                "bold": true
              },
              {
                "type": "text",
                "text": " That the declaration of origin and customs code is compliant and that all the essential certifications for the projected use by "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " have been obtained. It also guarantees the compliance of the product packaging and labeling."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "4.3.4",
                "bold": true
              },
              {
                "type": "text",
                "text": " That the Products use does not need the permission of any third party or the payment of any extra sum in addition to the agreed price."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "4.3.5",
                "bold": true
              },
              {
                "type": "text",
                "text": " That all rights, titles and interests necessary for the complete Order execution are held for the Products."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "4.3.6",
                "bold": true
              },
              {
                "type": "text",
                "text": " That the Products do not breach any law, standard or regulation applicable in labor law, tax law, patent, trademark, copyright and other intellectual property laws as well as health, security, hygiene and environmental law."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "4.3.7",
                "bold": true
              },
              {
                "type": "text",
                "text": " That the Products have not been pledged or placed under a lien and that there is no reservation on ownership or right of retention."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "4.3.8",
                "bold": true
              },
              {
                "type": "text",
                "text": " That, excluding for what may have been agreed with"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", the Product does not need any transformation and/or integration, addition, insertion or publication for its use :"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "(i) of any brand, logo, denomination, name,"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "(ii) of any warning or information,"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "(iii) of any sign, picture, symbol…."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "(Hereafter « Signage »)."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "4.3.9",
                "bold": true
              },
              {
                "type": "text",
                "text": " that, excluding for what may have been agreed with "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", the Product is not regarded as a dual-usage good."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "4.3.10",
                "bold": true
              },
              {
                "type": "text",
                "text": " that, other than for what might have been agreed with"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", the Product shall not be subject to any import or export restriction."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "4.3.11",
                "bold": true
              },
              {
                "type": "text",
                "text": " that the Product is delivered with appropriate and complete documentation and by obeying all instructions, recommendations and other essential information to be used accurately and in the adequate security conditions. This documentation, these instructions and recommendations might need to be in English. The Products which do not meet the prior requirements shall be regarded non-compliant."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "4.3.12",
                "bold": true
              },
              {
                "type": "text",
                "text": " to have the prerequisite authority to enter into the Order."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "5. Price and price adjustment",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "5.1 Price",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Prices of the Products will be provided in the Order and shall, unless otherwise agreed to in written form by "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", including all other taxes."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " shall have the right to subtract all duties and taxes, general social contributions and similar fees from the payments owed to the Supplier pursuant to the Order if the Supplier does not provide "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " with the essential certificates to avail of the exemption from these deductions. The prices agreed by the parties are not negotiable and might not be increased by the Supplier without "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE's",
                "bold": true
              },
              {
                "type": "text",
                "text": " written consent."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "5.2 Payments",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Based on the choice, the Incoterm and the delivery location being defined by the parties, the delivery cost and corresponding customs fees shall be included to the Product price."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The invoices are prepared and sent and a replica is sent to the Customer's Accounting Department to the address mentioned in the Order including following information:"
              }
            ]
          },
          {
            "type": "list",
            "format": "unordered",
            "children": [
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "The invoice number; the delivery note number;"
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "The customer Order number;"
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "The Supplier's Products reference;"
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "The Products quantity delivered;"
                  }
                ]
              },
              {
                "type": "list-item",
                "children": [
                  {
                    "type": "text",
                    "text": "The invoice date."
                  }
                ]
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "All Products payments shall be made in the currency provided in the Order and sent to the Supplier's address mentioned on each invoice. Each invoice shall be due and paid within 45 days preceding the month during which delivery took place or the one during which the Products were accepted, if an acceptance procedure has been followed."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "After this term, and without need for further notice, late payment penalties might be charged at a rate equivalent to three (3) times the legal interest rate in effect at the time the penalty is applied."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Acceptance and/or payment by "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " of Supplier's invoices shall not in any condition be considered as an acceptance of Supplier's terms which might be written at the back of, or be attached to, Supplier's invoices."
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " holds the right to subtract any sum that might be due by Supplier from any sum owed to Supplier. In case of a global price reduction of the raw materials used by the Supplier to manufacture the Products or a reduction of the manufacturing costs, "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " shall be entitled to a proportional depletion of the agreed price by the parties. If the Suppliers provide the same Products to third parties at the more attractive conditions than those agreed with "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", it shall grant similar conditions to "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": "."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "No payment by "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " might release the Supplier from its liability arising due to the Products delivered or the price invoiced, nor might be regarded as a waiver by"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " of any of its rights towards Supplier."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "6. Controls and Tests",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "6.1 JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", assisted by all authorized staff, might conduct control visits at any time period as considered essential at the Product manufacturing locations, during normal business hours, in order to ensure the adequate execution by Supplier of its contractual obligations."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "6.2",
                "bold": true
              },
              {
                "type": "text",
                "text": " The Supplier shall as immediately as possible rectify any fault found in the Products during the above mentioned controls and any fault reported by "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " in respect to their execution."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "6.3",
                "bold": true
              },
              {
                "type": "text",
                "text": " The Parties might test the Products at any time. "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " and any authorized person shall be allowed to observe the Supplier's tests. The Supplier shall provide"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " with the corresponding test reports."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "6.4",
                "bold": true
              },
              {
                "type": "text",
                "text": " If the test’s outcome does not conform with the specifications and the Order, the Supplier shall instantly adopt the essential corrective measures and repeat, at its own expense, the tests under circumstances which shall match the execution period mentioned in the Order."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "6.5",
                "bold": true
              },
              {
                "type": "text",
                "text": " The controls and tests conducted shall not release the Supplier from its liability and shall not not indicate the acceptance of those Products, "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " retaining all its rights and recourse, especially those in the below-mentioned articles."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "7. Liability",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Supplier shall compensate "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", either during or after the performance of the Order, for all material or immaterial damages suffered partially or completely due to non-performance of the Order for any reason attributable to the Supplier, and for any damage or loss, material or immaterial, which is the outcome of the Supplier's acts or omissions, and in the case of death or physical damage caused due to the Supplier. The Supplier's liability shall include its subcontractors', representatives and agents. The before mentioned indemnity includes, if required, all fees and convictions in case of proceedings. The Supplier's staff shall be at any time regarded as the Supplier's representatives and must remain under its administrative and hierarchical control."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Supplier provides consent to provide assistance, defend, indemnify and reimburse "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " for any complaint, proceedings, requests, actions and prosecutions, litigation, damages, penalties, fees and expenses (including reasonable legal fees and expenses), losses or liability which could arise or result due to:"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "(i) The Products ;"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "(ii) Breach of a provision of the Order, a statement, guarantee or agreement from the Supplier;"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "(iii) Exclusion causing direct or indirect damage to "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": "."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "8. Respect of Regulations",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Supplier consents to respect all the applicable laws both in the country of Product origin and the destination country as long as certain country has been communicated to the Supplier."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "In addition, the Supplier provides consent in particular to :"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "(i) proceed, at its expense, to all formalities and obligations implemented by India Regulation and any other directives framed by BIS and any other ministry of India in regard to the registration, evaluation, authorization and restriction of chemical substances (« REACH » regulation). It ensures that its own suppliers conform with these regulations. In case of non-compliance of the formalities implemented by the Regulation, the Supplier provides consent to compensate any damage which could result henceforth."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "(ii) Obey the RoHS directive (Reduction of hazardous Substances) of. It agrees to ensure that its supplier comply with the mentioned directive."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "(iii) Guarantee that the Products are free from any chemicals in accordance with the Indian provisions."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "(iv) ensure that, to the extent it is applicable, abide by the European directive 2005/32/EC and any other directives or regulaions framed by BIS and any other ministry for « Energy-using products »."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "9. Intellectual property",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "9.1 JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " neither grants nor transfers any intellectual property rights to Supplier. Any document, plan, specification, is and must remain sole property of "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE.",
                "bold": true
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "9.2",
                "bold": true
              },
              {
                "type": "text",
                "text": " All intellectual property rights (literary and artistic property, industrial property) related to the results, studies, potential or achieved developments as a result from the Order, including all information and/or technical solutions, results of measurement, analyses, simulations, drawings, plans toolings and materials, and all the associated documentation (hereafter the « Results »), despite the nature of the Results, shall be sole property of "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " as immediately as they are procured or created by the Supplier. The Supplier gives "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " all the rights in regard to the Results, especially of reproduction, representation and adaptation rights on a global basis."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "9.3",
                "bold": true
              },
              {
                "type": "text",
                "text": " These rights include especially : (a) permanent or temporary reproduction right, including any format (press, Internet, digital media and format, etc) and on all sites, (b) identification and branding rights, (c) representation right by all processes, (d) right of adaptation, correction, to do or have a few changes, improvements, additions or creations of derivative works done; (e) right to distribute, rent, publish, use for business p, whether or not in return for payment."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "9.4",
                "bold": true
              },
              {
                "type": "text",
                "text": " The above-mentioned transfer is made on an absolute basis, for the legal duration of the rights according to the Intellectual Property Laws, on a global basis, on any format existing at the time period of the Order or which will exist in the future, for all direct or indirect uses."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The rights hereunder granted might be transferred and/or sub-licensed by "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " to any third party of its choice."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "9.5",
                "bold": true
              },
              {
                "type": "text",
                "text": " The consideration for such transfer is comprised in the price paid by "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " to the Supplier."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "9.6JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " will choose in its own discretion whether or not to protect the Results, in completely or partially, in its name or in name of a third party, without any consideration to be paid to the Supplier except the price mentioned in the Order."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "9.7",
                "bold": true
              },
              {
                "type": "text",
                "text": " The Supplier's obligations resulting from this article shall apply to its representatives, agents and subcontractors too, who must obey essential formalities to ensure the application of these provisions."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "9.8",
                "bold": true
              },
              {
                "type": "text",
                "text": " The Supplier shall indemnify "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " from and against any and all claims, legal or administrative proceedings brought against "
              },
              {
                "type": "text",
                "text": "JR COMPLIANC",
                "bold": true
              },
              {
                "type": "text",
                "text": "E by a third party alleging the infringement of any intellectual property right by the Product. The Supplier shall be liable to compensate "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " for all outcomes (including damages, fees of all kinds, including legal fees) which might be implemented on "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": "."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "9.9",
                "bold": true
              },
              {
                "type": "text",
                "text": " In case legal proceedings are commenced or a claim is brought against"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " as above-mentioned, "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " shall inform the Supplier to handle the proceedings at its expense. Upon Supplier's request and at its expense, "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " must provide Supplier all required assistance."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Although, the Supplier must not be able to end a dispute or settle a claim without written permission of the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", in case the decision or settlement might damage"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " directly or indirectly, or impact its activity or its rights."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "9.10",
                "bold": true
              },
              {
                "type": "text",
                "text": " In case intellectual property right is judged to be counterfeiting, the Supplier must, upon the request of the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": ", alter or replace the infringing element at its expense. This change or replacement shall have no influence on the destination, value, use or performances of the Products and goods."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "10. Materials available",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "10.1",
                "bold": true
              },
              {
                "type": "text",
                "text": " The materials provided to Supplier by "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " must remain at Supplier's custody. Supplier shall insure them against all damages and label them accurately as "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE's",
                "bold": true
              },
              {
                "type": "text",
                "text": " property."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "10.2",
                "bold": true
              },
              {
                "type": "text",
                "text": " The Supplier must not use these materials for a cause except mentioned in the Order, it shall maintain them in appropriate state of repair, normal wear and tear as expected, and must bear the risks, for the duration for which they are at Supplier's disposal."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "10.3",
                "bold": true
              },
              {
                "type": "text",
                "text": " Any damage or stagnation of these materials due to a wrong use or negligence from the Supplier shall be repaired at Supplier's expense, without prejudice to"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE's",
                "bold": true
              },
              {
                "type": "text",
                "text": " rights, the Supplier shall return these materials upon "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE's",
                "bold": true
              },
              {
                "type": "text",
                "text": " first request."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "10.4",
                "bold": true
              },
              {
                "type": "text",
                "text": " The ownership of the toolings manufactured or bought by the Supplier for the Order to be executed shall be transferred to "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " upon their manufacture or acquisition by the Supplier. The Supplier shall return these materials to "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " by the end of the execution of the Order at the latest."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "11. Insurance",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Supplier consents to purchase all insurance to cover the liability which could arise due to the Order, from an insurance company of notorious solvency. The Supplier shall explain this to "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " upon first request. These certificates must provide the amount and warranty scopes, including their period of validity. The policies shall be purchased for the adequate amounts on the basis of the object of the Order. The amounts that could be received by the Supplier from its insurance company shall be completely paid to "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " up to the damage amount or loss suffered by "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE.",
                "bold": true
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "12. Transfer or subcontracting",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Order is considered to have been finalized in consideration of the Supplier. The Supplier must not delegate any obligation and must not transfer any right resulting from the Order without "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE's",
                "bold": true
              },
              {
                "type": "text",
                "text": " prior consent in writing."
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " might transfer the Order and all rights affixed to it to any third party without an advance notice to the Supplier and without the Supplier being able to claim any compensation, amount or royalty(ies) in this regard."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "13. Force Majeure",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Parties must not be held liable and shall not be considered to have violated their obligations if they are prevented from performing them completely or partially following a case of force majeure as defined by Indian case law and courts."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The time period of the contractual obligations execution of the Party resulting in such conditions shall be extended if required for a time period at least equal to the duration of these conditions. No penalty or indemnity of any kind might be claimed for a delay directly caused due to such conditions. If these circumstances prevail for more than twenty (20) days, the Parties consent to discuss to amend the Order to take this into account."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "If the Parties cannot agree or if the situation lasts more than thirty (30) days, the Order might cease by the law by either Party without indemnity on any side."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "14. Termination",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "In case of violation of the obligations performed by one of the Parties, the other Party might request a registered letter with return receipt, that the Party make the required corrections to perform the Order within fifteen (15) calendar days. If, upon expiry of this term, the Party has not resolved the problems provided in the above mentioned letter, the Order might cease by the law at the request of the concerned party."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " might completely or partially cease the Order, at any time and at its convenience by sending a thirty (30) days following a written notification sent to the Supplier. The Supplier shall then cease all work provided in the Order and "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " must pay a fair and reasonable amount for the work achieved till the date of termination. Though,"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " shall not be liable for any loss of profit."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "Moreover, on termination of the Order, the Supplier shall return any item which is "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE’s",
                "bold": true
              },
              {
                "type": "text",
                "text": " property which is still in the custody or control of the Supplier."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "15. Confidentiality",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Parties consents to not to disclose any confidential information of the other Party."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The following information shall be regarded as confidential:"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- Any exchange of either written or verbal data and information in respect to a Party and/or to the Order;"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- The products, prices, techniques, methods and procedures belong to a Party and shared with the other Party;"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- The Order and the delivery note;"
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "- Any information or data included in a confidentiality agreement."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "A Party must not use the commercial names, logos, drawings and models, blueprints, trademarks, commercial trademarks or services of the other Party, nor refer to the Order, without the other Party's advance consent in writing."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "However, it is agreed that"
              },
              {
                "type": "text",
                "text": " JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": " might use, reproduce, print Supplier's trademarks, logos, drawings and models to conform with any applicable certification process and with the applicable laws and regulations. Hereby, the Supplier permits all the required rights to the "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE.",
                "bold": true
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "16. Applicable law, competent court and dispute resolution",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Order must be governed by Indian law. The application of the United Nations Convention on Contracts for the International Sale of Goods signed in Vienna in 1980 is expressly excluded."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The parties shall make their appropriate efforts to peacefully resolve disputes arising due to Order within thirty (30) days following notification of a party to the other party."
              }
            ]
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "If amicable settlement is not possible, any dispute arising out of the Order shall be submitted to the Commercial Court of India, to which the parties expressly grant jurisdiction despite the location performance location of the Order or domicile of the defendant. This jurisdiction clause must be applicable in case of an interim ruling, a supplementary request or multiple claimants or defendants."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "17. General information",
                "bold": true
              }
            ],
            "level": 3
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "17.1 Integrity",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The provisions of the Order reflect the integrity of the parties of the agreement and replace all proposals or communications, written or verbal, between the parties and the Order."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "17.2 Enforceability",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The invalidation or ineffectiveness of any Order’s provision must not influence the validity and effectiveness of the other provisions of the Order. In case a provision of the Order is declared invalid and canceled by any court, the Parties consent to meet to replace the clause with a legally valid clause having the same effects."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "17.3 Non waiver",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The omission or waiver by either Party of its rights to impose any of the clauses or use of any right arising from the Order shall not establish a precedent, novation or waiver in regard to the future execution of any clause or the exercise of any right resulting from the Order or the non-respect of these clauses."
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "17.4 Independence of the Parties",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The Parties shall independently carry out their contractual obligations. No element of the Order might be comprehended as having created and employer/employee relationship, a common business, economic interest group or a joint venture between the Parties. The negotiation in regard to any obligation in the name of the other Party, shall not be allowed"
              }
            ]
          },
          {
            "type": "heading",
            "children": [
              {
                "type": "text",
                "text": "17.5 Successors and Subsidiaries",
                "bold": true
              }
            ],
            "level": 4
          },
          {
            "type": "paragraph",
            "children": [
              {
                "type": "text",
                "text": "The provisions of the Order reflects the motive of the Parties and successors and assigns of "
              },
              {
                "type": "text",
                "text": "JR COMPLIANCE",
                "bold": true
              },
              {
                "type": "text",
                "text": "."
              }
            ]
          }
        ]
      }
    ],
    "seo": {
      "title": "Purchase and Billing | JR Compliance",
      "description": "General Terms and Conditions of purchase for JR Compliance services and products.",
      "robots": "index,follow",
      "noIndex": false
    }
  },
  cookiePolicyFallback,
] satisfies LegalPageData[];

export const legalPageSlugs: LegalPageSlug[] = fallbackLegalPages.map(({ slug }) => slug);

export function legalPageFallback(slug: string): LegalPageData | undefined {
  return fallbackLegalPages.find((page) => page.slug === slug);
}
