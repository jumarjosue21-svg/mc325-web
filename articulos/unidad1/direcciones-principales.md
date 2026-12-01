## 1. Direcciones Principales de un Tensor de Esfuerzos

Buscamos una dirección particular $n$ en la que se cumple:

$$ \begin{aligned}
\sigma \cdot n &= \lambda n \;\Rightarrow\; \sigma \cdot n = \lambda I \cdot n \\[6pt]
&\Rightarrow\; \sigma \cdot n - \lambda I \cdot n = 0 \;\Rightarrow\; (\sigma - \lambda I) \cdot n = 0
\end{aligned} $$

Existe solución no trivial si se cumple que:

$$ \begin{aligned}
|\sigma - \lambda I| &= 0 \\[10pt]
\begin{vmatrix} \sigma_{11} - \lambda & \sigma_{12} & \sigma_{13} \\ \sigma_{21} & \sigma_{22} - \lambda & \sigma_{23} \\ \sigma_{31} & \sigma_{32} & \sigma_{33} - \lambda \end{vmatrix} &= 0
\end{aligned} $$

Desarrollando el determinante se obtiene el **polinomio característico**:

$$ \begin{aligned}
\lambda^3 &- (\sigma_{11} + \sigma_{22} + \sigma_{33})\lambda^2 \\[6pt]
&+ (\sigma_{11}\sigma_{22} + \sigma_{11}\sigma_{33} + \sigma_{22}\sigma_{33} - \sigma_{12}^2 - \sigma_{23}^2 - \sigma_{31}^2)\lambda \\[6pt]
&- (\sigma_{11}\sigma_{22}\sigma_{33} + 2\sigma_{12}\sigma_{23}\sigma_{13} - \sigma_{11}\sigma_{23}^2 - \sigma_{22}\sigma_{13}^2 - \sigma_{33}\sigma_{12}^2) = 0
\end{aligned} $$

Expresado en el sistema de direcciones principales, el tensor de esfuerzos adopta forma diagonal:

