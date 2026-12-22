export const company = {
  name: "Fedora Soluções",
  whatsapp: "5511928162061" as string,
  instagram: "https://www.instagram.com/fedora_solucoes/",
};
export const whatsapp = company.whatsapp
  ? "https://wa.me/" + company.whatsapp
  : "";
export const nav = [
  ["inicio", "Início"],
  ["solucoes", "Soluções"],
  ["projetos", "Projetos"],
  ["sobre", "Sobre"],
  ["contato", "Contato"],
];
