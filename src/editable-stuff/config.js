// Navigation Bar SECTION
const navBar = {
  show: true,
};

const publications = {
  show: true,
  heading: "Publications",
  eyebrow: "Selected Work",
  data: [
    {
      title:
        "Depth-guided Multi-view Exposure Bracketing for HDR Robot Vision",
      authors: [
        "Jinnyeong Kim",
        "Juhyung Choi",
        "Woohyeok Kim",
        "Sunghyun Cho",
        "Seung-Hwan Baek",
      ],
      year: "ECCV 2026",
      thumbnail: require("../assets/thumb/thumb_hdr_bracketing.png"),
      page: "https://divisonofficer.github.io/dmeb/",
    },
    {
      title: "Ambient-robust Inverse Rendering using Active RGB-NIR Imaging",
      authors: [
        "Hoon-Gyu Chung*",
        "Jinnyeong Kim*",
        "Hyunwoo Kang",
        "Seung-Hwan Baek",
      ],
      year: "SIGGRAPH 2026",
      thumbnail: require("../assets/thumb/thumb_active_rgb_nir.png"),
      page:
        "https://divisonofficer.github.io/Ambient-robust-Inverse-Rendering-using-Active-RGB-NIR-Imaging/",
    },
    {
      title:
        "Pixel-aligned RGB-NIR Stereo Imaging and Dataset for Robot Vision",
      authors: ["Jinnyeong Kim", "Seung-Hwan Baek"],
      thumbnail: require("../assets/thumb/thumb_rgb_nir.png"),
      pdf: "https://arxiv.org/abs/2411.18025",
      year: "2025",
      abstract:
        "Integrating RGB and NIR imaging provides complementary spectral information, enhancing robotic vision in challenging lighting conditions. However, existing datasets and imaging systems lack pixel-level alignment between RGB and NIR images, posing challenges for downstream tasks. In this paper, we develop a robotic vision system equipped with two pixel-aligned RGB-NIR stereo cameras and a LiDAR sensor mounted on a mobile robot. The system simultaneously captures RGB stereo images, NIR stereo images, and temporally synchronized LiDAR point cloud. Utilizing the mobility of the robot, we present a dataset containing continuous video frames with pixel-aligned RGB and NIR stereo pairs under diverse lighting conditions. We introduce two methods that utilize our pixel-aligned RGB-NIR images: an RGB-NIR image fusion method and a feature fusion method. The first approach enables existing RGB-pretrained vision models to directly utilize RGB-NIR information without fine-tuning. The second approach fine-tunes existing vision models to more effectively utilize RGB-NIR information. Experimental results demonstrate the effectiveness of using pixel-aligned RGB-NIR images across diverse lighting conditions.",
      page: "https://divisonofficer.github.io/project_page_cvpr2025_5308",
      // github :
      // supple
      // video
    },
    {
      title: "Snapshot Polarimetric Display Inverse Rendering",
      authors: [
        "Seokjun Choi*",
        "Yunseong Moon*",
        "Kaizhang Kang",
        "Hoon-Gyu Chung",
        "Jin-Nyeong Kim",
        "Giljoo Nam",
        "Seung-Hwan Baek",
      ],
      year: "SIGGRAPH Asia 2026 (Transactions on Graphics)",
      thumbnail:
        "https://lh3.googleusercontent.com/sitesv/AG8ngQVAoJxd4lSGzDtTZmMhzjZvcJk-U-FLQdL5tdgU9Tilj6dZgay83KMBdPlosHPAY03wYUM6bkus618_SEiVAfO5eaTqeUA9juCZBJ7pALFe20w4h-oxMQIuQo58Hua09WgVEmaVl7tSjyRolCaeKBprRFpdvKfOl6z9Xxy2bkNXcZTTmPMit6csD1R0TwoOPoElF5PaAgQV6DhVciw84Ca3BVlu3hif2VXR=w1280",
    },
    {
      title: "Dual Exposure Stereo for Extended Dynamic Range 3D Imaging",
      authors: [
        "Juhyung Choi",
        "Jinnyeong Kim",
        "Seokjun Choi",
        "Jinwoo Lee",
        "Samuel Brucker",
        "Mario Bijelic",
        "Felix Heide",
        "Seung-Hwan Baek",
      ],
      year: 2025,
      thumbnail: require("../assets/thumb/thumb_dual_exposure.png"),
      abstract:
        "Achieving robust stereo 3D imaging under diverse illumination conditions is an importat however challenging task, largely due to the limited dynamic ranges (DRs) of cameras, which are significantly smaller than real world DR. As a result, the accuracy of existing stereo depth estimation methods is often compromised by under- or over-exposed images. In this work, we introduce dual-exposure stereo for extended dynamic range 3D imaging. We develop automatic dual-exposure control method that adjusts the dual exposures, diverging them when the scene DR exceeds the camera DR, thereby providing information about broader DR. From the captured dual-exposure stereo images, we estimate depth by developing a motion-aware dual-exposure stereo depth network. To validate our proposed method, we develop a robot-vision system, collect real-world stereo video datasets, and generate a synthetic dataset. Our approach outperforms traditional exposure control and depth estimation methods.",
    },
    {
      title: "Invers3R: Streaming Scene-scale Inverse Rendering",
      authors: ["Jinnyeong Kim", "Yonghee Oh", "Hoon-Gyu Chung", "Seung-Hwan Baek"],
      status: "review",
      year: "arXiv 2026",
      thumbnail: require("../assets/thumb/thumb_invers3r.png"),
      pdf: "https://arxiv.org/abs/2612.23760",
      abstract:
        "Inverse rendering recovers scene geometry and spatially varying reflectance from images. Conventional inverse rendering pipelines first capture all images and then process the collected data to reconstruct geometry and reflectance. This separation makes the results available only after the acquisition session. We address this limitation by proposing Invers3R, the first scene-scale streaming inverse rendering method, which updates reconstruction results as new observations arrive. This allows intermediate results to be inspected during acquisition and enables online applications. Invers3R takes unposed image streams as input and estimates an updated pointcloud with each incoming image, assigning albedo, surface normal, metallicity, and roughness to each 3D point. Invers3R extends a multi-layer 3D memory with appearance features. To train and evaluate Invers3R, we built and released a large-scale, realistic synthetic dataset and collected a real-world evaluation dataset. We found that Invers3R not only estimates accurate reflectance parameters but also improves 3D reconstruction accuracy. Using Invers3R, we demonstrate new applications in future-view relighting and material-aware robotic reasoning.",
    },
    {
      title:
        "Taming VLAs under Robot Execution Errors: Self-Compensation and Stress Testing",
      authors: [
        "Sohyun Lee",
        "Yoonjae Baek",
        "Jaesang Won",
        "Jinnyeong Kim",
        "Hyunwoo Kang",
        "Seung-Hwan Baek",
        "Ivan Laptev",
        "Suha Kwak",
      ],
      status: "review",
      year: "Under review at ICLR 2027",
      thumbnail: require("../assets/thumb/thumb_taming_vla.png"),
      pdf: "https://arxiv.org/abs/2609.37334",
      abstract:
        "Vision-language-action (VLA) policies often fail when a robot's executed motion deviates from their commanded action. Such execution errors arise from the robot's mechanics and operating conditions, such as wear and payload changes. We propose self-compensating VLA, a deployment-time adaptation method that enables a VLA policy to pre-compensate for the robot's execution errors when generating commands. Without task rewards or labels, it updates the policy online using the residual between the action commanded by a VLA and the motion executed by the robot. To stress-test VLA robustness across execution conditions that are impractical to cover with physical robots alone, we introduce RoboStress, a controlled simulation benchmark. It combines established joint-level models of friction, backlash, compliance, and gravity-compensation error into seven deployment scenarios whose execution errors depend on the robot's state and motion history. On RoboStress, self-compensating VLA achieves higher average task success than both the base policies and methods that build in robustness during training. On two physical robot arms with different usage histories, it raises the average task success rate by more than 30 percentage points on each arm, and the gains extend to objects not seen in the task demonstrations.",
    },
  ],
};