<script type="text/tikz">
\begin{tikzpicture}[>=latex, scale=1.00, line cap=round, line join=round]
    \definecolor{cubeTop}{RGB}{187,189,192}
    \definecolor{cubeSide}{RGB}{230,231,232}

    % --- 1. Caras visibles del cubo (origen oculto Q en (0,0)) ---
    \fill[cubeTop]  (-1.62, 1.46) -- (0.78, 1.46) -- (2.40, 2.40) -- (0.00, 2.40) -- cycle;
    \fill[cubeSide] (-1.62, -0.94) -- (0.78, -0.94) -- (0.78, 1.46) -- (-1.62, 1.46) -- cycle;
    \fill[cubeSide] (0.78, -0.94) -- (2.40, 0.00) -- (2.40, 2.40) -- (0.78, 1.46) -- cycle;

    % --- 2. Aristas ocultas y ejes internos desde Q = (0,0) ---
    \draw[line width=0.80pt, black!85, dash pattern=on 6pt off 4pt] (0.00, 0.00) -- (2.40, 0.00);
    \draw[line width=0.80pt, black!85, dash pattern=on 6pt off 4pt] (0.00, 0.00) -- (0.00, 2.40);
    \draw[line width=0.80pt, black!85, dash pattern=on 6pt off 4pt] (0.00, 0.00) -- (-1.62, -0.94);

    % --- 3. Contorno visible del cubo ---
    \draw[line width=0.85pt, black] (-1.62, -0.94) -- (0.78, -0.94) -- (0.78, 1.46) -- (-1.62, 1.46) -- cycle;
    \draw[line width=0.85pt, black] (-1.62, 1.46) -- (0.00, 2.40) -- (2.40, 2.40) -- (0.78, 1.46);
    \draw[line width=0.85pt, black] (0.78, -0.94) -- (2.40, 0.00) -- (2.40, 2.40);

    % --- 4. Prolongaciones externas de los ejes x, y, z ---
    \draw[->, line width=0.65pt, black] (2.44, 0.00) -- (3.32, 0.00);
    \node[anchor=west, font=\itshape\large] at (3.36, 0.00) {$x$};

    \draw[->, line width=0.65pt, black] (0.00, 2.44) -- (0.00, 3.36);
    \node[anchor=south, font=\itshape\large] at (0.00, 3.40) {$y$};

    \draw[->, line width=0.65pt, black] (-1.66, -0.96) -- (-2.42, -1.40);
    \node[anchor=east, font=\itshape\large] at (-2.44, -1.42) {$z$};

    % Etiqueta del punto Q
    \node[anchor=north, font=\itshape\large] at (0.04, -0.06) {$Q$};

    % --- 5. Esfuerzos principales normales en las 6 caras ---
    % sigma_1 (+x, cara derecha visible)
    \draw[->, line width=1.40pt, black] (1.59, 0.73) -- (3.38, 0.73);
    \node[anchor=west, font=\large] at (3.42, 0.73) {$\sigma_1$};

    % -sigma_1 (-x, cara izquierda oculta: punteado interno + solido externo)
    \draw[line width=1.40pt, black, dash pattern=on 3pt off 3pt] (-0.81, 0.73) -- (-1.62, 0.73);
    \draw[->, line width=1.40pt, black] (-1.62, 0.73) -- (-2.50, 0.73);

    % sigma_2 (+y, cara superior visible)
    \draw[->, line width=1.40pt, black] (0.39, 1.93) -- (0.39, 3.32);
    \node[anchor=south, font=\large] at (0.50, 3.34) {$\sigma_2$};

    % -sigma_2 (-y, cara inferior oculta)
    \draw[line width=1.40pt, black, dash pattern=on 5pt off 4pt] (0.39, -0.47) -- (0.39, -0.94);
    \draw[->, line width=1.40pt, black] (0.39, -0.94) -- (0.39, -1.84);

    % sigma_3 (+z, cara frontal visible)
    \draw[->, line width=1.40pt, black] (-0.42, 0.26) -- (-2.28, -0.82);
    \node[anchor=east, font=\large] at (-2.30, -0.78) {$\sigma_3$};

    % -sigma_3 (-z, cara posterior oculta)
    \draw[line width=1.40pt, black, dash pattern=on 3pt off 3pt] (1.20, 1.20) -- (2.40, 1.90);
    \draw[->, line width=1.40pt, black] (2.40, 1.90) -- (3.34, 2.44);
\end{tikzpicture}
</script>

Figura 8: Estado triaxial de esfuerzos en las direcciones principales $(\sigma_1, \sigma_2, \sigma_3)$.

$$ \sigma_N = \begin{bmatrix} \sigma_1 & 0 & 0 \\ 0 & \sigma_2 & 0 \\ 0 & 0 & \sigma_3 \end{bmatrix} $$

---

### 1.1. Componentes en dirección arbitraria respecto a los ejes principales

