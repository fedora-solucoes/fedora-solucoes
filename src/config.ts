export const company = {
  name: "Fedora Soluções",
  whatsapp: "5511928162061" as string,
  whatsappMessage:
    "Olá! Vim pelo site da Fedora Soluções e gostaria de saber mais sobre os serviços.",
  instagram: "https://www.instagram.com/fedora_solucoes/",
};
export const whatsapp = company.whatsapp
  ? "https://wa.me/" +
    company.whatsapp +
    "?text=" +
    encodeURIComponent(company.whatsappMessage)
  : "";
export const nav = [
  ["inicio", "Início"],
  ["solucoes", "Soluções"],
  ["projetos", "Projetos"],
  ["sobre", "Sobre"],
  ["contato", "Contato"],
];