// Main Body SECTION
const mainBody = {
  firstName: "Jinnyeong",
  middleName: "",
  lastName: "Kim",
  // Sits above the headline as the crimson eyebrow.
  eyebrow: "Ph.D. Student · Computational Imaging, POSTECH",
  // Rendered in crimson as the second clause of the display headline.
  tagline: "building vision systems for robotics.",
  message:
    "Ph.D. student in Computational Imaging at POSTECH, building vision systems for robotics.",
  icons: [
    {
      label: "GitHub",
      image: "fa-github",
      url: "https://github.com/DivisonOfficer",
    },
    {
      label: "LinkedIn",
      image: "fa-linkedin",
      url: "https://www.linkedin.com/in/kim-jinnyeong-a143b9247/",
    },
  ],
};

// ABOUT SECTION
// If you want the About Section to show a profile picture you can fill the profilePictureLink either with:
//a) your Instagram username
//      i.e:profilePictureLink:"johnDoe123",
//b) a link to an hosted image
//      i.e:profilePictureLink:"www.picturesonline.com/johnDoeFancyAvatar.jpg",
//c) image in "editable-stuff" directory and use require("") to import here,
//      i.e: profilePictureLink: require("../editable-stuff/hashirshoaeb.png"),
//d) If you do not want any picture to be displayed, just leave it empty :)
//      i.e: profilePictureLink: "",
// For Resume either provide link to your resume or import from "editable-stuff" directory
//     i.e resume: require("../editable-stuff/resume.pdf"),
//         resume: "https://docs.google.com/document/d/13_PWdhThMr6roxb-UFiJj4YAFOj8e_bv3Vx9UHQdyBQ/edit?usp=sharing",