<script type="text/tikz">
\begin{tikzpicture}[>=latex, scale=0.95, line cap=round, line join=round]
    \definecolor{triGray}{RGB}{187,189,192}
    \definecolor{triYellow}{RGB}{255,223,128}
    \definecolor{projGreen}{RGB}{0,148,68}
    \definecolor{resRed}{RGB}{236,16,16}

    % --- 1. Cara inclinada ABC (triangulo gris) ---
    \fill[triGray] (-2.30, -1.33) -- (2.75, -1.33) -- (0.00, 2.76) -- cycle;

    % --- 2. Triangulo rectangulo amarillo de descomposicion (sigma, sigma_N) ---
    \fill[triYellow, fill opacity=0.88] (0.32, 0.48) -- (1.456, 2.102) -- (2.420, 0.558) -- cycle;

    % --- 3. Contorno visible del tetraedro QABC ---
    \draw[line width=0.90pt, black] (-2.30, -1.33) -- (2.75, -1.33) -- (0.00, 2.76) -- cycle;

    % --- 4. Ejes coordenados x, y, z (discontinuos internos, solidos externos) ---
    % Eje y (vertical arriba)
    \draw[line width=0.90pt, black, dash pattern=on 6pt off 4pt] (0.00, 0.00) -- (0.00, 2.76);
    \draw[->, line width=0.90pt, black, dash pattern=on 6pt off 4pt] (0.00, 2.76) -- (0.00, 3.85);
    \node[anchor=west, font=\itshape\large] at (0.10, 3.74) {$y$};

    % Eje z (oblicuo abajo-izquierda)
    \draw[line width=0.90pt, black, dash pattern=on 6pt off 4pt] (0.00, 0.00) -- (-2.30, -1.33);
    \draw[->, line width=0.90pt, black] (-2.30, -1.33) -- (-3.21, -1.86);
    \node[anchor=north, font=\itshape\large] at (-3.18, -1.86) {$z$};

    % Eje x (oblicuo abajo-derecha)
    \draw[line width=0.90pt, black, dash pattern=on 6pt off 4pt] (0.00, 0.00) -- (2.75, -1.33);
    \draw[->, line width=0.90pt, black] (2.75, -1.33) -- (3.70, -1.79);
    \node[anchor=north, font=\itshape\large] at (3.64, -1.82) {$x$};

    % Punto origen Q y vertices A, B, C
    \fill[black] (0.00, 0.00) circle (0.085);
    \node[anchor=north, font=\itshape\large] at (0.00, -0.18) {$Q$};
    \node[anchor=east, font=\itshape\large] at (-0.12, 2.76) {$B$};
    \node[anchor=south east, font=\itshape\large] at (-2.36, -1.30) {$A$};
    \node[anchor=south west, font=\itshape\large] at (2.82, -1.30) {$C$};

    % --- 5. Esfuerzos principales en las caras ocultas (sigma_1, sigma_2, sigma_3) ---
    % sigma_1 (sale por el borde AB)
    \draw[line width=1.25pt, black, dash pattern=on 6pt off 4pt] (-0.68, 0.34) -- (-1.216, 0.599);
    \draw[->, line width=1.25pt, black] (-1.216, 0.599) -- (-2.345, 1.145);
    \node[anchor=south, font=\large] at (-1.98, 1.16) {$\sigma_1$};

    % sigma_2 (vertical abajo saliendo por el borde AC)
    \draw[line width=1.25pt, black, dash pattern=on 6pt off 4pt] (0.00, -0.58) -- (0.00, -1.33);
    \draw[->, line width=1.25pt, black] (0.00, -1.33) -- (0.00, -2.55);
    \node[anchor=west, font=\large] at (0.14, -2.14) {$\sigma_2$};

    % sigma_3 (sale por el borde BC)
    \draw[line width=1.25pt, black, dash pattern=on 6pt off 4pt] (0.68, 0.39) -- (1.338, 0.770);
    \draw[->, line width=1.25pt, black] (1.338, 0.770) -- (2.307, 1.331);
    \node[anchor=west, font=\large] at (2.14, 0.94) {$\sigma_3$};

    % --- 6. Componentes cartesianas de traccion p_x, p_y, p_z desde P0 = (0.32, 0.48) ---
    \draw[->, line width=0.68pt, black, dash pattern=on 2.5pt off 2pt] (0.32, 0.48) -- (1.355, -0.021);
    \node[anchor=north, font=\large] at (1.38, -0.10) {$p_x$};

    \draw[->, line width=0.68pt, black, dash pattern=on 2.5pt off 2pt] (0.32, 0.48) -- (0.32, 3.03);
    \node[anchor=west, font=\large] at (0.38, 2.94) {$p_y$};

    \draw[->, line width=0.68pt, black, dash pattern=on 2.5pt off 2pt] (0.32, 0.48) -- (-0.875, -0.211);
    \node[anchor=east, font=\large] at (-0.90, -0.24) {$p_z$};

    % --- 7. Vector normal n, esfuerzo normal sigma, cortante tau y resultante rojo sigma_N ---
    % Direccion normal n (prolongacion fina)
    \draw[->, line width=0.80pt, black] (0.32, 0.48) -- (2.069, 2.978);
    \node[anchor=south west, font=\bfseries\itshape\large] at (2.04, 2.98) {n};

    % Esfuerzo normal sigma (flecha gruesa sobre n)
    \draw[->, line width=1.35pt, black] (0.32, 0.48) -- (1.456, 2.102);
    \node[anchor=west, font=\large] at (1.44, 1.94) {$\sigma$};

    % Esfuerzo cortante tau (flecha gruesa en el plano ABC)
    \draw[->, line width=1.35pt, black] (0.32, 0.48) -- (1.284, -1.063);
    \node[anchor=east, font=\large] at (1.06, -0.96) {$\tau$};

    % Lineas de proyeccion verde discontinuas cerrando el paralelogramo (sigma, tau -> sigma_N)
    \draw[line width=0.85pt, projGreen, dash pattern=on 5pt off 3pt] (1.456, 2.102) -- (2.420, 0.558);
    \draw[line width=0.85pt, projGreen, dash pattern=on 5pt off 3pt] (1.284, -1.063) -- (2.420, 0.558);

    % Vector esfuerzo resultante sigma_N = sigma . n (flecha roja)
    \draw[->, line width=1.55pt, resRed] (0.32, 0.48) -- (2.420, 0.558);
    \node[anchor=west, resRed, font=\Large] at (2.48, 0.46) {$\sigma_N = \sigma \cdot n$};
