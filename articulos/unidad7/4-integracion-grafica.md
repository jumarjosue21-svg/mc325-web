> **Resumen.** Se desarrolla el método geométrico de integración gráfica mediante el trazado del polígono funicular con distancia polar $e$. Se deduce la relación fundamental entre las escalas de dibujo horizontal ($E_x$), vertical ($E_y$) y acumulada ($E_z = E_x E_y e$), acompañada de una tabla práctica para seleccionar escalas en láminas de dibujo técnico.

## 1. Fundamento geométrico del polígono funicular

Una forma alternativa de realizar la integración sucesiva de las ecuaciones diferenciales de la viga es usando métodos gráficos (Fig. 1). Analíticamente, el área debajo de la función $f(x)$ entre $x_{i-1}$ y $x_i$ puede aproximarse por medio de la regla del trapecio; así, si el valor de la integral acumulada hasta el punto $x_{i-1}$ es conocido e igual a $b_{i-1}$, entonces la integral hasta $x_i$ tiene la siguiente forma:

$$s=b_{i-1}+0{,}5\left[f(x_i)+f(x_{i-1})\right](x_i-x_{i-1}) \tag{19}$$

Para ejecutar esta suma gráficamente sin realizar cálculos aritméticos en cada tramo, se introduce un parámetro geométrico $e$ denominado **distancia polar**, que es la distancia horizontal medida a la izquierda del eje $y$ hasta un punto fijo llamado **polo** $P$. En principio, esta distancia es arbitraria y estará limitada únicamente por la conveniencia de su elección durante el trabajo de integración (evitando rayos demasiado inclinados o casi horizontales).

De acuerdo con la Fig. 1, el rayo que une el polo con la ordenada correspondiente al punto medio $\bar{x}$ del intervalo $[x_{i-1}, x_i]$ tiene una pendiente que depende de $f(\bar{x})$ y del parámetro $e$:

$$m_{AB}=\frac{f(\bar{x})}{e} \tag{20}$$

En el gráfico de la función acumulativa presentado debajo de la función a integrar se traza un segmento paralelo a dicho rayo a partir del punto anterior $(x_{i-1}, b_{i-1})$. Por semejanza de triángulos, al multiplicar esta pendiente por el avance lineal en $x$, se obtiene el incremento vertical $S_i$:

$$S_i=m_{AB}(x_i-x_{i-1})=\frac{f(\bar{x})}{e}(x_i-x_{i-1}) \tag{21}$$

> **Comentario técnico.** Mientras la ecuación (19) corresponde a la regla del trapecio, el trazado geométrico de la Fig. 1 usando el valor en el punto medio $f(\bar{x})$ corresponde a la **regla del punto medio** (polígono funicular). Para funciones lineales (como una carga triangular o un cortante lineal), ambos métodos son **exactos**; para curvas suaves como $M(x)/EI(x)$, subdividir en tramos estrechos hace que la poligonal envuelva con gran precisión a la curva integral real.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,x=0.9cm,y=0.9cm]
% funci\'on f(x)
\draw[->] (-2.5,0)--(7,0) node[right]{$x$};
\draw[->] (0,-0.2)--(0,3) node[above]{$f(x)$};
\draw[thick,blue] plot[smooth] coordinates {(1,1)(2,1.4)(3,1.6)(4,1.5)(5,1.1)};
\fill (-2,0) circle(2pt) node[below]{polo};
\draw[<->] (-2,-0.4)--(0,-0.4) node[midway,below]{$e$};
\draw[red] (-2,0)--(0,1.6);
\draw[dashed] (0,1.6)--(3,1.6) node[right]{$f(\bar x)$};
\draw[dashed] (2,0)--(2,1.4); \draw[dashed] (3,0)--(3,1.6); \draw[dashed] (4,0)--(4,1.5);
\node[below] at (2,0) {$x_{i-1}$}; \node[below] at (3,0.0) {$\bar x$}; \node[below] at (4,0) {$x_i$};
\draw[<->] (2,2.2)--(4,2.2) node[midway,above]{$x_i-x_{i-1}$};
% acumulada
\begin{scope}[yshift=-5.5cm]
\draw[->] (-2.5,0)--(7,0) node[right]{$x$};
\draw[->] (0,-0.2)--(0,3.4) node[above]{integral acumulada};
\foreach \x in {-2,-1,0,1,2,3,4,5,6}{\draw (\x,0.06)--(\x,-0.06) node[below,font=\scriptsize]{\x};}
\draw[thick,blue] plot[smooth] coordinates {(0,0)(1,0.2)(2,0.5)(4,2.1)(5,2.9)(6,3.2)};
\fill (2,0.5) circle(2pt) node[left]{$b_{i-1}$}; \fill (4,2.1) circle(2pt) node[right]{$b_i$};
\draw[red] (2,0.5)--(4,2.1);
\node[red,font=\small] at (4.3,1.0) {pendiente $=f(\bar x)/e$};
\node[red,font=\small] at (4.3,0.55) {(paralela al rayo)};
\end{scope}
\end{tikzpicture}
</script>

