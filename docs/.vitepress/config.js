import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Jeshan Ahmad | Portfolio',
  description: 'Portfolio of Jeshan Ahmad, a student developer exploring software development and artificial intelligence.',
  base: '/is117-portfolio/',
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Everyday Store', link: '/projects/everyday-store' },
      { text: 'Campus Books', link: '/projects/campus-books' },
      { text: 'Portfolio Article', link: '/projects/portfolio-improvements' },
      { text: 'Explore AI roles', link: '/roles/' },
      { text: 'Career guide', link: '/guide/' },
      { text: 'About', link: '/about' }
    ],
    sidebar: {
      '/roles/': [{ text: 'Role library', items: [
        { text: 'Overview', link: '/roles/' },
        { text: 'AI Forward Deployed Engineer', link: '/roles/ai-forward-deployed-engineer' },
        { text: 'AI Engineer', link: '/roles/ai-engineer' },
        { text: 'AI Product Manager', link: '/roles/ai-product-manager' },
        { text: 'AI Safety & Evaluation', link: '/roles/ai-safety-evaluation' }
      ] }],
      '/guide/': [{ text: 'Career guide', items: [
        { text: 'Getting started', link: '/guide/' },
        { text: 'Skills & learning plan', link: '/guide/skills' },
        { text: 'Researching job posts', link: '/guide/job-research' },
        { text: 'Portfolio plan', link: '/guide/portfolio-plan' }
      ] }]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/JeshanFAhmad' }
    ],
    footer: {
      message: 'Portfolio and selected project work by Jeshan Ahmad.',
      copyright: 'Built with VitePress'
    }
  }
})
