/* Dados da família. Um registro por pessoa.
   Campos: id, nome (resumido, vazio = "A identificar"), completo (aparece na ficha), sexo "M"/"F", pai, mae, conjuges [ids; o primeiro é o atual],
   nasc, falec (texto livre), falecido (true, se a data não é conhecida), idadeDita ({anos, em}: idade informada sem a data de nascimento), local, foto ("fotos/id.jpg", recorte quadrado do rosto), inteiras [fotos grandes que abrem ao tocar na foto], historia,
   hora (do nascimento, aparece nas informações),
   apelido (aparece embaixo da foto no lugar do nome; nas informações vai o nome),
   idadeFalec (idade ao falecer, quando não há as datas completas),
   destaque (true = círculo maior com anel dourado),
   irmaos [ids] (só quando os pais não são conhecidos),
   parentesco (só para corrigir o que a página calcula sozinha).
   Irmãos aparecem na ordem desta lista: do mais velho para o mais novo. */
const FAMILIA = {
  titulo: "Árvore genealógica",
  eu: "sergio",
  // Datas de casamento e separações, por casal
  unioes: [
    { casal: ["sergio", "roberta"], data: "18/07/2025" },
    // "rotulos" troca "Ex-esposa"/"Ex-marido" nas informações
    { casal: ["sergio", "mariana-cecilia"], separados: true, rotulos: { "mariana-cecilia": "Mãe das gêmeas", sergio: "Pai das gêmeas" } },
    { casal: ["roberta", "joelson"], separados: true, rotulos: { joelson: "Pai do Joel e da Rebeca", roberta: "Mãe do Joel e da Rebeca" } },
    { casal: ["pai", "mae"], separados: true },
    // "espelha" inverte, só no desenho, a ordem dos filhos do casal (ordens pedidas pelo Sergio):
    // pai dele, Sandra, Solange, Celso, Selmo, para a esquerda; Dona Gina, Tia Nida, Tio Zé, Otaciano, para a direita
    { casal: ["avo-p", "avoh-p"], espelha: true },
    { casal: ["r-avo-m", "r-avoh-m"], espelha: true },
    // "esquerda" diz quem do casal fica à esquerda. A Dona Gina fica à esquerda porque o Tião é o mais velho dos irmãos.
    // "irmaosDepois" deixa o casal lado a lado e põe os irmãos dela depois do Tião, e os dele em seguida.
    { casal: ["r-pai", "r-mae"], esquerda: "r-mae", irmaosDepois: true },
  ],
  pessoas: [
    { id: "sergio", destaque: true, nome: "Sergio Mendes", sexo: "M", nasc: "09/10/1972", foto: "fotos/sergio-2.jpg", inteiras: ["fotos/sergio-inteira-2.jpg", "fotos/casal-inteira.jpg"], pai: "pai", mae: "mae", conjuges: ["roberta"] },
    { id: "roberta", destaque: true, nome: "Roberta Nobre", completo: "Roberta Nobre de Araújo", sexo: "F", pai: "r-pai", mae: "r-mae", nasc: "19/03/1976", foto: "fotos/roberta.jpg", inteiras: ["fotos/roberta-inteira.jpg", "fotos/casal-inteira.jpg"] },
    // Mãe das gêmeas e os pais dela
    { id: "mariana-cecilia", nome: "Mariana Gomes", completo: "Mariana Cecília Gomes Silva", sexo: "F", nasc: "27/12/1983", foto: "fotos/mariana-cecilia.jpg", inteiras: ["fotos/mariana-cecilia-inteira.jpg"], pai: "milton", mae: "ana-gomes", parentesco: "Mãe das gêmeas" },
    // Irmã da Mariana (quem é a mais velha: não informado)
    { id: "mayara", apelido: "Dinda Mayara", nome: "Mayara Gomes", completo: "Mayara Cecília Gomes", sexo: "F", foto: "fotos/mayara-2.jpg", inteiras: ["fotos/mayara-2-inteira.jpg"], pai: "milton", mae: "ana-gomes", conjuges: ["serginho"], parentesco: "Tia materna das gêmeas", historia: "Dinda das gêmeas.", lado: "eu" },
    { id: "ze-milton", nome: "Zé Milton", sexo: "M", foto: "fotos/ze-milton.jpg", inteiras: ["fotos/ze-milton-inteira.jpg"], parentesco: "Pai do Serginho", lado: "eu" },
    { id: "nana", apelido: "Vovó Naná", nome: "Ana (Naná)", sexo: "F", foto: "fotos/nana.jpg", inteiras: ["fotos/nana-inteira.jpg"], parentesco: "Mãe do Serginho", lado: "eu" },
    { id: "serginho", pai: "ze-milton", mae: "nana", apelido: "Dindo Serginho", nome: "Serginho", completo: "Sergio Lopes", sexo: "M", foto: "fotos/serginho-2.jpg", inteiras: ["fotos/serginho-2-inteira.jpg"], parentesco: "Marido da Mayara", historia: "Dindo das gêmeas.", lado: "eu" },
    { id: "gabriel", nome: "Gabriel", sexo: "M", foto: "fotos/gabriel.jpg", inteiras: ["fotos/gabriel-inteira.jpg"], pai: "ze-milton", mae: "nana", parentesco: "Irmão do Serginho", lado: "eu" },
    { id: "miguel", nome: "Miguel Lopes", sexo: "M", nasc: "01/04/2017", foto: "fotos/miguel.jpg", inteiras: ["fotos/miguel-inteira.jpg"], pai: "serginho", mae: "mayara", parentesco: "Primo das gêmeas", lado: "eu" },
    { id: "isabela", nome: "Isabela (Bebela)", sexo: "F", nasc: "23/03/2021", foto: "fotos/isabela-2.jpg", inteiras: ["fotos/bebela-juju-inteira.jpg"], pai: "serginho", mae: "mayara", parentesco: "Prima das gêmeas", lado: "eu" },
    { id: "julia", nome: "Júlia (Juju)", sexo: "F", nasc: "01/02/2023", foto: "fotos/julia-2.jpg", inteiras: ["fotos/bebela-juju-inteira.jpg"], pai: "serginho", mae: "mayara", parentesco: "Prima das gêmeas", lado: "eu" },
    { id: "dorvalino", apelido: "Biso Dorvalino", nome: "Dorvalino", sexo: "M", falec: "2025", idadeFalec: 95, foto: "fotos/dorvalino.jpg", inteiras: ["fotos/dorvalino-inteira.jpg"], parentesco: "Bisavô das gêmeas", lado: "eu" },
    { id: "milton-mae", sexo: "F", falecido: true, conjuges: ["dorvalino"], parentesco: "Bisavó das gêmeas", lado: "eu" },
    { id: "milton", pai: "dorvalino", mae: "milton-mae", apelido: "Vovô Milton", nome: "Milton Carlos", completo: "Milton Carlos da Silva", sexo: "M", foto: "fotos/milton.jpg", inteiras: ["fotos/milton-inteira.jpg"], parentesco: "Avô materno das gêmeas", lado: "eu" },
    { id: "fatima", apelido: "Tia Fatinha", nome: "Fátima Leite", sexo: "F", foto: "fotos/fatima.jpg", inteiras: ["fotos/fatima-luciano-inteira.webp"], pai: "dorvalino", mae: "milton-mae", conjuges: ["luciano-fatima"], parentesco: "Tia-avó das gêmeas", lado: "eu" },
    { id: "maria-lucia", nome: "Maria Lúcia", sexo: "F", foto: "fotos/maria-lucia.jpg", inteiras: ["fotos/maria-lucia-inteira.jpg"], pai: "dorvalino", mae: "milton-mae", parentesco: "Tia-avó das gêmeas", lado: "eu" },
    { id: "luciano-fatima", nome: "Luciano", sexo: "M", foto: "fotos/luciano-fatima.jpg", inteiras: ["fotos/fatima-luciano-inteira.webp"], parentesco: "Marido da Fátima", lado: "eu" },
    { id: "fernanda-leite", nome: "Fernanda Leite", sexo: "F", foto: "fotos/fernanda-leite.jpg", inteiras: ["fotos/fernanda-leite-inteira.jpg"], pai: "luciano-fatima", mae: "fatima", parentesco: "Prima da Mariana", lado: "eu" },
    { id: "matheus-leite", nome: "Matheus Leite", sexo: "M", foto: "fotos/matheus-leite.jpg", inteiras: ["fotos/matheus-leite-inteira.jpg"], pai: "luciano-fatima", mae: "fatima", parentesco: "Primo da Mariana", lado: "eu" },
    { id: "ana-gomes", apelido: "Vovó Ana", nome: "Ana Gomes", completo: "Ana Gomes da Silva", sexo: "F", foto: "fotos/ana-gomes.jpg", inteiras: ["fotos/ana-gomes-inteira.jpg"], parentesco: "Avó materna das gêmeas", lado: "eu" },
    // Irmã da Ana (quem é a mais velha: não informado). Os pais das duas não foram informados
    // Gêmeas
    { id: "duda", nome: "Maria Eduarda (Duda)", completo: "Maria Eduarda Gomes Silva Mendes (Duda)", sexo: "F", nasc: "26/11/2015", hora: "0h06", foto: "fotos/duda.jpg", inteiras: ["fotos/duda-inteira.jpg"], pai: "sergio", mae: "mariana-cecilia", parentesco: "Filha (gêmea)" },
    { id: "bia", nome: "Maria Beatriz (Bia)", completo: "Maria Beatriz Gomes Silva Mendes (Bia)", sexo: "F", nasc: "26/11/2015", hora: "0h09", foto: "fotos/bia-2.jpg", inteiras: ["fotos/bia-inteira.jpg"], pai: "sergio", mae: "mariana-cecilia", parentesco: "Filha (gêmea)" },
    // Filhos da Roberta. Pai ainda não informado.
    { id: "joelson", nome: "Joelson", sexo: "M", parentesco: "Pai do Joel e da Rebeca", lado: "conj" },
    { id: "joel", nome: "Joel Nobre", completo: "Joel Nobre Cavalcante Adriano", sexo: "M", nasc: "24/01/1997", foto: "fotos/joel.jpg", inteiras: ["fotos/joel-inteira.jpg"], pai: "joelson", mae: "roberta", parentesco: "Filho da Roberta" },
    { id: "rebeca", nome: "Rebeca Nobre", completo: "Rebeca Nobre Cavalcante Adriano", sexo: "F", nasc: "27/05/2004", foto: "fotos/rebeca.jpg", inteiras: ["fotos/rebeca-inteira.jpg"], pai: "joelson", mae: "roberta", parentesco: "Filha da Roberta" },
    // Irmãos do pai do Sergio e os filhos deles (ordem de idade não informada)
    { id: "sandra", nome: "Sandra", sexo: "F", foto: "fotos/sandra.jpg", inteiras: ["fotos/sandra-inteira.jpg"], pai: "avo-p", mae: "avoh-p" },
    { id: "solange", nome: "Solange", sexo: "F", pai: "avo-p", mae: "avoh-p" },
    { id: "celso", nome: "Celso", falecido: true, sexo: "M", pai: "avo-p", mae: "avoh-p" },
    { id: "selmo", nome: "Selmo", falecido: true, sexo: "M", pai: "avo-p", mae: "avoh-p" },
    { id: "leandro", nome: "Leandro", completo: "Leandro Mendes Moreira", sexo: "M", foto: "fotos/leandro.jpg", inteiras: ["fotos/leandro-inteira.jpg"], mae: "sandra" },
    { id: "lislane", nome: "Lislane", completo: "Lislane Mendes Moreira", sexo: "F", foto: "fotos/lislane.jpg", inteiras: ["fotos/lislane-inteira.jpg"], mae: "sandra" },
    { id: "tiago-solange", nome: "Tiago", sexo: "M", mae: "solange" },
    { id: "sayonara", nome: "Sayonara", sexo: "F", foto: "fotos/sayonara.jpg", inteiras: ["fotos/sayonara-inteira.webp"], mae: "solange" },
    { id: "surama", nome: "Surama", sexo: "F", mae: "solange" },
    { id: "pai", apelido: "Vovô de Bigode", nome: "Sergio Mendes da Silva", sexo: "M", nasc: "18/04/1944", foto: "fotos/pai.jpg", inteiras: ["fotos/pai-inteira.jpg"], pai: "avo-p", mae: "avoh-p" },
    { id: "mae", apelido: "Vovó Maria", nome: "Maria da Conceição", completo: "Maria da Conceição da Silva", sexo: "F", nasc: "20/05/1946", foto: "fotos/mae.jpg", inteiras: ["fotos/mae-inteira-2.jpg", "fotos/mae-inteira.jpg"], pai: "avo-m", mae: "avoh-m" },
    { id: "avo-p", nome: "Geronimo Mendes", falecido: true, sexo: "M" },
    { id: "avoh-p", nome: "Antonia Mendes", completo: "Antonia Mendes da Silva", falecido: true, sexo: "F" },
    { id: "avo-m", nome: "Manoel", falecido: true, sexo: "M" },
    { id: "avoh-m", nome: "Maria da Conceição Silva", falecido: true, sexo: "F" },
    // Lado da Roberta
    // Tião e os irmãos, do mais velho para o mais novo
    { id: "r-pai", nome: "Tião", completo: "Sebastião Pereira de Araujo (Tião)", foto: "fotos/tiao.jpg", inteiras: ["fotos/tiao-inteira.jpg"], falec: "2014", sexo: "M", pai: "r-avo-p", mae: "r-avoh-p", parentesco: "Pai da Roberta" },
    { id: "manoel", nome: "Manoel", sexo: "M", foto: "fotos/manoel.jpg", inteiras: ["fotos/irmaos-tiao-inteira.jpg"], pai: "r-avo-p", mae: "r-avoh-p", parentesco: "Tio da Roberta" },
    { id: "gilma", nome: "Gilma", sexo: "F", foto: "fotos/gilma.jpg", inteiras: ["fotos/irmaos-tiao-inteira.jpg"], pai: "r-avo-p", mae: "r-avoh-p", parentesco: "Tia da Roberta", historia: "Não se casou. Mora com a irmã Edirce." },
    { id: "teresa", nome: "Tereza", sexo: "F", foto: "fotos/tereza.jpg", inteiras: ["fotos/tereza-inteira.jpg", "fotos/irmaos-tiao-inteira.jpg"], pai: "r-avo-p", mae: "r-avoh-p", parentesco: "Tia da Roberta" },
    { id: "ederson", nome: "Ederson (Jaca)", sexo: "M", foto: "fotos/ederson.jpg", inteiras: ["fotos/irmaos-tiao-inteira.jpg"], pai: "r-avo-p", mae: "r-avoh-p", parentesco: "Tio da Roberta", historia: "Conhecido como Jaca, de Jacaré." },
    { id: "marlene", nome: "Marlene", foto: "fotos/marlene.jpg", inteiras: ["fotos/marlene-inteira.jpg"], sexo: "F", pai: "r-avo-p", mae: "r-avoh-p", parentesco: "Tia da Roberta" },
    { id: "didi", nome: "Edirce (Didi)", sexo: "F", foto: "fotos/didi-2.jpg", inteiras: ["fotos/didi-inteira.jpg", "fotos/irmaos-tiao-inteira.jpg"], pai: "r-avo-p", mae: "r-avoh-p", parentesco: "Tia da Roberta", historia: "Não se casou. Mora com a irmã Gilma." },
    // Outra família do Tião. Nome da mãe da Ainoã ainda não informado.
    { id: "ainoa", nome: "Ainoã", sexo: "F", foto: "fotos/ainoa.jpg", inteiras: ["fotos/ainoa-inteira.jpg"], pai: "r-pai", mae: "r-pai-esposa", parentesco: "Meia-irmã da Roberta" },
    { id: "r-pai-esposa", nome: "Solimar", sexo: "F", foto: "fotos/solimar.jpg", inteiras: ["fotos/solimar-inteira.jpg"], parentesco: "Mãe da Ainoã", lado: "conj" },
    // Filhas do Manoel (ordem de idade não informada)
    { id: "erica", nome: "Érica", sexo: "F", pai: "manoel", parentesco: "Prima da Roberta" },
    { id: "renata", nome: "Renata", sexo: "F", pai: "manoel", parentesco: "Prima da Roberta" },
    // Filhos da Tereza, do mais velho para o mais novo
    { id: "marcio", nome: "Márcio", sexo: "M", mae: "teresa", parentesco: "Primo da Roberta" },
    { id: "fernanda", nome: "Fernanda", sexo: "F", mae: "teresa", parentesco: "Prima da Roberta" },
    { id: "amanda", nome: "Amanda", sexo: "F", mae: "teresa", parentesco: "Prima da Roberta" },
    // Filhos do Ederson (ordem de idade não informada)
    { id: "mateus", nome: "Mateus", sexo: "M", pai: "ederson", parentesco: "Primo da Roberta" },
    { id: "davi", nome: "Davi", sexo: "M", pai: "ederson", parentesco: "Primo da Roberta" },
    // Filhos da Marlene (ordem de idade não informada)
    { id: "tiago-marlene", nome: "Tiago", sexo: "M", mae: "marlene", parentesco: "Primo da Roberta" },
    { id: "ana-carla", nome: "Ana Carla", sexo: "F", mae: "marlene", parentesco: "Prima da Roberta" },
    // Dona Gina e os irmãos, do mais velho para a mais nova
    { id: "otaciano", nome: "Otaciano", completo: "Otaciano Veras Nobre", sexo: "M", falec: "2019", foto: "fotos/otaciano.jpg", inteiras: ["fotos/otaciano-inteira.jpg"], pai: "r-avo-m", mae: "r-avoh-m", parentesco: "Tio da Roberta", historia: "Irmão mais velho da Dona Gina." },
    { id: "r-mae", nome: "Dona Gina", completo: "Genedite Nobre de Araujo (Gina)", nasc: "19/11/1936", foto: "fotos/gina.jpg", inteiras: ["fotos/gina-inteira.jpg"], sexo: "F", pai: "r-avo-m", mae: "r-avoh-m", parentesco: "Mãe da Roberta", historia: "Nome de solteira: Genedite Veras Nobre." },
    { id: "jose-veras", nome: "Tio Zé", completo: "José Veras Nobre (Zé)", sexo: "M", falecido: true, foto: "fotos/tio-ze.jpg", inteiras: ["fotos/tio-ze-inteira.jpg"], pai: "r-avo-m", mae: "r-avoh-m", parentesco: "Tio da Roberta", historia: "Não teve filhos." },
    { id: "nida", nome: "Tia Nida", completo: "Genilda Veras Nobre (Nida)", sexo: "F", foto: "fotos/nida.jpg", inteiras: ["fotos/nida-inteira.jpg"], pai: "r-avo-m", mae: "r-avoh-m", parentesco: "Tia da Roberta", historia: "Irmã mais nova da Dona Gina." },
    // Filhos do Otaciano: a mais velha e o caçula (pode haver outros, que entram entre os dois)
    { id: "franciane", nome: "Franciane", sexo: "F", foto: "fotos/franciane.jpg", inteiras: ["fotos/franciane-inteira.jpg"], pai: "otaciano", parentesco: "Prima da Roberta", historia: "Filha mais velha do Otaciano." },
    { id: "luciano", nome: "Luciano", sexo: "M", idadeDita: { anos: 52, em: "dezembro de 2026" }, foto: "fotos/luciano.jpg", inteiras: ["fotos/luciano-inteira.jpg"], pai: "otaciano", parentesco: "Primo da Roberta", historia: "Filho caçula do Otaciano." },
    // Família da Raquel, filha da Tia Nida (ordem de idade das meninas não informada)
    { id: "raquel", nome: "Raquel", completo: "Raquel Nobre Barreto de Menezes", sexo: "F", nasc: "22/02/1992", foto: "fotos/raquel.jpg", inteiras: ["fotos/raquel-inteira.jpg"], mae: "nida", conjuges: ["werbethe"], parentesco: "Prima da Roberta", historia: "A Roberta praticamente criou a Raquel." },
    { id: "werbethe", nome: "Whebertt", sexo: "M", foto: "fotos/whebertt.jpg", inteiras: ["fotos/whebertt-inteira.jpg"], parentesco: "Marido da Raquel", lado: "conj" },
    { id: "fernanda-raquel", nome: "Fernandinha", completo: "Fernanda (Fernandinha)", sexo: "F", nasc: "2021", idadeDita: { anos: 5, em: "dezembro de 2026" }, foto: "fotos/fernanda-raquel.jpg", inteiras: ["fotos/fernanda-raquel-inteira.jpg"], pai: "werbethe", mae: "raquel", parentesco: "Filha da Raquel" },
    { id: "mariana", nome: "Mariana", sexo: "F", nasc: "2024", idadeDita: { anos: 2, em: "dezembro de 2026" }, foto: "fotos/mariana-raquel.jpg", inteiras: ["fotos/mariana-raquel-inteira.jpg"], pai: "werbethe", mae: "raquel", parentesco: "Filha da Raquel" },
    { id: "r-avo-p", nome: "Tiago", falecido: true, foto: "fotos/tiago.jpg", inteiras: ["fotos/tiago-inteira.jpg"], sexo: "M", parentesco: "Avô paterno da Roberta" },
    { id: "r-avoh-p", nome: "América", falecido: true, foto: "fotos/america.jpg", inteiras: ["fotos/america-inteira.jpg"], sexo: "F", parentesco: "Avó paterna da Roberta" },
    { id: "r-avo-m", nome: "Francisco Nobre", completo: "Francisco Nobre Cavalcante", falecido: true, sexo: "M", parentesco: "Avô materno da Roberta" },
    { id: "r-avoh-m", nome: "Joventina Firme", completo: "Joventina Firme Veras", falecido: true, sexo: "F", parentesco: "Avó materna da Roberta" },
  ],
};
