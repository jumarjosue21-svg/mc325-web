## 5. Problemas resueltos

### 5.1. Ejemplo: viga simplemente apoyada con carga triangular

Calcular la deflexión máxima de la viga de sección variablemente continua mostrada en la Figura 4, que está sometida a la acción de una carga que varía linealmente desde $q_1$ hasta $q_2$. Considere los siguientes valores: $q_1 = 0$, $q_2 = 20\text{ kN/m}$, $h_1 = 0,20\text{ m}$, $h_2 = 0,5\text{ m}$, $L = 5\text{ m}$, $E = 200\text{ GPa}$.

**Solución.** La viga se divide en $40$ tramos de $\Delta x = 0,125\text{ m}$ y se aplican las ecuaciones (13)–(16) y la corrección del giro inicial, con $q(x) = 4x\text{ kN/m}$, $h(x) = 0,20 + 0,06x\text{ m}$ e $I(x) = bh^3/12$. La tabla completa se muestra en la Tabla 8 del Apéndice A. Los diagramas de carga, cortante, momento flector, momento reducido, giro y deflexión se muestran en las Figuras 5, 6 y 7.

**Resultados obtenidos.** De la tabla: $V_0 = 16,6719\text{ kN}$; momento máximo $M = 32,0742\text{ kN}\cdot\text{m}$ en $x = 2,875\text{ m}$ (donde $V$ cambia de signo); giro en el apoyo izquierdo $\theta(0) = -4,058\text{E}-07$; giro en el apoyo derecho $\theta(L) = +2,697\text{E}-07$; deflexión máxima $\vert{}w\vert{} = 5,045\text{E}-07$ en $x = 2,25\text{ m}$, donde el giro se anula (interpolando, $x \approx 2,21\text{ m}$).

> **Nota. Sobre unidades.** $M/EI = 5,593\text{E}-08$ en $x = 0,125\text{ m}$ solo se obtiene con $M$ en $\text{kN}\cdot\text{m}$ y $EI$ en $\text{N}\cdot\text{m}^2$ ($E = 200\text{E}9\text{ Pa}$): las columnas $M/EI$, $\theta'$, $w'$, $\theta$ y $w$ de la tabla están en unidades mixtas y deben multiplicarse por $10^3$ para expresarse en $\text{rad}$ y $\text{m}$. Con unidades coherentes, la deflexión máxima es $5,045\text{E}-04\text{ m} = 0,505\text{ mm}$ (Tabla 3).

<script type="text/tikz">
\begin{tikzpicture}[>=latex, x=1cm, y=1cm]
  % ===== (a) Viga con carga triangular =====
  \begin{scope}
    % Cuerpo de la viga de seccion variable (h1 : h2 = 0.56 : 1.40 = 1 : 2.5)
    \fill[blue!25!white, fill opacity=0.38]
      (0,0) -- (8.40,0) -- (8.40,-1.40) -- (0,-0.56) -- cycle;
    \draw[line width=1.6pt]
      (0,0) -- (8.40,0) -- (8.40,-1.40) -- (0,-0.56) -- cycle;

    % Carga triangular distribuida q1 -> q2
    \draw[line width=1.0pt, red!75!black!75] (0,0) -- (8.40,2.00);
    \foreach \x/\y in {0.84/0.20, 1.68/0.40, 2.52/0.60, 3.36/0.80, 4.20/1.00, 5.04/1.20, 5.88/1.40, 6.72/1.60, 7.56/1.80, 8.40/2.00} {
      \draw[->, line width=0.85pt, red!75!black!75] (\x,\y) -- (\x,0.03);
    }
    \node[red!75!black!80] at (-0.42,0.36) {$q_1$};
    \node[red!75!black!80] at (8.78,2.24) {$q_2$};

    % Apoyo articulado izquierdo y apoyo movil derecho
    \fill[violet!55!black] (0,-0.56) -- (-0.25,-1.02) -- (0.25,-1.02) -- cycle;
    \fill[violet!55!black] (8.40,-1.59) ellipse (0.23 and 0.19);

    % Etiquetas de peraltes h1 y h2
    \node[left=6pt] at (0,-0.28) {$h_1$};
    \node[right=6pt] at (8.40,-0.70) {$h_2$};

    % Cota de longitud total L
    \draw[line width=0.75pt] (0,-2.22) -- (3.92,-2.22);
    \draw[line width=0.75pt] (4.48,-2.22) -- (8.40,-2.22);
    \node at (4.20,-2.22) {$L$};
  \end{scope}

  % ===== (b) Discretizacion en 10 tramos de longitud Delta x =====
  \begin{scope}[yshift=-4.65cm]
    % Divisiones verticales internas
    \foreach \x/\yb in {0.84/-0.644, 1.68/-0.728, 2.52/-0.812, 3.36/-0.896, 4.20/-0.980, 5.04/-1.064, 5.88/-1.148, 6.72/-1.232, 7.56/-1.316} {
      \draw[line width=0.75pt, gray!80] (\x,0) -- (\x,\yb);
    }

    % Contorno de la viga
    \draw[line width=1.6pt]
      (0,0) -- (8.40,0) -- (8.40,-1.40) -- (0,-0.56) -- cycle;

    % Apoyos
    \fill[violet!55!black] (0,-0.56) -- (-0.25,-1.02) -- (0.25,-1.02) -- cycle;
    \fill[violet!55!black] (8.40,-1.59) ellipse (0.23 and 0.19);

    % Etiquetas Delta x en los 10 intervalos
    \foreach \x/\y in {0.48/-0.90, 1.26/-0.99, 2.10/-1.07, 2.94/-1.16, 3.78/-1.24, 4.62/-1.33, 5.46/-1.41, 6.30/-1.50, 7.14/-1.58, 7.90/-1.66} {
      \node[font=\small] at (\x,\y) {$\Delta x$};
    }

    % Etiquetas de peraltes h1 y h2
    \node[left=6pt] at (0,-0.28) {$h_1$};
    \node[right=6pt] at (8.40,-0.70) {$h_2$};

    % Cota de longitud total L
    \draw[line width=0.75pt] (0,-2.35) -- (3.92,-2.35);
    \draw[line width=0.75pt] (4.48,-2.35) -- (8.40,-2.35);
    \node at (4.20,-2.35) {$L$};
  \end{scope}