const about = {
  show: true,
  heading: "About Me",
  eyebrow: "About",
  imageLink: require("../editable-stuff/jinnyeong.jpeg"),
  imageSize: 375,
  message:
    "I am Jinnyeong Kim, a Ph.D. student in Computer Science and Engineering at POSTECH. My research focuses on computational imaging, RGB-NIR fusion, stereo vision, and HDR imaging for robot vision. I build practical camera systems and learning-based pipelines that stay reliable under challenging lighting conditions.",
  resume: "resume.pdf",
};

// PROJECTS SECTION
// Setting up project lenght will automatically fetch your that number of recently updated projects, or you can set this field 0 to show none.
//      i.e: reposLength: 0,
// If you want to display specfic projects, add the repository names,
//      i.e ["repository-1", "repo-2"]
const repos = {
  show: false,
  heading: "Recent Projects",
  gitHubUsername: "divisonofficer", //i.e."johnDoe12Gh"
  reposLength: 0,
  specificRepos: [
    "NewsCalendar",
    "unid-ton-2021-team115/HOT_PEOPLE",
    "SINZAK/sinzak-android",
    "repositorypattern",
  ],
};

// Leadership SECTION
const leadership = {
  show: false,
  heading: "Career Monuments",
  message:
    "In the tapestry of the digital epoch, a software engineer weaves with the threads of logic and creativity, fashioning solutions from the abstract. Each line of code is a silent stroke of a painter's brush, each function a verse in an unwritten epic of innovation. They are not mere architects of data, but sculptors of possibility, transforming the intangible into engines that power our very existence. In their craft, the mundane begets the miraculous, as they conjure the ethereal into the electronic. In the heart of each software engineer burns the fire of Prometheus, bringing not fire, but light to the world—a light that reveals new paths, new dreams, and the unyielding hope of what lies beyond the horizon of the known.",
  images: [
    {
      img: require("../editable-stuff/slides/2022_icpc.jpg"),
      label: "ICPC Korea 2022",
    },
    {
      img: require("../editable-stuff/slides/2022_skkuscholaship.jpg"),
      label: "성균관대학교 장학금 수여",
    },
    {
      img: require("../editable-stuff/slides/hackertone_2019.jpeg"),
      label: "오픈핵 해커톤 2019",
      paragraph: "",
    },
    {
      img: require("../editable-stuff/slides/hackertone_2021.jpeg"),
      label: "Unid-ton 해커톤 2021",
      paragraph: "",
    },
  ],
  imageSize: {
    width: "615",
    height: "450",
  },
};

// SKILLS SECTION
const skills = {
  show: false,
  heading: "Skills",
  hardSkills: [
    { name: "Kotlin", value: 95 },
    { name: "Java", value: 75 },
    { name: "Data Structures", value: 85 },
    { name: "C/C++", value: 75 },
    { name: "TypeScript", value: 70 },
    { name: "Swift", value: 75 },
    { name: "Dart", value: 55 },
    { name: "Python", value: 70 },
  ],
  softSkills: [
    { name: "Goal-Oriented", value: 90 },
    { name: "Collaboration", value: 90 },
    { name: "Positivity", value: 95 },
    { name: "Adaptability", value: 85 },
    { name: "Problem Solving", value: 95 },
    { name: "Empathy", value: 70 },
    { name: "Organization", value: 80 },
    { name: "Creativity", value: 90 },
  ],
};

// GET IN TOUCH SECTION
const getInTouch = {
  show: true,
  heading: "Get In Touch",
  message:
    "For research collaboration, academic opportunities, or invited talks, please contact me at",
  emails: [
    "wlssud0701@naver.com",
    "wlssud0701@postech.ac.kr",
    "wlssud0701@gmail.com",
  ],
};