Figura 1: Método de integración gráfica con polo a la distancia $e$.

Así, el procedimiento gráfico se resume en proyectar horizontalmente la ordenada media $f(\bar{x})$ hacia el eje vertical, unir ese punto con el polo situado a distancia $e$, y trasladar esa dirección paralelamente al diagrama inferior desde el último vértice conocido.

## 2. Tratamiento de escalas de dibujo

A menudo, por las limitaciones de espacio en el papel o comodidad visual, no es posible dibujar las magnitudes físicas reales en relación $1:1$, sino que es necesario definir escalas. Dado que se tienen medidas longitudinales en $x$ y medidas de carga, cortante, momento o momento reducido en el eje vertical, las escalas se definen como el cociente entre la magnitud física real y su longitud dibujada en el papel (Fig. 2).

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\begin{scope}
\node at (2,3.2) {\textbf{Medidas reales}};
\draw[->] (0,0)--(4.5,0); \draw[->] (0,0)--(0,2.8);
\draw[thick,blue] (0.8,0.5)..controls (1.6,1.6) and (2.6,1.8)..(3.6,2.2);
\draw[dashed] (1,0)--(1,0.7); \draw[dashed] (3.4,0)--(3.4,2.1);
\draw[dashed] (0,0.7)--(1,0.7); \draw[dashed] (0,2.1)--(3.4,2.1);
\node[below] at (1,0){$x_{i-1}$}; \node[below] at (3.4,0){$x_i$};
\node[left] at (0,0.7){$y_{i-1}$}; \node[left] at (0,2.1){$y_i$}; \node[below left] at (0,0){$0$};
\end{scope}
\begin{scope}[xshift=7cm]
\node at (2,3.2) {\textbf{Medidas de dibujo}};
\draw[->] (0,0)--(4.5,0); \draw[->] (0,0)--(0,2.8);
\draw[thick,blue] (0.8,0.4)..controls (1.6,1.2) and (2.6,1.4)..(3.6,1.7);
\draw[dashed] (1,0)--(1,0.5); \draw[dashed] (3.4,0)--(3.4,1.6);
\draw[dashed] (0,0.5)--(1,0.5); \draw[dashed] (0,1.6)--(3.4,1.6);
\node[below] at (1,0){$a_{i-1}$}; \node[below] at (3.4,0){$a_i$};
\node[left] at (0,0.5){$b_{i-1}$}; \node[left] at (0,1.6){$b_i$}; \node[below left] at (0,0){$0$};
\end{scope}
\end{tikzpicture}
</script>

Figura 2: Escalas de medidas reales vs. medidas de dibujo.

Escala horizontal $E_x$ y escala vertical $E_y$:

$$E_x=\frac{\text{medidas reales}}{\text{medidas dibujo}}=\frac{x_i}{a_i} \tag{22}$$

$$E_y=\frac{\text{medidas reales}}{\text{medidas dibujo}}=\frac{y_i}{b_i} \tag{23}$$