\end{tikzpicture}
</script>

Figura 4: Viga del ejemplo: (a) viga con la carga triangular; (b) discretización en tramos de longitud $\Delta x$. El ancho $b = 0,25\text{ m}$ no figura en el enunciado; se dedujo de $I(0) = 1,667 \times 10^{-4}\text{ m}^4$ de la tabla.

<script type="text/tikz">
\begin{tikzpicture}[>=latex]
  % ===== Panel izquierdo: Carga =====
  \begin{scope}[yshift=0.17cm, x=1.0cm, y=0.17cm]
    \node[font=\small] at (2.50,23.4) {Carga};

    % Curva q(x) = 4x
    \draw[line width=1.6pt, blue!55!black] (0,0) -- (5,20);

    % Ejes izquierdo e inferior
    \draw[line width=0.8pt] (-0.25,-1.0) -- (-0.25,21.0);
    \draw[line width=0.8pt] (-0.25,-1.0) -- (5.25,-1.0);

    % Marcas de escala
    \foreach \x in {0,1,2,3,4,5} {
      \draw[line width=0.7pt] (\x,-1.0) -- (\x,-1.8) node[below, font=\small] {$\x$};
    }
    \foreach \y in {0,5,10,15,20} {
      \draw[line width=0.7pt] (-0.25,\y) -- (-0.39,\y) node[left, font=\small] {$\y$};
    }

    % Etiquetas de ejes
    \node[font=\small] at (2.50,-5.6) {$x$ (m)};
    \node[rotate=90, font=\small] at (-1.25,10.0) {Carga $q$ (kN/m)};
  \end{scope}

  % ===== Panel derecho: Cortante =====
  \begin{scope}[xshift=7.60cm, yshift=2.448cm, x=1.0cm, y=0.068cm]
    \node[font=\small] at (2.50,25.0) {Cortante};

    % Linea de referencia V = 0
    \draw[line width=0.7pt] (-0.25,0) -- (5.25,0);

    % Curva V(x) (datos de la Tabla 8)
    \draw[line width=1.6pt, blue!55!black] plot[smooth] coordinates {
      (0.00,16.67) (0.50,16.17) (1.00,14.67) (1.50,12.17) (2.00,8.67)
      (2.50,4.17) (2.875,0.14) (3.00,-1.33) (3.50,-7.83) (4.00,-15.33)
      (4.50,-23.83) (5.00,-33.33)
    };

    % Ejes izquierdo e inferior
    \draw[line width=0.8pt] (-0.25,-36.0) -- (-0.25,19.0);
    \draw[line width=0.8pt] (-0.25,-36.0) -- (5.25,-36.0);

    % Marcas de escala
    \foreach \x in {0,1,2,3,4,5} {
      \draw[line width=0.7pt] (\x,-36.0) -- (\x,-38.0) node[below, font=\small] {$\x$};
    }
    \foreach \y in {-30,-20,-10,0,10} {
      \draw[line width=0.7pt] (-0.25,\y) -- (-0.39,\y) node[left, font=\small] {$\y$};
    }

    % Etiquetas de ejes
    \node[font=\small] at (2.50,-47.5) {$x$ (m)};
    \node[rotate=90, font=\small] at (-1.42,-8.5) {Cortante $V$ (kN)};
  \end{scope}
