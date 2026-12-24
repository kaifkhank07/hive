export interface UrlOption {
    name: string,
    href: string,
}

export interface Info {
    name: string,
    description: string,
    mobile: string,
    email: string,
    address: string,
    location: string,
    map: string,
    cin: string,
    social: UrlOption[],
    family?: UrlOption[],
    madeBy?: UrlOption,

}


export const info_data: Info = {
    name: "the hive",
    description: "",
    mobile: "8238482384",
    email: "hello@thehivehostels.com",
    address: "1001, 1002, Sapphire Plaza, Dadabhai Rd, Pond Gaothan, Navpada, Kamala Nagar, Vile Parle West, Mumbai, Maharashtra 400056",
    location: "https://www.google.com/maps?cid=16284676284886959801&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.0391859310844!2d72.8387122749782!3d19.1059367821048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c992cb87ff35%3A0xe1fecacd1aea46b9!2sColstay%20Limited%20-%20AURUS%20%7C%20HIVE!5e0!3m2!1sen!2sin!4v1797588911417!5m2!1sen!2sin",
    cin: "U55209MH2019PTC325971",
    social: [
        { name: "Facebook", href: "https://www.facebook.com/thehivehostels/" },
        { name: "Instagram", href: "https://www.instagram.com/thehivehostels/" },
        { name: "LinkedIn", href: "https://www.linkedin.com/company/the-hive-hostels/" },
    ],
    family: [
        { name: "Aurus", href: "https://auruslife.com/" },
    ],
    madeBy: { name: "Buzzlink Studios", href: "https://buzzlinkstudios.com/" },

}