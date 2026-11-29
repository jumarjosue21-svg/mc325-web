## 4. Integración gráfica

Una forma alternativa de realizar la integración de las expresiones es usando métodos gráficos (Figura 2). El área debajo de la función $f$ entre $x_{i-1}$ y $x_i$ puede aproximarse por medio de la regla del trapecio; así, si el área de la integral hasta el punto $x_{i-1}$ es conocida e igual a $b_{i-1}$, entonces la integral hasta $x_i$ tiene la siguiente forma:

$$s = b_{i-1} + 0,5\bigl(f(x_i) + f(x_{i-1})\bigr)(x_i - x_{i-1}) \tag{19}$$

> **Nota.** Las notas originales escriben $b_i$ en lugar de $b_{i-1}$ y una diferencia en lugar de una suma; la regla del trapecio suma las ordenadas. Además, el procedimiento con polo a distancia $e$ y valor en el punto medio que sigue corresponde al polígono funicular (regla del punto medio) más que a la regla de Simpson.

Un método gráfico puede desarrollarse introduciendo un parámetro $e$, que es la distancia medida a la izquierda del eje $y$. En principio, esta distancia es arbitraria y estará limitada únicamente por la conveniencia de su elección durante el trabajo de integración. De acuerdo con la figura, el segmento $AB$ tiene una pendiente que depende de la abscisa del punto medio $\bar{x}$ ubicado entre $x_{i-1}$ y $x_i$ y del parámetro $e$:

$$m_{AB} = \frac{f(\bar{x})}{e} \tag{20}$$

En el gráfico de la función acumulativa presentado debajo de la función a integrar se aprecia que, al multiplicar esta pendiente por el avance o desplazamiento lineal en $x$, se obtiene

$$S_i = m_{AB}(x_i - x_{i-1}) = \frac{f(\bar{x})}{e}(x_i - x_{i-1}) \tag{21}$$