La integración gráfica de una función $f$ utilizando medidas de dibujo ($a_i, b_i$) y distancia polar $e$ (medida también en unidades de dibujo, por ejemplo $\text{cm}$) producirá una ordenada dibujada $s$ que contiene una constante de integración dibujada $c_0$ y una sumatoria de incrementos:

$$s=c_0+\frac{b_1}{e}(a_1-a_0)+\frac{b_2}{e}(a_2-a_1)+\cdots+\frac{b_n}{e}(a_n-a_{n-1}) \tag{24}$$

$$s=c_0+\frac{b_1}{e}\Delta a_1+\frac{b_2}{e}\Delta a_2+\cdots+\frac{b_n}{e}\Delta a_n \tag{25}$$

Sustituyendo $b_i = y_i / E_y$ y $\Delta a_i = \Delta x_i / E_x$:

$$s=c_0+\frac{y_1}{E_xE_ye}\Delta x_1+\frac{y_2}{E_xE_ye}\Delta x_2+\cdots+\frac{y_n}{E_xE_ye}\Delta x_n \tag{26}$$

Si la medida de la constante de integración se dibuja de tal forma que exista una escala $E_z$ que relacione su valor físico real $z_0$ con su medida en el papel $c_0$:

$$E_z=\frac{z_0}{c_0} \tag{27}$$

Así, se tiene la expresión

$$s=\frac{z_0}{E_z}+\frac{y_1}{E_xE_ye}\Delta x_1+\cdots+\frac{y_n}{E_xE_ye}\Delta x_n \tag{28}$$

Evidentemente, la escala utilizada para la constante de integración no puede ser arbitraria para que todo el diagrama acumulado quede expresado en una única escala uniforme. Por lo tanto, la escala de la función integral resultante debe ser:

$$E_z=E_xE_ye \tag{29}$$

## 3. Guía práctica de escalas en la cadena de integración

Cuando se encadenan cuatro integraciones gráficas sucesivas ($q \to V \to M \to M/EI \to \theta \to w$), la ecuación (29) permite elegir la distancia polar $e$ en cada paso para que la escala resultante $E_z$ sea un número redondo y cómodo de leer con escalímetro.

**Tabla 1:** Escalas en cada etapa de la integración gráfica ($E_z = E_x \cdot E_y \cdot e$)

| Etapa de integración | Magnitud integrada ($y_i$) | Unidad típica de $E_y$ | Magnitud resultante ($z_i$) | Unidad resultante de $E_z$ |
|---|---|---|---|---|
| **1. Carga $\to$ Cortante** | Carga $q(x)$ | $\text{kN/m por cm}$ | Cortante $V(x)$ | $\text{kN por cm}$ |
| **2. Cortante $\to$ Momento** | Cortante $V(x)$ | $\text{kN por cm}$ | Momento $M(x)$ | $\text{kN}\cdot\text{m por cm}$ |
| **3. Momento reducido $\to$ Giro** | Curvatura $M/EI$ | $\text{rad/m por cm}$ | Giro $\theta(x)$ | $\text{rad por cm}$ |
| **4. Giro $\to$ Deflexión** | Giro $\theta(x)$ | $\text{rad por cm}$ | Deflexión $w(x)$ | $\text{m por cm}$ |

> **Ejemplo numérico de selección de escala.** Supóngase una viga de $L = 5\text{ m}$ dibujada en $10\text{ cm}$ ($E_x = 0{,}5\text{ m/cm}$) con un diagrama de cortante dibujado a escala $E_y = 5\text{ kN/cm}$. Si se elige una distancia polar $e = 4\text{ cm}$, la escala del diagrama de momentos flectores resulta $E_z = 0{,}5 \times 5 \times 4 = 10\text{ kN}\cdot\text{m/cm}$, de modo que cada centímetro medido verticalmente en el polígono funicular equivale exactamente a $10\text{ kN}\cdot\text{m}$. En una viga simplemente apoyada, la recta de cierre que une los extremos del diagrama de momentos (o de deflexiones) fija automáticamente el eje de referencia inclinado y determina las constantes $V_0$ y $\theta_0$.