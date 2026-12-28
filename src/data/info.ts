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