<script type="text/tikz">
\begin{tikzpicture}[>=latex]
  % ===== Grafico superior: f(x) y polo =====
  \begin{scope}[yshift=5.75cm, x=1.18cm, y=1.15cm]
    % Ejes de referencia x = 0 e y = 0
    \draw[line width=0.7pt] (-2.60,0) -- (6.20,0);
    \draw[line width=0.7pt] (0,-1.02) -- (0,2.55);

    % Lineas punteadas auxiliares en x_{i-1} y x_i
    \draw[line width=0.75pt, dotted, gray!80!black] (2.60,0) -- (2.60,1.507);
    \draw[line width=0.75pt, dotted, gray!80!black] (4.00,0) -- (4.00,0.987);

    % Curva f(x)
    \draw[line width=1.6pt, blue!55!black] plot[smooth] coordinates {
      (0.0,0.950) (0.5,1.359) (1.0,1.668) (1.5,1.806) (2.0,1.756)
      (2.6,1.507) (3.0,1.296) (3.3,1.152) (4.0,0.987) (4.5,1.083)
      (5.0,1.359) (5.5,1.754) (6.0,2.172)
    };

    % Rayo desde el polo hasta el punto medio y ordenada f(bar{x})
    \draw[line width=1.1pt, dashed, red!70!black] (-2.20,0) -- (3.30,1.152);
    \draw[line width=1.2pt, red!70!black] (3.30,0) -- (3.30,1.152);
    \fill[red!70!black] (3.30,1.152) circle (2.2pt);

    % Polo
    \fill[black] (-2.20,0) circle (2.6pt);
    \node[below=3pt, font=\footnotesize] at (-2.20,0) {polo};

    % Cota de distancia polar e (con margen inferior libre)
    \draw[<->, line width=0.9pt, blue!55!black] (-2.16,-0.52) -- (-0.04,-0.52);
    \node[blue!55!black, below=2pt, font=\footnotesize] at (-1.10,-0.52) {$e$};

    % Etiquetas en el grafico superior
    \node[below=2pt, font=\footnotesize] at (2.60,0) {$x_{i-1}$};
    \node[below=2pt, red!70!black, font=\footnotesize] at (3.30,0) {$\bar{x}$};
    \node[below=2pt, font=\footnotesize] at (4.00,0) {$x_i$};
    \node[right=2pt, red!70!black, font=\footnotesize] at (3.30,0.58) {$f(\bar{x})$};

    % Marco izquierdo e inferior y marcas de escala
    \draw[line width=0.8pt] (-2.60,-1.02) -- (-2.60,2.55);
    \draw[line width=0.8pt] (-2.60,-1.02) -- (6.20,-1.02);
    \foreach \x in {-2,-1,0,1,2,3,4,5,6} {
      \draw[line width=0.7pt] (\x,-1.02) -- (\x,-1.13);
    }
    \node[rotate=90, font=\small] at (-3.00,0.78) {$f(x)$};
  \end{scope}

  % ===== Grafico inferior: integral acumulada =====
  \begin{scope}[x=1.18cm, y=0.95cm]
    % Ejes de referencia x = 0 e y = 0
    \draw[line width=0.7pt] (-2.60,0) -- (6.20,0);
    \draw[line width=0.7pt] (0,-0.25) -- (0,4.25);

    % Lineas punteadas de proyeccion y triangulo de pendiente
    \draw[line width=0.75pt, dotted, gray!80!black] (2.60,0) -- (2.60,1.750);
    \draw[line width=0.75pt, dotted, gray!80!black] (4.00,0) -- (4.00,2.600);
    \draw[line width=0.75pt, dotted, gray!80!black] (2.60,1.750) -- (4.00,1.750);

    % Curva de integral acumulada en dos tramos continuos (sin solapar el tramo rojo)
    \draw[line width=1.6pt, blue!55!black] plot[smooth] coordinates {
      (0.0,0.000) (0.8,0.540) (1.6,1.110) (2.1,1.440) (2.6,1.750)
    };
    \draw[line width=1.6pt, blue!55!black] plot[smooth] coordinates {
      (4.0,2.600) (4.5,2.910) (5.0,3.260) (5.5,3.640) (6.0,4.050)
    };

    % Tramo lineal paralelo al rayo y extremos
    \draw[line width=1.9pt, red!70!black] (2.60,1.750) -- (4.00,2.600);
    \fill[red!70!black] (2.60,1.750) circle (1.5pt);
    \fill[red!70!black] (4.00,2.600) circle (1.5pt);

    % Etiquetas del grafico inferior
    \node[anchor=south east, inner sep=2.5pt, font=\footnotesize] at (2.56,1.760) {$b_{i-1}$};
    \node[anchor=north west, inner sep=2.5pt, font=\footnotesize] at (4.04,2.620) {$b_i$};
    \node[below=2pt, font=\footnotesize] at (3.30,1.750) {$x_i - x_{i-1}$};
    \node[red!70!black, align=center, font=\footnotesize] at (1.75,3.02) {pendiente $= f(\bar{x})/e$\\(paralela al rayo)};

    % Marco izquierdo e inferior y marcas de escala
    \draw[line width=0.8pt] (-2.60,-0.25) -- (-2.60,4.25);
    \draw[line width=0.8pt] (-2.60,-0.25) -- (6.20,-0.25);
    \foreach \x in {-2,-1,0,1,2,3,4,5,6} {
      \draw[line width=0.7pt] (\x,-0.25) -- (\x,-0.38) node[below, font=\small] {$\x$};
    }
    \node[font=\small] at (1.80,-1.05) {$x$};
    \node[rotate=90, font=\small] at (-3.00,2.00) {integral acumulada};
  \end{scope}
\end{tikzpicture}
</script>

Figura 2: Método de integración gráfica con polo a la distancia $e$.

Así, el método gráfico consiste en encontrar la pendiente indicada en el gráfico de la función original y luego trasladar esta pendiente al gráfico de la función acumulada en el último punto obtenido de la integración anterior. El producto de esta pendiente por el desplazamiento lineal da el área de la función original hasta ese punto.

### 4.1. Escalas

A menudo, en un dibujo, por las limitaciones de espacio o comodidad visual, no es posible dibujar las magnitudes reales medidas, sino que es necesario usar escalas. Dado que se tienen medidas longitudinales en $x$ y medidas de fuerza, momento o momento reducido en el eje vertical, será necesario usar escalas, es decir, relaciones entre las medidas en el dibujo o medidas en papel y las medidas reales (Figura 3).

