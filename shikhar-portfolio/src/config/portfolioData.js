import { iconRegistry } from './iconRegistry'
import { siteContent } from './siteContent'

function withSkillIcons(skills) {
  return {
    ...skills,
    categories: skills.categories.map((category) => ({
      ...category,
      items: category.items.map((item) => ({
        ...item,
        icon: iconRegistry[item.iconKey],
      })),
    })),
  }
}

function withSocialIcons(contact) {
  return {
    ...contact,
    social: contact.social.map((item) => ({
      ...item,
      icon: iconRegistry[item.iconKey],
    })),
  }
}

export const portfolioData = {
  ...siteContent,
  skills: withSkillIcons(siteContent.skills),
  contact: withSocialIcons(siteContent.contact),
}
