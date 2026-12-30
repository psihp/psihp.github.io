// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "eXpress: open source part of my thinking",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Peer-reviewed publications and manuscripts in progress.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Selected projects and research initiatives.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "GitHub profile and open-source repositories.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Curriculum Vitae — Education, research experience, skills, accomplishments, and academic service.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-mentorship",
          title: "mentorship",
          description: "Laboratory mentorship, science communication, and STEM outreach.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "post-covid-19-and-china",
        
          title: "CoViD  19 and China",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/covid-19-and-china/";
          
        },
      },{id: "post-corona-living-with-epidemic",
        
          title: "Corona : Living with Epidemic",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/corona-living-with-epidemic/";
          
        },
      },{id: "post-the-core-to-brain-and-homologies",
        
          title: "The Core to Brain and Homologies",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/the-core-to-brain-and-homologies/";
          
        },
      },{id: "post-patch-to-host-kaldin-over-lan-internet",
        
          title: "Patch to host Kaldin over LAN/Internet",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/patch-to-host-kaldin-over-laninternet/";
          
        },
      },{id: "post-pandemic-and-nature",
        
          title: "Pandemic and Nature",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/pandemic-and-nature/";
          
        },
      },{id: "post-ai-versus-machine-human-hybrid-future-perespective-for-opting-out",
        
          title: "AI versus Machine-Human Hybrid : Future perespective for opting out",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/ai-versus-machine-human-hybrid-and/";
          
        },
      },{id: "post-why-i-opted-biology",
        
          title: "Why i opted Biology",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2019/why-i-opted-biology/";
          
        },
      },{id: "post-open-source-a-perspective",
        
          title: "Open Source : a perspective",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2019/open-source-perspective/";
          
        },
      },{id: "post-quest-for-2nd-home-earth-is-good-home-but-not-for-forever",
        
          title: "Quest for 2nd home; Earth is good home but not for forever",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/quest-for-2nd-home-earth-is-good-home/";
          
        },
      },{id: "projects-veritas",
          title: 'Veritas',
          description: "An architectural blueprint for an open-access, zero-APC academic journal ensuring data integrity and paying ongoing field-normalized citation royalties funded by institutional memberships.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/veritas/";
            },},{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/psihp", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/ajayskumar", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0006-2654-194X", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=BEq4-pYAAAAJ", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/ajay_p5", "_blank");
        },
      },{
        id: 'social-zotero',
        title: 'Zotero',
        section: 'Socials',
        handler: () => {
          window.open("https://www.zotero.org/ajay_data", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
