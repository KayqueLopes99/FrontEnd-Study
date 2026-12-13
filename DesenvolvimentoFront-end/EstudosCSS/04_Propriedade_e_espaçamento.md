## Propriedades de Dimensionamento e Espaçamento
+40XP
### Largura e Altura
As propriedades `width` e `height` definem, respectivamente, a largura e a altura de um elemento. Elas podem usar unidades fixas, como `px`, ou relativas, como `%`, `vw` e `vh`.

```css
.caixa {
	width: 50%;
	height: 200px;
}
```

### Altura e Largura Máxima e Mínima
`min-width` e `min-height` definem o tamanho mínimo de um elemento. `max-width` e `max-height` limitam seu tamanho máximo, sendo úteis para criar layouts responsivos.

```css
img {
	width: 100%;
	max-width: 600px;
	height: auto;
}
```

---
![alt text](image.png)

---


### Margin
`margin` cria espaço externo ao elemento, separando-o dos elementos próximos. Pense nela como o espaço vazio entre uma caixa e as outras caixas ao seu redor.

É possível definir o espaço de cada lado separadamente (`margin-top`, `margin-right`, `margin-bottom` e `margin-left`) ou usar a forma abreviada. No exemplo abaixo, `16px` aplica espaço acima e abaixo, enquanto `auto` centraliza o elemento horizontalmente.

```css
.card {
	margin: 16px auto;
}
```

### Padding
`padding` cria espaço interno ao elemento, entre o conteúdo e a borda. Pense nele como o preenchimento dentro de uma caixa: ele afasta o texto ou a imagem das bordas.

Assim como `margin`, o `padding` pode ser definido para cada lado individualmente (`padding-top`, `padding-right`, `padding-bottom` e `padding-left`) ou com a forma abreviada. No exemplo abaixo, `24px` cria o mesmo espaço interno em todos os lados.

```css
.card {
	padding: 24px;
}
```

### Box Sizing
`box-sizing` define como `width` e `height` são calculadas. Com `border-box`, o tamanho informado inclui o conteúdo, o `padding` e a borda, facilitando o controle do layout.

```css
* {
	box-sizing: border-box;
}
```