\end{tikzpicture}
</script>

Figura 5: Diagrama de cargas y diagrama de fuerzas cortantes.

**Tabla 3:** Resultados del ejemplo.

| Magnitud | Valor de la tabla | Con unidades coherentes | Unidad |
| --- | ---: | ---: | --- |
| $V_0$ | $16,6719$ | $16,6719$ | $\text{kN}$ |
| $M_{\text{máx}}$ | $32,0742$ | $32,0742$ | $\text{kN}\cdot\text{m}$ |
| $\theta(0)$ | $-4,058\text{E}-07$ | $-4,058\text{E}-04$ | $\text{rad}$ |
| $\theta(L)$ | $+2,697\text{E}-07$ | $+2,697\text{E}-04$ | $\text{rad}$ |
| $\vert{}w\vert{}_{\text{máx}}\;(n = 40)$ | $5,045\text{E}-07$ | $5,045\text{E}-04\;(0,505\text{ mm})$ | $\text{m}$ |

<script type="text/tikz">
\begin{tikzpicture}[>=latex]
  % ===== Panel izquierdo: Momento flector =====
  \begin{scope}[yshift=0.170cm, x=1.0cm, y=0.106cm]
    \node[font=\small] at (2.50,37.5) {Momento flector};

    % Curva M(x) (datos de la Tabla 8)
    \draw[line width=1.6pt, blue!55!black] plot[smooth] coordinates {
      (0.00,0.00) (0.50,8.25) (1.00,16.00) (1.50,22.75) (2.00,28.00)
      (2.50,31.25) (2.875,32.07) (3.00,32.00) (3.50,29.75) (4.00,24.00)
      (4.50,14.25) (5.00,0.00)
    };

    % Ejes izquierdo e inferior
    \draw[line width=0.8pt] (-0.25,-1.6) -- (-0.25,33.8);
    \draw[line width=0.8pt] (-0.25,-1.6) -- (5.25,-1.6);

    % Marcas de escala
    \foreach \x in {0,1,2,3,4,5} {
      \draw[line width=0.7pt] (\x,-1.6) -- (\x,-2.9) node[below, font=\small] {$\x$};
    }
    \foreach \y in {0,10,20,30} {
      \draw[line width=0.7pt] (-0.25,\y) -- (-0.39,\y) node[left, font=\small] {$\y$};
    }

    % Etiquetas de ejes
    \node[font=\small] at (2.50,-9.0) {$x$ (m)};
    \node[rotate=90, font=\small] at (-1.28,16.1) {Momento $M$ (kN$\cdot$m)};
  \end{scope}

  % ===== Panel derecho: Momento reducido =====
  \begin{scope}[xshift=7.60cm, yshift=0.166cm, x=1.0cm, y=1.506cm]
    \node[font=\small] at (2.50,2.64) {Momento reducido};

    % Curva M/EI (datos de la Tabla 8, en unidades de 10^-7)
    \draw[line width=1.6pt, blue!55!black] plot[smooth] coordinates {
      (0.000,0.000) (0.125,0.559) (0.250,1.004) (0.375,1.354) (0.500,1.627)
      (0.750,1.994) (1.000,2.185) (1.250,2.254) (1.375,2.255) (1.500,2.239)
      (1.750,2.165) (2.000,2.051) (2.500,1.749) (3.000,1.400) (3.500,1.036)
      (4.000,0.676) (4.500,0.329) (5.000,0.000)
    };

    % Ejes izquierdo e inferior
    \draw[line width=0.8pt] (-0.25,-0.11) -- (-0.25,2.38);
    \draw[line width=0.8pt] (-0.25,-0.11) -- (5.25,-0.11);

    % Marcas de escala
    \foreach \x in {0,1,2,3,4,5} {
      \draw[line width=0.7pt] (\x,-0.11) -- (\x,-0.20) node[below, font=\small] {$\x$};
    }
    \foreach \y in {0.0,0.5,1.0,1.5,2.0} {
      \draw[line width=0.7pt] (-0.25,\y) -- (-0.39,\y) node[left, font=\small] {$\y$};
    }

    % Etiquetas de ejes
    \node[font=\small] at (2.50,-0.63) {$x$ (m)};
    \node[rotate=90, font=\small] at (-1.34,1.135) {$M/EI \; (\times 10^{-7})$};
  \end{scope}