\end{tikzpicture}
</script>

Figura 9: Descomposición del vector de esfuerzo resultante $\sigma_N = \sigma \cdot n$ en sus componentes normal ($\sigma$) y cortante ($\tau$) sobre un plano oblicuo $ABC$.

Para un plano oblicuo definido por el vector unitario de cosenos directores $(l, m, n)^T$, el vector de esfuerzo resultante es:

$$ \sigma_N = \begin{bmatrix} \sigma_1 & 0 & 0 \\ 0 & \sigma_2 & 0 \\ 0 & 0 & \sigma_3 \end{bmatrix} \begin{bmatrix} l \\ m \\ n \end{bmatrix} = \begin{bmatrix} \sigma_1 l \\ \sigma_2 m \\ \sigma_3 n \end{bmatrix} $$

La magnitud de la componente normal $\sigma_n$ viene dada por el producto escalar:

$$ |\sigma_n| = \begin{bmatrix} \sigma_1 l \\ \sigma_2 m \\ \sigma_3 n \end{bmatrix} \cdot \begin{bmatrix} l \\ m \\ n \end{bmatrix} = \sigma_1 l^2 + \sigma_2 m^2 + \sigma_3 n^2 $$

El vector esfuerzo cortante $\tau_n$ y su magnitud se expresan mediante:

$$ \begin{aligned}
\tau_n &= F - (F \cdot n)n = \begin{bmatrix} \sigma_1 l \\ \sigma_2 m \\ \sigma_3 n \end{bmatrix} - \sigma_n \begin{bmatrix} l \\ m \\ n \end{bmatrix} \\[8pt]
&= \begin{bmatrix} (\sigma_1 - \sigma_n)l \\ (\sigma_2 - \sigma_n)m \\ (\sigma_3 - \sigma_n)n \end{bmatrix}
\end{aligned} $$

$$ |\tau_n| = \left[(\sigma_1 - \sigma_n)^2 l^2 + (\sigma_2 - \sigma_n)^2 m^2 + (\sigma_3 - \sigma_n)^2 n^2\right]^{1/2} $$

---

