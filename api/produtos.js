const produto = {
  id: 1,
  title: 'Caneca do programador',
  price: 39.9,
  image: 'https://www.aquitemcaneca.com.br/caneca-tradicional-personalizada-amor-de-natal?srsltid=AY6E962f4qNOJaGYgyar6Qd-Kqks5h3-B6MgCwPUUUv9DdxqkV58c58g'
};

export function GET() {
  return Response.json(produto);
}