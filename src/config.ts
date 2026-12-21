export const company = { name: "Fedora Soluções", whatsapp: "" as string };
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