### 1.2. Esfuerzo octaédrico

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, scale=0.95, line cap=round, line join=round]
    \definecolor{octGray}{RGB}{188,190,194}
    \definecolor{octGrayDark}{RGB}{172,175,180}
    \definecolor{octGold}{RGB}{224,192,94}
    \definecolor{octCyan}{RGB}{0,168,238}
    \definecolor{vecRed}{RGB}{236,16,16}
    \definecolor{tauOlive}{RGB}{98,84,36}

    % --- 1. Caras grises visibles del octaedro (centro Q = (0,0)) ---
    % Cara superior izquierda (A, B, -C)
    \fill[octGray] (0.71, -1.17) -- (0.00, 2.65) -- (-2.46, -0.87) -- cycle;
    % Cara inferior izquierda (A, -B, -C)
    \fill[octGrayDark] (0.71, -1.17) -- (0.00, -2.76) -- (-2.46, -0.87) -- cycle;
    % Cara inferior derecha (A, -B, C)
    \fill[octGrayDark!92!black] (0.71, -1.17) -- (0.00, -2.76) -- (2.46, 0.87) -- cycle;

    % --- 2. Aristas posteriores ocultas y ejes principales internos desde Q = (0,0) ---
    \draw[line width=0.68pt, black!80, dash pattern=on 5pt off 3.5pt] (0.00, 2.65) -- (-0.80, 0.87) -- (-2.46, -0.87);
    \draw[line width=0.68pt, black!80, dash pattern=on 5pt off 3.5pt] (-0.80, 0.87) -- (2.46, 0.87);
    \draw[line width=0.68pt, black!80, dash pattern=on 5pt off 3.5pt] (-0.80, 0.87) -- (0.00, -2.76);
    \draw[line width=0.75pt, black!85, dash pattern=on 5pt off 3.5pt] (0.00, 0.00) -- (0.00, 2.65);
    \draw[line width=0.75pt, black!85, dash pattern=on 5pt off 3.5pt] (0.00, 0.00) -- (2.46, 0.87);
    \draw[line width=0.75pt, black!85, dash pattern=on 5pt off 3.5pt] (0.00, 0.00) -- (0.71, -1.17);

    % --- 3. Plano octaedrico ABC destacado en dorado semitransparente ---
    \fill[octGold, fill opacity=0.78] (0.71, -1.17) -- (0.00, 2.65) -- (2.46, 0.87) -- cycle;

    % --- 4. Contorno exterior visible del octaedro y borde celeste de ABC ---
    \draw[line width=0.88pt, black] (0.00, 2.65) -- (-2.46, -0.87) -- (0.00, -2.76) -- (2.46, 0.87);
    \draw[line width=0.88pt, black] (-2.46, -0.87) -- (0.71, -1.17) -- (0.00, -2.76);
    \draw[line width=1.45pt, octCyan] (0.71, -1.17) -- (0.00, 2.65) -- (2.46, 0.87) -- cycle;

    % Centro Q y vertices A, B, C
    \fill[black] (0.00, 0.00) circle (0.095);
    \node[anchor=north east, font=\itshape\large] at (0.02, -0.14) {$Q$};
    \node[anchor=east, font=\itshape\large] at (-0.12, 2.74) {$B$};
    \node[anchor=north east, font=\itshape\large] at (0.56, -1.22) {$A$};
    \node[anchor=north west, font=\itshape\large] at (2.48, 0.74) {$C$};

    % --- 5. Direcciones principales (sigma_1, sigma_2, sigma_3) ---
    \draw[->, line width=1.45pt, black] (2.46, 0.87) -- (3.60, 1.28);
    \node[anchor=west, font=\large] at (3.66, 1.32) {$\sigma_1$};

    \draw[->, line width=1.45pt, black] (0.00, 2.65) -- (0.00, 3.74);
    \node[anchor=west, font=\large] at (0.14, 3.54) {$\sigma_2$};

    \draw[->, line width=1.45pt, black] (0.71, -1.17) -- (1.36, -2.14);
    \node[anchor=west, font=\large] at (1.42, -2.18) {$\sigma_3$};

    % --- 6. Esfuerzos octaedricos en el plano ABC ---
    % Cortante octaedrico tau_oct estrictamente dentro del triangulo dorado
    \draw[->, line width=1.45pt, tauOlive] (0.66, 1.50) -- (1.37, 0.07);
    % Linea de llamada y etiqueta tau_oct
    \draw[line width=0.68pt, black] (1.26, 0.34) -- (2.28, -0.22);
    \node[anchor=west, font=\large] at (2.34, -0.28) {$\tau_{\mathrm{oct}}$};

    % Esfuerzo normal octaedrico sigma_oct (negro) + vector unitario n (rojo)
    \draw[->, line width=1.45pt, black] (1.02, 0.78) -- (2.52, 1.63);
    \draw[->, line width=1.60pt, vecRed] (1.02, 0.78) -- (1.93, 1.30);
    \node[anchor=south, vecRed, font=\sffamily\bfseries\large] at (1.34, 1.18) {n};
    \node[anchor=west, font=\large] at (2.58, 1.68) {$\sigma_{\mathrm{oct}}$};

    % Linea de llamada y etiqueta Octahedral plane
    \draw[line width=0.68pt, black] (0.50, 1.72) -- (1.34, 2.48);
    \node[anchor=west, font=\sffamily\large] at (1.12, 2.63) {Octahedral plane};

    % --- 7. Pares normal-cortante en las otras 3 caras visibles ---
    % Cara superior izquierda (A, B, -C)
    \draw[->, line width=1.45pt, black] (-0.69, 0.28) -- (-2.24, 0.87);
    \draw[->, line width=1.45pt, black] (-0.45, 1.27) -- (-0.87, -0.68);

    % Cara inferior izquierda (A, -B, -C)
    \draw[->, line width=1.45pt, black] (-0.51, -1.81) -- (-1.59, -2.53);
    \draw[->, line width=1.45pt, black] (-0.21, -2.31) -- (-0.87, -1.17);

    % Cara inferior derecha (A, -B, C)
    \draw[->, line width=1.45pt, black] (1.23, -0.98) -- (2.32, -1.81);
    \draw[->, line width=1pt, black] (0, -2.76) -- (1.57, -0.21);