const experiences = {
  show: true,
  heading: "Research & Industry Experience",
  eyebrow: "Industry",
  data: [
    {
      role: "Software Engineer Intern (Data Science), Samsung Electronics",
      company: "Samsung Electronics",
      companylogo: require("../editable-stuff/samsung.png"),
      date: "Jan 2024 – Feb 2024",
    },
    {
      role: "Software Engineer Intern, Bear Robotics",
      company: "Bear Robotics",
      companylogo: require("../editable-stuff/bearrobotics.jpeg"),
      date: "Mar 2023 – Aug 2023",
    },
    {
      role: "Android / iOS Native Engineer",
      company: "Miner Inc.",
      companylogo: require("../editable-stuff/minerinc.png"),
      date: "May 2021 – Feb 2023",
    },
  ],
};

const education = {
  show: true,
  heading: "Education",
  eyebrow: "Academic Record",
  data: [
    {
      title:
        "Ph.D. Integrated Program in Computer Science and Engineering, POSTECH",
      subtitle: "2024–Present",
      description: "Qualified Examination (QE) Passed, 2025",
    },
    {
      title: "B.S. in Software Engineering, Sungkyunkwan University",
      subtitle: "2018–2024",
      description: "Creative Scholarship (Full Tuition), 2023",
    },
    {
      title: "Military Service, Republic of Korea Air Force",
      subtitle: "2019–2021",
      description: "",
    },
  ],
};

const conferencePresentations = {
  show: true,
  heading: "Conference Presentations",
  data: [
    {
      title: "Poster Presentation",
      subtitle: "ECCV 2026 Main Conference",
      description:
        "Depth-guided Multi-view Exposure Bracketing for HDR Robot Vision",
    },
    {
      title: "Poster Presentation",
      subtitle: "MUSTCV 2026",
      description:
        "The 5th Workshop on Computer Vision for Multimedia Spatial Intelligence through Time — Depth-guided Multi-view Exposure Bracketing for HDR Robot Vision",
    },
    {
      title: "Paper Presentation",
      subtitle: "ACM SIGGRAPH 2026",
      description:
        "Ambient-robust Inverse Rendering using Active RGB-NIR Imaging",
    },
    {
      title: "Oral Presentation",
      subtitle: "SIGGRAPH 2026 Graphics4Science (3-Minute Talk)",
      description:
        "July 20, 9:00 AM, Room 406AB — Ambient-robust Inverse Rendering using Active RGB-NIR Imaging",
    },
    {
      title: "Live Demonstration",
      subtitle: "CVPR 2025",
      description: "Pixel-aligned RGB-NIR Stereo Imaging and Dataset",
    },
    {
      title: "Poster Presentation",
      subtitle: "CVPR 2025 Workshop",
      description: "Computational Cameras and Displays",
    },
  ],
};

const academicService = {
  show: true,
  heading: "Academic Service",
  data: [
    {
      title: "Reviewer",
      subtitle: "2026",
      description: "ACM SIGGRAPH",
    },
  ],
};

const teachingExperience = {
  show: true,
  heading: "Teaching Experience",
  data: [
    {
      title: "Computational Imaging (TA)",
      subtitle: "Fall 2025",
      description: "POSTECH",
    },
    {
      title: "Data Structures (TA)",
      subtitle: "Spring 2025",
      description: "POSTECH",
    },
    {
      title: "Introduction to Computer Networks (TA)",
      subtitle: "Fall 2023",
      description: "Sungkyunkwan University",
    },
  ],
};

const achievements = {
  show: true,
  heading: "Honors and Fellowships",
  eyebrow: "Recognition",
  data: [
    {
      title: "Outstanding Doctoral Research Fellowship",
      subtitle: "2026",
      description: "National Research Foundation of Korea (NRF)",
    },
    {
      title: "Doctoral Fellowship for Outstanding Students",
      subtitle: "2026",
      description: "Korea Student Aid Foundation (KOSAF)",
    },
    {
      title: "Creative Scholarship (Full Tuition)",
      subtitle: "2023",
      description: "Sungkyunkwan University",
    },
    {
      title: "Special Award, ICPC Korea Regional Contest",
      subtitle: "2018",
      description: "Onsite Selection Round",
    },
    {
      title: "Advanced to Onsite Selection Round",
      subtitle: "2021–2023",
      description: "ICPC Korea Regional Contest",
    },
    {
      title: "Samsung Software Certificate Pro",
      subtitle: "2022",
      description: "Samsung",
    },
  ],
};

// Blog SECTION
// const blog = {
//   show: false,
// };

export {
  navBar,
  mainBody,
  about,
  repos,
  skills,
  leadership,
  getInTouch,
  experiences,
  education,
  achievements,
  publications,
  conferencePresentations,
  academicService,
  teachingExperience,
};