<script type="text/tikz">
\begin{tikzpicture}[x=1cm, y=1cm]
  % ===== Panel izquierdo: Medidas reales =====
  \begin{scope}
    \node[font=\small] at (2.35,4.10) {Medidas reales};

    % Ejes
    \draw[line width=0.9pt] (0,0) -- (0,3.50);
    \draw[line width=0.9pt] (0,0) -- (4.80,0);

    % Proyecciones punteadas
    \draw[line width=0.75pt, dotted, gray!80!black] (1.80,0) -- (1.80,1.15) -- (0,1.15);
    \draw[line width=0.75pt, dotted, gray!80!black] (3.60,0) -- (3.60,2.75) -- (0,2.75);

    % Poligonal
    \draw[line width=1.7pt, blue!55!black] (0,0.35) -- (1.80,1.15) -- (3.60,2.75);

    % Etiquetas
    \node[below=3pt, font=\small] at (0,0) {$0$};
    \node[below=3pt, font=\small] at (1.80,0) {$x_{i-1}$};
    \node[below=3pt, font=\small] at (3.60,0) {$x_i$};
    \node[left=3pt, font=\small] at (0,1.15) {$y_{i-1}$};
    \node[left=3pt, font=\small] at (0,2.75) {$y_i$};
  \end{scope}

  % ===== Panel derecho: Medidas de dibujo =====
  \begin{scope}[xshift=6.20cm]
    \node[font=\small] at (2.35,4.10) {Medidas de dibujo};

    % Ejes
    \draw[line width=0.9pt] (0,0) -- (0,3.50);
    \draw[line width=0.9pt] (0,0) -- (4.80,0);

    % Proyecciones punteadas
    \draw[line width=0.75pt, dotted, gray!80!black] (1.80,0) -- (1.80,1.15) -- (0,1.15);
    \draw[line width=0.75pt, dotted, gray!80!black] (3.60,0) -- (3.60,2.75) -- (0,2.75);

    % Poligonal
    \draw[line width=1.7pt, blue!55!black] (0,0.35) -- (1.80,1.15) -- (3.60,2.75);

    % Etiquetas
    \node[below=3pt, font=\small] at (0,0) {$0$};
    \node[below=3pt, font=\small] at (1.80,0) {$a_{i-1}$};
    \node[below=3pt, font=\small] at (3.60,0) {$a_i$};
    \node[left=3pt, font=\small] at (0,1.15) {$b_{i-1}$};
    \node[left=3pt, font=\small] at (0,2.75) {$b_i$};
  \end{scope}
\end{tikzpicture}
</script>

Figura 3: Escalas de medidas reales vs. medidas de dibujo.

Escala horizontal y escala vertical:

$$E_x = \frac{\text{medidas reales}}{\text{medidas dibujo}} = \frac{x_i}{a_i} \tag{22}$$

$$E_y = \frac{\text{medidas reales}}{\text{medidas dibujo}} = \frac{y_i}{b_i} \tag{23}$$

La integración de una función $f$ con medidas de dibujo producirá un resultado numérico que contiene una constante de integración y una sumatoria:

$$s = c_0 + \frac{b_1}{e}(a_1 - a_0) + \frac{b_2}{e}(a_2 - a_1) + \dots + \frac{b_n}{e}(a_n - a_{n-1}) \tag{24}$$

$$s = c_0 + \frac{b_1}{e}\Delta a_1 + \frac{b_2}{e}\Delta a_2 + \dots + \frac{b_n}{e}\Delta a_n \tag{25}$$

$$s = c_0 + \frac{y_1}{E_x E_y e}\Delta x_1 + \frac{y_2}{E_x E_y e}\Delta x_2 + \dots + \frac{y_n}{E_x E_y e}\Delta x_n \tag{26}$$

Si la medida de la constante de integración se hace de tal forma que exista una escala que relaciona su valor en el dibujo con su valor real, esta se puede expresar así:

$$E_z = \frac{z_0}{c_0} \tag{27}$$

Así, se tiene la expresión

$$s = \frac{z_0}{E_z} + \frac{y_1}{E_x E_y e}\Delta x_1 + \dots + \frac{y_n}{E_x E_y e}\Delta x_n \tag{28}$$

Evidentemente, la escala utilizada para la constante de integración no puede ser arbitraria para que el método tenga utilidad. Así, la escala de la constante de integración deberá ser:

$$E_z = E_x E_y e \tag{29}$$

> **Nota.** Con $E_x = 0,5\text{ m/cm}$, $E_y = 5\text{ kN/cm}$ y $e = 4\text{ cm}$ resulta $E_z = 0,5 \times 5 \times 4 = 10\text{ kN}\cdot\text{m/cm}$: $1\text{ cm}$ de ordenada en la curva acumulada equivale a $10\text{ kN}\cdot\text{m}$. Si en el ejemplo de la sección 5 se integrara gráficamente $M/EI$, la escala vertical $E_y$ tendría unidades de curvatura ($\text{rad/m}$ por $\text{cm}$) y $E_z$ de $\text{rad}$ por $\text{cm}$.