\end{tikzpicture}
</script>

Figura 10: Plano octaédrico $ABC$ con su vector unitario normal $n$, esfuerzo normal octaédrico $\sigma_{\mathrm{oct}}$ y esfuerzo cortante octaédrico $\tau_{\mathrm{oct}}$.

El plano octaédrico forma ángulos iguales con las tres direcciones principales, por lo que su vector normal unitario es:

$$ n = \begin{bmatrix} \dfrac{1}{\sqrt{3}} \\[10pt] \dfrac{1}{\sqrt{3}} \\[10pt] \dfrac{1}{\sqrt{3}} \end{bmatrix} = \frac{1}{\sqrt{3}}\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} $$

Sustituyendo estos cosenos directores en las expresiones generales de esfuerzo normal y esfuerzo cortante, se obtienen los esfuerzos octaédricos:

$$ |\sigma_n| = \frac{\sigma_1 + \sigma_2 + \sigma_3}{3} $$

$$ |\tau_n| = \sqrt{\frac{(\sigma_1 - \sigma_n)^2 + (\sigma_2 - \sigma_n)^2 + (\sigma_3 - \sigma_n)^2}{3}} $$

---

## 2. Formulario Resumen

| Concepto / Magnitud | Expresión |
| :--- | :--- |
| Ecuación de direcciones principales | $(\sigma - \lambda I)\cdot n = 0, \qquad |\sigma - \lambda I| = 0$ |
| Esfuerzo normal en dirección arbitraria (ejes principales) | $|\sigma_n| = \sigma_1 l^2 + \sigma_2 m^2 + \sigma_3 n^2$ |
| Esfuerzo cortante en dirección arbitraria | $|\tau_n| = \left[(\sigma_1 - \sigma_n)^2 l^2 + (\sigma_2 - \sigma_n)^2 m^2 + (\sigma_3 - \sigma_n)^2 n^2\right]^{1/2}$ |
| Esfuerzos octaédricos ($l = m = n = 1/\sqrt{3}$) | $\displaystyle |\sigma_n| = \frac{\sigma_1 + \sigma_2 + \sigma_3}{3}$<br><br>$\displaystyle |\tau_n| = \sqrt{\frac{(\sigma_1 - \sigma_n)^2 + (\sigma_2 - \sigma_n)^2 + (\sigma_3 - \sigma_n)^2}{3}}$ |