\end{tikzpicture}
</script>

Figura 6: Diagrama de momentos flectores y de momentos reducidos (unidades de la tabla).

<script type="text/tikz">
\begin{tikzpicture}[>=latex]
  % ===== Panel izquierdo: Giro =====
  \begin{scope}[yshift=2.213cm, x=1.0cm, y=0.503cm]
    \node[font=\small] at (2.50,3.85) {Giro};

    % Linea de referencia theta = 0
    \draw[line width=0.7pt] (-0.25,0) -- (5.25,0);

    % Curva theta(x) (datos de la Tabla 8, en unidades de 10^-7)
    \draw[line width=1.6pt, blue!55!black] plot[smooth] coordinates {
      (0.00,-4.058) (0.25,-3.925) (0.50,-3.591) (0.75,-3.135) (1.00,-2.611)
      (1.25,-2.054) (1.50,-1.492) (1.75,-0.940) (2.00,-0.413) (2.25,0.082)
      (2.50,0.540) (2.75,0.956) (3.00,1.328) (3.25,1.655) (3.50,1.937)
      (3.75,2.174) (4.00,2.365) (4.25,2.512) (4.50,2.616) (4.75,2.677)
      (5.00,2.697)
    };

    % Ejes izquierdo e inferior
    \draw[line width=0.8pt] (-0.25,-4.40) -- (-0.25,3.05);
    \draw[line width=0.8pt] (-0.25,-4.40) -- (5.25,-4.40);

    % Marcas de escala
    \foreach \x in {0,1,2,3,4,5} {
      \draw[line width=0.7pt] (\x,-4.40) -- (\x,-4.67) node[below, font=\small] {$\x$};
    }
    \foreach \y in {-4,-2,0,2} {
      \draw[line width=0.7pt] (-0.25,\y) -- (-0.39,\y) node[left, font=\small] {$\y$};
    }

    % Etiquetas de ejes
    \node[font=\small] at (2.50,-5.95) {$x$ (m)};
    \node[rotate=90, font=\small] at (-1.32,-0.68) {Giro $\theta \; (\times 10^{-7})$};
  \end{scope}

  % ===== Panel derecho: Deflexion =====
  \begin{scope}[xshift=7.60cm, yshift=3.562cm, x=1.0cm, y=0.672cm]
    \node[font=\small] at (2.50,0.88) {Deflexi\'on};

    % Linea de referencia w = 0
    \draw[line width=0.7pt] (-0.25,0) -- (5.25,0);

    % Curva w(x) (datos de la Tabla 8, en unidades de 10^-7)
    \draw[line width=1.6pt, blue!55!black] plot[smooth] coordinates {
      (0.00,0.000) (0.25,-1.002) (0.50,-1.944) (0.75,-2.786) (1.00,-3.505)
      (1.25,-4.088) (1.50,-4.532) (1.75,-4.835) (2.00,-5.004) (2.25,-5.045)
      (2.50,-4.966) (2.75,-4.779) (3.00,-4.493) (3.25,-4.119) (3.50,-3.669)
      (3.75,-3.155) (4.00,-2.587) (4.25,-1.976) (4.50,-1.335) (4.75,-0.672)
      (5.00,0.000)
    };

    % Ejes izquierdo e inferior
    \draw[line width=0.8pt] (-0.25,-5.30) -- (-0.25,0.28);
    \draw[line width=0.8pt] (-0.25,-5.30) -- (5.25,-5.30);

    % Marcas de escala
    \foreach \x in {0,1,2,3,4,5} {
      \draw[line width=0.7pt] (\x,-5.30) -- (\x,-5.50) node[below, font=\small] {$\x$};
    }
    \foreach \y in {-5,-4,-3,-2,-1,0} {
      \draw[line width=0.7pt] (-0.25,\y) -- (-0.39,\y) node[left, font=\small] {$\y$};
    }

    % Etiquetas de ejes
    \node[font=\small] at (2.50,-6.46) {$x$ (m)};
    \node[rotate=90, font=\small] at (-1.32,-2.51) {Deflexi\'on $w \; (\times 10^{-7})$};
  \end{scope}
\end{tikzpicture}
</script>

Figura 7: Diagrama de giros y de deflexiones (unidades de la tabla).

#### Una fila calculada a mano

> **Nota.** Para comprobar el método se repite la fila $x = 0,125\text{ m}$ de la tabla ($\Delta x = 0,125\text{ m}$; $q = 0,5\text{ kN/m}$; $V_0 = 16,6719\text{ kN}$).

Primero el cortante y el momento, con (13) y (14):

$$\begin{aligned} V_1 &= 16,6719 - 0,5\,(0,5 + 0)(0,125) = 16,6406\text{ kN} \\ M_1 &= 0 + 0,5\,(16,6406 + 16,6719)(0,125) = 2,0820\text{ kN}\cdot\text{m} \end{aligned}$$

Luego la altura y la inercia en $x_1$:

$$h(x_1) = 0,20 + 0,06\,(0,125) = 0,2075\text{ m}; \qquad I(x_1) = \frac{0,25\,(0,2075)^3}{12} = 1,861 \times 10^{-4}\text{ m}^4$$

El momento reducido, con $EI = 200 \times 10^9 \times 1,861 \times 10^{-4} = 3,722 \times 10^7\text{ N}\cdot\text{m}^2$ (en las unidades de la tabla, con $M$ en $\text{kN}\cdot\text{m}$):

$$\left(\frac{M}{EI}\right)_1 = \frac{2,0820}{3,722 \times 10^7} = 5,593 \times 10^{-8}$$

Como en el punto $0$ el momento es nulo, $(M/EI)_0 = 0$ y los valores provisionales de giro y deflexión, con (15) y (16) y $\theta'_0 = w'_0 = 0$, son

$$\begin{aligned} \theta'_1 &= 0 + 0,5\,(5,593 \times 10^{-8} + 0)(0,125) = 3,496 \times 10^{-9} \\ w'_1 &= 0 + 0,5\,(3,496 \times 10^{-9} + 0)(0,125) = 2,185 \times 10^{-10} \end{aligned}$$

Para el giro inicial se necesita la deflexión provisional en el apoyo derecho, $w'(L) = 2,029 \times 10^{-6}$ (última fila de la tabla), de modo que $b = w'(L)/L = 2,029 \times 10^{-6}/5 = 4,058 \times 10^{-7}$ y $\theta_0 = -b$. Los valores corregidos son

$$\begin{aligned} \theta_1 &= \theta'_1 - b = 3,496 \times 10^{-9} - 4,058 \times 10^{-7} = -4,023 \times 10^{-7} \\ w_1 &= w'_1 - b\,x_1 = 2,185 \times 10^{-10} - 4,058 \times 10^{-7}\,(0,125) = -5,050 \times 10^{-8} \end{aligned}$$

Cada valor coincide con la fila correspondiente de la Tabla 8.

#### Observaciones

> **Nota.** El máximo de $M/EI$ no coincide con el máximo de $M$. En la tabla, $M/EI$ alcanza su mayor valor ($\approx 2,255\text{E}-07$) hacia $x \approx 1,375\text{ m}$, mientras que $M$ es máximo en $x = 2,875\text{ m}$: en esa zona la sección es más delgada y la curvatura crece. Ese es el efecto físico central de una sección variable. Por otra parte, el valor de $V_0$ de la tabla ($16,6719\text{ kN}$) difiere $0,03\,\%$ del analítico $q_2 L / 6 = 16,6667\text{ kN}$; la diferencia es error de discretización del trapecio, que decrece como $\Delta x^2$ [3].

### 5.2. Voladizos de sección variable: marco de cálculo (Problemas 35 y 36)

En los dos problemas que siguen se resuelven voladizos de sección variable: una viga troncocónica con carga concentrada en el extremo libre (Problema 35) y una viga rectangular de altura variable con carga uniforme y carga concentrada (Problema 36). En ambos se pide:

1. determinar en qué secciones transversales se desarrollan los esfuerzos normales máximos;
2. establecer cuántas veces son mayores $\sigma_{\text{máx}}$, $\vert{}f\vert{}_{\text{máx}}$ y $\vert{}\theta\vert{}_{\text{máx}}$ que en vigas similares de sección transversal constante (la máxima);
3. calcular la máxima deflexión de la viga y el giro en el extremo libre.

A diferencia del ejemplo anterior, aquí las integrales se resuelven en forma cerrada, con un cambio de variable adimensional.

#### Notación y convenciones

El eje $x$ se mide desde el empotramiento hacia el extremo libre; $L$ es la longitud de la viga (denotada $l$ en los enunciados). La coordenada adimensional es $\alpha = x/L$, con $0 \le \alpha \le 1$; en las integrales se usa la misma cantidad con el nombre $u = x/L$, de modo que $\mathrm{d}u = \mathrm{d}x/L$. Se trabaja con magnitudes (valores absolutos): como las cargas actúan hacia abajo, la deflexión y el giro del extremo libre tienen el sentido de la carga. Para no confundir la letra $d$ del diámetro (Problema 35) con el diferencial, este último se escribe $\mathrm{d}x$.

**Tabla 4:** Símbolos principales.

| Símbolo | Significado |
| --- | --- |
| $V_x,\; M_x$ | Fuerza cortante y momento flector en la sección $x$ |
| $d_x,\; h_x$ | Diámetro (P35) o altura (P36) de la sección en $x$ |
| $A_x,\; I_x$ | Área y momento de inercia de la sección en $x$ |
| $\sigma_x$ | Esfuerzo normal máximo (fibra extrema) en la sección $x$ |
| $\sigma'$ | Esfuerzo adimensional (normalizado con una constante) |
| $\theta,\; \delta$ | Giro y deflexión del extremo libre |
| $E$ | Módulo de elasticidad (constante) |

#### Fuerzas internas: método de las secciones

Se corta la viga en la sección $x$ y se estudia el tramo libre, el que contiene al extremo libre (longitud $L - x$). Ese tramo debe estar en equilibrio, de modo que en la cara cortada actúan una fuerza cortante $V_x$ y un momento $M_x$ que equilibran las cargas aplicadas sobre él:

$$V_x = \sum F_y, \qquad M_x = \sum M. \tag{30}$$

El momento de una carga respecto a la sección es la carga multiplicada por su brazo, que es la distancia de su punto de aplicación a la sección.

#### Esfuerzo normal por flexión

En una sección de inercia $I_x$, el esfuerzo normal en una fibra a la distancia $y$ del eje neutro es $\sigma = M_x y / I_x$. Es máximo en la fibra más alejada, $y = c$:

$$\sigma_x = \frac{M_x\,c}{I_x}. \tag{31}$$

Para una sección circular de diámetro $D$: $c = D/2$ e $I = \pi D^4/64$. Para una sección rectangular de ancho $b$ y altura $h$: $c = h/2$ e $I = bh^3/12$.

#### Giro y deflexión del extremo libre

Un elemento de viga de longitud $\mathrm{d}x$ gira un ángulo $\mathrm{d}\theta = \frac{M}{EI}\,\mathrm{d}x$. Como el giro en el empotramiento es nulo, el giro del extremo libre es la suma de todos los giros elementales:

$$\theta = \int_0^L \frac{M}{EI}\,\mathrm{d}x. \tag{32}$$

Cada giro elemental desplaza además el extremo libre en una cantidad igual a $\mathrm{d}\theta$ por la distancia que hay desde ese elemento hasta el extremo, que es $L - x$ (segundo teorema del área de momentos con la tangente horizontal en el empotramiento [2]):

$$\delta = \int_0^L (L - x)\frac{M}{EI}\,\mathrm{d}x. \tag{33}$$

El brazo es $L - x$ y no $x$. Una comprobación inmediata: en un voladizo prismático con carga $P$ en el extremo, $M = P(L - x)$ e $I$ constante, la ecuación (33) da $\int_0^L P(L - x)^2/(EI)\,\mathrm{d}x = PL^3/(3EI)$, que es el valor conocido; con $x$ como brazo se obtendría la mitad, $PL^3/(6EI)$.

Como $M$ tiene siempre el mismo signo, el giro crece sin cambiar de signo desde el empotramiento; por eso la deflexión máxima de un voladizo está en el extremo libre.

#### Viga de referencia

La comparación que piden los enunciados se hace con la viga similar de sección constante igual a la máxima, es decir, con la sección del empotramiento ($3d$ en el Problema 35, $3h$ en el Problema 36), con las mismas cargas y la misma longitud. Por construcción, el esfuerzo de la viga variable en el empotramiento coincide con el de la viga de referencia, lo cual sirve de comprobación (sección 5.5).

#### Secuencia de trabajo

En ambos problemas se sigue el mismo orden: (1) esquema de la viga, sistema de coordenadas y corte en la sección $x$; (2) fuerzas internas $V_x$ y $M_x$; (3) variación de la sección ($d_x$ o $h_x$) y cálculo de $A_x$ e $I_x$; (4) cálculo del esfuerzo $\sigma_x$ y normalización $\sigma'$ con $\alpha = x/L$; (5) derivada de $\sigma'$ para hallar la sección del esfuerzo máximo; (6) cálculo del giro $\theta$ con el cambio de variable $u = x/L$; (7) cálculo de la deflexión $\delta$; (8) comparación con la viga de sección constante.

### 5.3. Problema 35: viga troncocónica

*Enunciado.* Determine en cuáles secciones transversales de las vigas se desarrollarán los esfuerzos normales máximos, y cuántas veces $\sigma_{\text{máx}}$, $\vert{}f\vert{}_{\text{máx}}$ y $\vert{}\theta\vert{}_{\text{máx}}$ son mayores que en vigas similares de sección transversal constante (máxima). Además, calcule la máxima deflexión de la viga y el giro en el extremo libre.

<script type="text/tikz">
\begin{tikzpicture}[>=latex, x=1cm, y=1cm]
  % Nota descriptiva superior alineada sobre el empotramiento
  \node[anchor=west, font=\footnotesize, gray!75!black] at (-0.62,1.94)
    {secci\'on circular: di\'ametro $3d$ en el empotramiento y $d$ en el extremo libre};

  % Lineas auxiliares de cota 3d (detras del contorno del empotramiento)
  \draw[line width=0.65pt, gray!75] (0,1.23) -- (-1.58,1.23);
  \draw[line width=0.65pt, gray!75] (0,-1.23) -- (-1.58,-1.23);

  % Empotramiento: banda lateral achurada con curvas de Bezier explicitas
  \begin{scope}
    \clip (-0.52,1.72)
      .. controls (-0.708,1.72) and (-0.86,0.950) .. (-0.86,0)
      .. controls (-0.86,-0.950) and (-0.708,-1.72) .. (-0.52,-1.72)
      -- (0,-1.72)
      .. controls (-0.188,-1.72) and (-0.34,-0.950) .. (-0.34,0)
      .. controls (-0.34,0.950) and (-0.188,1.72) .. (0,1.72)
      -- (-0.52,1.72) -- cycle;
    \fill[gray!18] (-0.95,-1.80) rectangle (0.10,1.80);
    \foreach \ya/\yb in {-2.60/-1.40, -2.26/-1.06, -1.92/-0.72, -1.58/-0.38,
      -1.24/-0.04, -0.90/0.30, -0.56/0.64, -0.22/0.98, 0.12/1.32,
      0.46/1.66, 0.80/2.00, 1.14/2.34, 1.48/2.68} {
      \draw[line width=0.85pt] (-0.98,\ya) -- (0.12,\yb);
    }
  \end{scope}

  % Contorno de la banda del empotramiento (cerrado arriba y abajo)
  \draw[line width=1.7pt, line join=round] (-0.52,1.72)
    .. controls (-0.708,1.72) and (-0.86,0.950) .. (-0.86,0)
    .. controls (-0.86,-0.950) and (-0.708,-1.72) .. (-0.52,-1.72)
    -- (0,-1.72)
    .. controls (-0.188,-1.72) and (-0.34,-0.950) .. (-0.34,0)
    .. controls (-0.34,0.950) and (-0.188,1.72) .. (0,1.72)
    -- (-0.52,1.72);

  % Borde frontal derecho visible del disco de empotramiento
  \draw[line width=1.7pt] (0,1.72)
    .. controls (0.091,1.72) and (0.178,1.534) .. (0.242,1.206);
  \draw[line width=1.7pt] (0.242,-1.206)
    .. controls (0.178,-1.534) and (0.091,-1.72) .. (0,-1.72);

  % Superficie lateral del tronco de cono (relacion 3d : d = 2.46 : 0.82 = 3 : 1)
  \fill[blue!35!cyan!16]
    (0,1.23) -- (8.40,0.41)
    .. controls (8.334,0.41) and (8.28,0.226) .. (8.28,0)
    .. controls (8.28,-0.226) and (8.334,-0.41) .. (8.40,-0.41)
    -- (0,-1.23)
    .. controls (0.133,-1.23) and (0.24,-0.679) .. (0.24,0)
    .. controls (0.24,0.679) and (0.133,1.23) .. (0,1.23) -- cycle;

  % Seccion en el empotramiento (diametro 3d)
  \fill[blue!45!cyan!24] (0,0) ellipse (0.24 and 1.23);
  \draw[line width=1.7pt] (0,0) ellipse (0.24 and 1.23);

  % Seccion en el extremo libre (diametro d)
  \fill[blue!45!cyan!24] (8.40,0) ellipse (0.12 and 0.41);
  \draw[line width=1.7pt] (8.40,0) ellipse (0.12 and 0.41);

  % Generatrices superior e inferior
  \draw[line width=1.7pt] (0,1.23) -- (8.40,0.41);
  \draw[line width=1.7pt] (0,-1.23) -- (8.40,-0.41);

  % Carga concentrada P en el extremo libre
  \draw[->, line width=2.4pt, red!65!black] (8.40,-0.41) -- (8.40,-1.40);
  \node[red!65!black, font=\large] at (8.78,-0.96) {$P$};

  % Cota diametro 3d
  \draw[<->, line width=1.1pt, blue!55!black] (-1.42,-1.20) -- (-1.42,1.20);
  \node[blue!55!black] at (-1.80,0) {$3d$};

  % Cota diametro d
  \draw[line width=0.65pt, gray!75] (8.40,0.41) -- (9.35,0.41);
  \draw[line width=0.65pt, gray!75] (8.40,-0.41) -- (9.35,-0.41);
  \draw[<->, line width=1.1pt, blue!55!black] (9.16,-0.39) -- (9.16,0.39);
  \node[blue!55!black] at (9.48,0) {$d$};

  % Cota longitud L
  \draw[line width=0.7pt, dotted, gray!80] (0,-1.23) -- (0,-2.16);
  \draw[line width=0.7pt, dotted, gray!80] (8.40,-1.42) -- (8.40,-2.16);
  \draw[<->, line width=1.1pt, blue!55!black] (0.04,-2.05) -- (8.36,-2.05);
  \node[blue!55!black] at (4.20,-1.76) {$L$};
\end{tikzpicture}
</script>

Figura 8: Enunciado del Problema 35: voladizo troncocónico de longitud $L$, con diámetro $3d$ en el empotramiento y $d$ en el extremo libre, y carga $P$ en el extremo libre.

**Datos.** Voladizo de sección circular, con diámetro $3d$ en $x = 0$ y $d$ en $x = L$, que varía de forma lineal. Carga concentrada $P$ en el extremo libre. El módulo $E$ es constante.

**Paso 1: esquema y fuerzas internas.** Se coloca el eje $x$ desde el empotramiento y se corta la viga en la sección $x$ (Figura 9a). El tramo libre tiene longitud $L - x$ y sobre él solo actúa $P$, aplicada en el extremo libre, a la distancia $L - x$ de la sección (Figura 9b). El equilibrio de fuerzas y de momentos da

$$V_x = P, \qquad M_x = P\,(L - x). \tag{34}$$

El momento es máximo en el empotramiento, $x = 0$:

$$M_{\text{máx}} = PL. \tag{35}$$

<script type="text/tikz">
\begin{tikzpicture}[>=latex, x=1cm, y=1cm]
  % ===== (a) Viga y sistema de coordenadas =====
  \begin{scope}
    \node[anchor=west, font=\small] at (-1.50,2.78) {\textbf{(a) Viga y sistema de coordenadas}};

    % Cotas superiores x y L - x
    \draw[<->, line width=1.0pt, green!45!black] (0.04,2.08) -- (3.30,2.08);
    \node[green!45!black] at (1.67,2.34) {$x$};
    \draw[<->, line width=1.0pt, blue!55!black] (3.42,2.08) -- (8.36,2.08);
    \node[blue!55!black] at (5.89,2.34) {$L - x$};

    % Cuerpo de la viga (relacion 3d : d = 1.92 : 0.64 = 3 : 1)
    \fill[blue!35!cyan!20, fill opacity=0.45]
      (0,0.96) -- (8.40,0.32) -- (8.40,-0.32) -- (0,-0.96) -- cycle;
    \draw[line width=1.6pt]
      (0,0.96) -- (8.40,0.32) -- (8.40,-0.32) -- (0,-0.96) -- cycle;

    % Eje longitudinal centroidal
    \draw[line width=0.8pt, magenta!70!blue] (-0.35,0) -- (9.22,0);

    % Empotramiento izquierdo con achurado
    \draw[line width=1.9pt] (0,-1.14) -- (0,1.14);
    \foreach \y/\yb in {-1.12/-1.28, -0.94/-1.10, -0.76/-0.92, -0.58/-0.74,
      -0.40/-0.56, -0.22/-0.38, -0.04/-0.20, 0.14/-0.02, 0.32/0.16,
      0.50/0.34, 0.68/0.52, 0.86/0.70, 1.04/0.88} {
      \draw[line width=0.8pt] (0,\y) -- (-0.34,\yb);
    }

    % Linea de corte seccion x-x (en x = 0.4L = 3.36)
    \draw[line width=1.4pt, dashed, green!45!black] (3.36,-0.704) -- (3.36,0.704);
    \node[anchor=west, green!45!black, font=\footnotesize] at (3.46,0.23) {secci\'on $x$-$x$};

    % Carga P en el extremo libre
    \draw[->, line width=2.2pt, red!70!black] (8.40,-0.32) -- (8.40,-1.32);
    \node[red!70!black] at (8.82,-0.92) {$P$};

    % Cota diametro 3d
    \draw[<->, line width=1.0pt, blue!55!black] (-0.60,-0.96) -- (-0.60,0.96);
    \node[blue!55!black] at (-0.96,0) {$3d$};

    % Cota diametro d
    \draw[line width=0.65pt, gray!75] (8.40,0.32) -- (9.32,0.32);
    \draw[line width=0.65pt, gray!75] (8.40,-0.32) -- (9