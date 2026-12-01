## 1. Transformación Plana de Esfuerzos

Considerando los vectores unitarios en las direcciones rotadas $n$ y $t$ un ángulo $\theta$:

$$ \begin{aligned}
u_n &= (\cos\theta,\; \sin\theta) \\
u_t &= (-\sin\theta,\; \cos\theta)
\end{aligned}
\qquad \Rightarrow \qquad
R = \begin{pmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{pmatrix} $$

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, scale=1.05, line cap=round, line join=round]
    \definecolor{wedgeGray}{RGB}{229,228,228}

    % --- 1. Elemento triangular diferencial (dx = 3.60, dy = 2.455, phi = 55.71 deg) ---
    \fill[wedgeGray] (0.000, 0.000) -- (3.600, 0.000) -- (0.000, 2.455) -- cycle;
    \draw[line width=1.20pt, black] (0.000, 0.000) -- (3.600, 0.000) -- (0.000, 2.455) -- cycle;

    % Etiquetas internas de longitudes dx, dy, ds
    \node[anchor=west, font=\itshape\large] at (0.08, 1.18) {$dy$};
    \node[anchor=south, font=\itshape\large] at (1.66, 0.10) {$dx$};
    \node[anchor=north east, font=\itshape\large] at (1.84, 1.18) {$ds$};

    % Angulo interior phi en el vertice superior izquierdo
    \draw[->, line width=0.65pt, black] (0.000, 1.675) arc (-90:-34.29:0.78);
    \node[font=\large] at (0.23, 2.00) {$\phi$};

    % --- 2. Ejes de referencia x, y y angulo exterior phi hacia la normal n ---
    % Eje y (prolongacion superior)
    \draw[line width=0.62pt, black] (0.000, 2.620) -- (0.000, 4.180);
    \node[anchor=south, font=\itshape\large] at (0.000, 4.240) {$y$};

    % Eje x (prolongacion derecha)
    \draw[line width=0.62pt, black] (3.760, 0.000) -- (5.380, 0.000);
    \node[anchor=west, font=\itshape\large] at (5.460, 0.000) {$x$};

    % Marca de la direccion normal n y arco exterior del angulo phi
    \draw[line width=0.62pt, black] (2.980, 2.958) -- (3.363, 3.520);
    \node[anchor=west, font=\itshape\large] at (3.44, 3.44) {$n$};
    \draw[line width=0.62pt, black] (4.883, 0.000) arc (0:21.65:3.92);
    \draw[->, line width=0.62pt, black] (4.211, 2.195) arc (34.05:55.71:3.92);
    \node[font=\large] at (4.429, 1.832) {$\phi$};

    % --- 3. Esfuerzos normales y cortantes en las tres caras ---
    % Cara izquierda (dy): sigma_x hacia la izquierda y tau_xy hacia abajo
    \draw[->, line width=1.25pt, black] (0.000, 1.228) -- (-1.650, 1.228);
    \node[anchor=south, font=\large] at (-1.52, 1.32) {$\sigma_x$};

    \draw[->, line width=1.25pt, black] (-0.380, 1.908) -- (-0.380, 0.547);
    \node[anchor=east, font=\large] at (-0.48, 0.62) {$\tau_{xy}$};

    % Cara inferior (dx): sigma_y hacia abajo y tau_xy hacia la izquierda
    \draw[->, line width=1.25pt, black] (1.800, 0.000) -- (1.800, -1.050);
    \node[anchor=west, font=\large] at (1.92, -0.92) {$\sigma_y$};

    \draw[->, line width=1.25pt, black] (2.520, -0.350) -- (1.120, -0.350);
    \node[anchor=north, font=\large] at (1.28, -0.46) {$\tau_{xy}$};

    % Cara inclinada (ds): esfuerzo normal sigma y cortante tau
    \draw[->, line width=1.25pt, black] (1.800, 1.228) -- (2.645, 2.467);
    \node[anchor=west, font=\large] at (2.74, 2.38) {$\sigma$};

    \draw[->, line width=1.25pt, black] (2.724, 1.021) -- (1.270, 2.012);
    \node[anchor=south, font=\large] at (1.50, 1.96) {$\tau$};
\end{tikzpicture}
</script>

Figura 11: Elemento diferencial triangular en estado plano de esfuerzos para el plano inclinado de normal $n$ a un ángulo $\phi$.

El tensor plano de esfuerzos $\sigma$ se transforma al sistema girado mediante $\sigma' = R\sigma R^T$:

$$ \sigma = \begin{pmatrix} \sigma_{11} & \sigma_{12} \\ \sigma_{21} & \sigma_{22} \end{pmatrix} \;\Rightarrow\; \sigma' = R\sigma R^T $$

$$ \sigma' = \begin{pmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{pmatrix} \begin{pmatrix} \sigma_{11} & \sigma_{12} \\ \sigma_{21} & \sigma_{22} \end{pmatrix} \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix} $$

Evaluando primero el producto $\sigma R^T$:

$$ \sigma R^T = \begin{pmatrix} \sigma_{11}\cos\theta + \sigma_{12}\sin\theta & -\sigma_{11}\sin\theta + \sigma_{12}\cos\theta \\[4pt] \sigma_{21}\cos\theta + \sigma_{22}\sin\theta & -\sigma_{21}\sin\theta + \sigma_{22}\cos\theta \end{pmatrix} $$

---

### 1.1. Leyes de transformación plana de esfuerzos

Efectuando el producto matricial $\sigma' = R(\sigma R^T)$ y aplicando la simetría $\sigma_{21} = \sigma_{12}$, se obtiene el tensor transformado:

$$ \sigma' = \begin{bmatrix} \sigma_{nn} & \sigma_{nt} \\ \sigma_{nt} & \sigma_{tt} \end{bmatrix} $$

cuyas componentes son:

$$ \begin{aligned}
\sigma_{nn} &= \sigma_{11}\cos^2\theta + \sigma_{22}\sin^2\theta + 2\sigma_{12}\sin\theta\cos\theta \\[6pt]
\sigma_{nt} &= (\sigma_{22} - \sigma_{11})\sin\theta\cos\theta + \sigma_{12}(\cos^2\theta - \sin^2\theta) \\[6pt]
\sigma_{tt} &= \sigma_{11}\sin^2\theta + \sigma_{22}\cos^2\theta - 2\sigma_{12}\sin\theta\cos\theta
\end{aligned} $$

Empleando las identidades trigonométricas de ángulo doble, se obtienen las leyes de transformación plana de esfuerzos:

$$ \begin{aligned}
\sigma_{nn} &= \left(\frac{\sigma_{11} + \sigma_{22}}{2}\right) + \left(\frac{\sigma_{11} - \sigma_{22}}{2}\right)\cos 2\theta + \sigma_{12}\sin 2\theta \\[8pt]
\sigma_{nt} &= -\left(\frac{\sigma_{11} - \sigma_{22}}{2}\right)\sin 2\theta + \sigma_{12}\cos 2\theta \\[8pt]
\sigma_{tt} &= \left(\frac{\sigma_{11} + \sigma_{22}}{2}\right) - \left(\frac{\sigma_{11} - \sigma_{22}}{2}\right)\cos 2\theta - \sigma_{12}\sin 2\theta
\end{aligned} $$

---

### 1.2. Esfuerzos máximos y mínimos

Derivando $\sigma_{nn}$ con respecto a $\theta$ e igualando a cero:

$$ \begin{aligned}
\frac{d\sigma_{nn}}{d\theta} = -2\left(\frac{\sigma_{11} - \sigma_{22}}{2}\right)\sin 2\theta + 2\sigma_{12}\cos 2\theta &= 0 \\[8pt]
(\sigma_{11} - \sigma_{22})\sin 2\theta &= 2\sigma_{12}\cos 2\theta
\end{aligned} $$

$$ \begin{aligned}
\tan 2\theta &= \frac{\sigma_{12}}{\dfrac{\sigma_{11} - \sigma_{22}}{2}} \\[10pt]
\theta &= \frac{1}{2}\tan^{-1}\left(\frac{2\sigma_{12}}{\sigma_{11} - \sigma_{22}}\right)
\end{aligned} $$

<script type="text/tikz">
\begin{tikzpicture}[scale=0.95, line cap=miter, line join=miter]
    \definecolor{triBlue}{RGB}{222,235,247}

    % --- 1. Triangulo rectangulo sombreado en azul claro (theta = 34.14 deg) ---
    \fill[triBlue] (0.00, 0.00) -- (4.80, 0.00) -- (4.80, 3.26) -- cycle;
    \draw[line width=1.80pt, black] (0.00, 0.00) -- (4.80, 0.00) -- (4.80, 3.26) -- cycle;

    % --- 2. Angulo interno theta ---
    \node[font=\Large] at (1.18, 0.38) {$\theta$};

    % --- 3. Etiquetas de catetos e hipotenusa ---
    % Cateto horizontal (base) con parentesis vectoriales limpios
    \node[font=\large] at (2.65, -0.72) {$\displaystyle\frac{\sigma_{11} - \sigma_{22}}{2}$};
    \draw[line width=0.85pt, black, line cap=round]
        (1.68, -0.20) .. controls (1.46, -0.45) and (1.46, -0.99) .. (1.68, -1.24);
    \draw[line width=0.85pt, black, line cap=round]
        (3.62, -0.20) .. controls (3.84, -0.45) and (3.84, -0.99) .. (3.62, -1.24);

    % Cateto vertical (derecho)
    \node[anchor=west, font=\large] at (4.96, 1.63) {$\sigma_{12}$};

    % Hipotenusa R rotada exactamente paralela al lado inclinado (34.14 deg)
    \begin{scope}[shift={(2.12, 2.38)}, rotate=34.14, line cap=round, line join=round]
        \node[rotate=34.14, font=\large] at (-1.98, 0.00) {$R =$};
        % Radical vectorial
        \draw[line width=0.80pt, black] (-1.42, -0.10) -- (-1.30, -0.02);
        \draw[line width=1.20pt, black] (-1.30, -0.02) -- (-1.12, -0.56);
        \draw[line width=0.80pt, black] (-1.12, -0.56) -- (-0.82, 0.76) -- (2.92, 0.76);
        % Fraccion entre parentesis vectoriales
        \draw[line width=0.85pt, black]
            (-0.56, 0.50) .. controls (-0.76, 0.26) and (-0.76, -0.26) .. (-0.56, -0.50);
        \node[rotate=34.14, font=\large] at (0.36, 0.00) {$\displaystyle\frac{\sigma_{11} - \sigma_{22}}{2}$};
        \draw[line width=0.85pt, black]
            (1.28, 0.50) .. controls (1.48, 0.26) and (1.48, -0.26) .. (1.28, -0.50);
        \node[rotate=34.14, font=\small] at (1.54, 0.44) {$2$};
        \node[anchor=west, rotate=34.14, font=\large] at (1.66, 0.00) {$+\; \sigma_{12}^{2}$};
    \end{scope}
\end{tikzpicture}
</script>

Figura 12: Relación geométrica entre las componentes de esfuerzo y el radio $R$ de la circunferencia de Mohr.

Sustituyendo las razones trigonométricas de $2\theta$ en las expresiones de $\sigma_{nn}$ y $\sigma_{nt}$:

$$ \begin{aligned}
\sigma_{nn} &= \left(\frac{\sigma_{11} + \sigma_{22}}{2}\right) + \frac{\left(\dfrac{\sigma_{11} - \sigma_{22}}{2}\right)^2}{R} + \frac{\sigma_{12}^2}{R} \\[8pt]
&= \left(\frac{\sigma_{11} + \sigma_{22}}{2}\right) + \sqrt{\left(\frac{\sigma_{11} - \sigma_{22}}{2}\right)^2 + \sigma_{12}^2}
\end{aligned} $$

$$ \sigma_{nt} = \left(\frac{\sigma_{22} - \sigma_{11}}{2}\right)\frac{\sigma_{12}}{R} + \sigma_{12}\frac{\left(\dfrac{\sigma_{11} - \sigma_{22}}{2}\right)}{R} = 0 $$

---

## 2. Circunferencia de Mohr

Reescribiendo las ecuaciones de transformación plana para eliminar el parámetro $2\theta$:

$$ \begin{aligned}
\sigma_{nn} - \left(\frac{\sigma_{11} + \sigma_{22}}{2}\right) &= \left(\frac{\sigma_{11} - \sigma_{22}}{2}\right)\cos 2\theta + \sigma_{12}\sin 2\theta \\[8pt]
\sigma_{nt} &= \left(\frac{\sigma_{22} - \sigma_{11}}{2}\right)\sin 2\theta + \sigma_{12}\cos 2\theta
\end{aligned} $$

Elevando al cuadrado y sumando ambas ecuaciones, se obtiene la ecuación de la **circunferencia de Mohr**:

$$ \left[\sigma_{nn} - \left(\frac{\sigma_{11} + \sigma_{22}}{2}\right)\right]^2 + \sigma_{nt}^2 = \left(\frac{\sigma_{11} - \sigma_{22}}{2}\right)^2 + \sigma_{12}^2 = R^2 $$

<script type="text/tikz">
\begin{tikzpicture}[>=latex, scale=1.23, line cap=round, line join=round]
    % Centro C = (3.40, 0), radio R = 2.80
    % Puntos A = (5.775, -1.484), B = (1.025, 1.484), H = (5.775, 1.484)

    % Ejes principales sigma (horizontal) y tau (vertical en x = 0)
    \draw[->, line width=0.80pt, black] (-0.55, 0) -- (8.55, 0) node[right] {$\sigma$};
    \draw[line width=0.80pt, black] (0, -3.55) -- (0, 4.88);
    \node[anchor=east] at (-0.08, 4.78) {$\tau^{\mbox{\tiny s.r.}}$};
    \node[anchor=east] at (-0.08, -3.32) {$\tau^{\mbox{\tiny s.c.r.}}$};
    \node[anchor=north east] at (-0.06, -0.06) {$O$};

    % Circunferencia de Mohr
    \draw[line width=1.30pt, black] (3.40, 0) circle (2.80);

    % Eje vertical por el centro C (F y G)
    \draw[line width=0.65pt, black, dash pattern=on 10pt off 4pt on 2pt off 4pt] (3.40, -3.55) -- (3.40, 3.62);

    % Diametro AB prolongado hacia x e y
    \draw[line width=0.80pt, black] (0.45, 1.84) -- (7.48, -2.55);
    \node[anchor=south east, font=\itshape] at (0.45, 1.84) {$y$};
    \node[anchor=north west, font=\itshape] at (7.50, -2.55) {$x$};

    % Radio CH
    \draw[line width=0.80pt, black] (3.40, 0) -- (5.775, 1.484);

    % Proyecciones verticales y horizontales de A y B
    \draw[line width=0.60pt, black, dashed] (1.025, 0) -- (1.025, 1.484);
    \draw[line width=0.60pt, black] (1.025, 1.484) -- (1.025, 4.85);
    \draw[line width=0.60pt, black] (5.775, -1.484) -- (5.775, 4.85);
    \draw[line width=0.60pt, black] (-0.55, 1.484) -- (1.025, 1.484);
    \draw[line width=0.60pt, black] (5.775, -1.484) -- (8.38, -1.484);

    % Puntos notables A, B, C, D, E, F, G, H
    \fill[black] (3.40, 0) circle (0.055) node[anchor=north east] {$C$};
    \fill[black] (6.20, 0) circle (0.055);
    \node[anchor=south west] at (6.24, 0.05) {$D$};
    \node[anchor=north west] at (6.24, -0.05) {$\sigma_1$};
    \fill[black] (0.60, 0) circle (0.055);
    \node[anchor=south east] at (0.56, 0.05) {$E$};
    \node[anchor=north east] at (0.56, -0.05) {$\sigma_2$};
    \fill[black] (3.40, 2.80) circle (0.055) node[anchor=south east] {$F$};
    \fill[black] (3.40, -2.80) circle (0.055) node[anchor=north west] {$G$};
    \fill[black] (5.775, 1.484) circle (0.055) node[anchor=west] {$H$};
    \fill[black] (1.025, 1.484) circle (0.055);
    \node[anchor=south east] at (0.98, 1.52) {$B$};
    \node[anchor=west, scale=0.86] at (1.14, 1.50) {($\sigma_y$, $\tau_{xy}^{\mbox{\tiny s.r.}}$)};
    \fill[black] (5.775, -1.484) circle (0.055);
    \node[anchor=south west] at (5.84, -1.44) {$A$};
    \node[anchor=north west, scale=0.86] at (5.82, -1.55) {($\sigma_x$, $\tau_{xy}^{\mbox{\tiny s.c.r.}}$)};

    % Etiquetas sigma_y y sigma_x sobre el eje sigma (sin cruzarse con la vertical AH)
    \node[anchor=north, scale=0.90] at (1.025, -0.06) {$\sigma_y$};
    \node[anchor=north west, scale=0.90] at (5.79, -0.06) {$\sigma_x$};

    % Cotas superiores bien espaciadas verticalmente (sin solapamientos)
    \draw[<->, line width=0.58pt, black] (0, 4.68) -- (5.775, 4.68)
        node[midway, fill=white, inner sep=2.5pt, scale=0.88] {$\sigma_x$};
    \draw[<->, line width=0.58pt, black] (0, 4.10) -- (1.025, 4.10)
        node[midway, fill=white, inner sep=2pt, scale=0.88] {$\sigma_y$};
    \draw[<->, line width=0.58pt, black] (1.025, 4.10) -- (5.775, 4.10)
        node[midway, fill=white, inner sep=2.5pt, scale=0.88] {$(\sigma_x - \sigma_y)$};
    \draw[<->, line width=0.58pt, black] (3.40, 3.30) -- (5.775, 3.30)
        node[midway, fill=white, inner sep=2pt, scale=0.86] {$\displaystyle\frac{\sigma_x - \sigma_y}{2}$};

    % Cotas laterales de tau_xy
    \draw[<->, line width=0.58pt, black] (-0.42, 0) -- (-0.42, 1.484)
        node[midway, fill=white, inner sep=1.5pt, scale=0.88] {$\tau_{xy}$};
    \draw[<->, line width=0.58pt, black] (8.18, 0) -- (8.18, -1.484)
        node[midway, fill=white, inner sep=1.5pt, scale=0.88] {$\tau_{xy}$};

    % Cota inferior del centro (sigma_x + sigma_y)/2
    \draw[<->, line width=0.58pt, black] (0, -3.32) -- (3.40, -3.32)
        node[midway, fill=white, inner sep=2.5pt, scale=0.88] {$\displaystyle\frac{\sigma_x + \sigma_y}{2}$};

    % Cota del radio R paralela a CA, completamente dentro del circulo (radical y parentesis vectoriales)
    \draw[line width=0.55pt, black] (3.40, 0) -- (3.00, -0.64);
    \draw[line width=0.55pt, black] (5.775, -1.484) -- (5.375, -2.124);
    \draw[<->, line width=0.55pt, black] (3.07, -0.53) -- (5.445, -2.014);
    \begin{scope}[shift={(4.04, -1.63)}, rotate=-32, scale=0.62, line cap=round, line join=round]
        \draw[line width=0.75pt, black] (-1.68, -0.08) -- (-1.56, 0.00);
        \draw[line width=1.10pt, black] (-1.56, 0.00) -- (-1.38, -0.54);
        \draw[line width=0.75pt, black] (-1.38, -0.54) -- (-1.10, 0.74) -- (2.32, 0.74);
        \draw[line width=0.80pt, black]
            (-0.88, 0.48) .. controls (-1.06, 0.25) and (-1.06, -0.25) .. (-0.88, -0.48);
        \node[rotate=-32, scale=0.62] at (-0.06, 0.00) {$\displaystyle\frac{\sigma_x - \sigma_y}{2}$};
        \draw[line width=0.80pt, black]
            (0.76, 0.48) .. controls (0.94, 0.25) and (0.94, -0.25) .. (0.76, -0.48);
        \node[rotate=-32, scale=0.50] at (0.99, 0.42) {$2$};
        \node[anchor=west, rotate=-32, scale=0.62] at (1.06, 0.00) {$+\; \tau_{xy}^{2}$};
    \end{scope}

    % Angulos 2phi y 2phi_p (arco 2phi_p bien separado a la derecha de la etiqueta de A)
    \draw[<->, line width=0.60pt, black] (4.28, 0) arc (0:32:0.88);
    \node[scale=0.88] at (4.60, 0.28) {$2\phi$};
    \draw[line width=0.60pt, black] (4.28, 0) arc (0:-32:0.88);
    \draw[<->, line width=0.60pt, black] (7.80, 0) arc (0:-32:4.40);
    \node[fill=white, inner sep=1.5pt, scale=0.88] at (7.58, -1.10) {$2\phi_p$};
\end{tikzpicture}
</script>

Figura 13: Representación geométrica de la circunferencia de Mohr para estado plano de esfuerzos.

---

### 2.1. Ejemplo de uso de la circunferencia de Mohr

En un punto de un cuerpo, en estado plano de esfuerzos y/o en estado plano de deformación, está sometido como se muestra en la figura a esfuerzos. Determinar analíticamente la dirección de los planos principales y la magnitud de los esfuerzos principales (hacer un croquis), así como:

- **a)** Dirección de los planos de máximo y mínimo esfuerzo cortante y magnitud de $\tau_{\max}$ y $\tau_{\min}$ (hacer un croquis).
- **b)** El esfuerzo normal y el esfuerzo cortante para un plano cuya normal hace un ángulo de $35^\circ$ con el eje $x$ medido en sentido horario (hacer un croquis).
- **c)** El esfuerzo normal ligado a los planos de $\tau_{\max}$ y $\tau_{\min}$ (hacer un croquis).
- **d)** El esfuerzo cortante para el cual el esfuerzo normal es nulo y la dirección del plano en que se encuentra.

Datos: $\sigma_y = 1000\text{ kg/cm}^2$, $\sigma_x = -400\text{ kg/cm}^2$, $\tau_{xy} = 600\text{ kg/cm}^2$.

<script type="text/tikz">
\begin{tikzpicture}[>=latex, scale=1.0, line cap=round, line join=round]
    \definecolor{elemBlue}{RGB}{216,226,243}
    \definecolor{arrRed}{RGB}{235,16,16}
    \definecolor{arrGreen}{RGB}{0,152,68}

    % Elemento diferencial cuadrado
    \fill[elemBlue] (-0.90, -0.90) rectangle (0.90, 0.90);
    \draw[line width=1.0pt, black] (-0.90, -0.90) rectangle (0.90, 0.90);

    % Esfuerzos normales sigma_x y sigma_y (flechas rojas)
    \draw[->, line width=2.2pt, arrRed] (0.90, 0) -- (2.30, 0) node[right, black, font=\large] {$\sigma_x$};
    \draw[->, line width=2.2pt, arrRed] (-0.90, 0) -- (-2.30, 0) node[left, black, font=\large] {$\sigma_x$};
    \draw[->, line width=2.2pt, arrRed] (0, 0.90) -- (0, 2.30) node[above, black, font=\large] {$\sigma_y$};
    \draw[->, line width=2.2pt, arrRed] (0, -0.90) -- (0, -2.30) node[below, black, font=\large] {$\sigma_y$};

    % Esfuerzos cortantes tau_xy (flechas verdes)
    \draw[->, line width=2.2pt, arrGreen] (-0.65, 1.32) -- (0.78, 1.32) node[right, black, font=\large] {$\tau_{xy}$};
    \draw[->, line width=2.2pt, arrGreen] (1.32, -0.65) -- (1.32, 0.78);
\end{tikzpicture}
</script>

Figura 14: Elemento en estado plano de esfuerzos para el ejemplo de aplicación de la circunferencia de Mohr.

---

#### Circunferencia de Mohr — Convención N° 1

$$ \tan 2\theta = \frac{600}{700} \;\rightarrow\; \theta = 20.301^\circ $$

$$ R = \sqrt{\left(\frac{\sigma_{11} - \sigma_{22}}{2}\right)^2 + \sigma_{12}^2} = 921.954 $$

$$ \begin{aligned}
\sigma_{\max} &= 300 + 921.954 = 1221.954 \\[4pt]
\sigma_{\min} &= 300 - 921.954 = -621.954
\end{aligned} $$

<script type="text/tikz">
\begin{tikzpicture}[>=latex, scale=0.92, line cap=round, line join=round]
    \definecolor{mohrGreen}{RGB}{0,162,72}
    \definecolor{axisBlue}{RGB}{52,112,188}
    \definecolor{elemBlue}{RGB}{216,226,243}
    \definecolor{arrRed}{RGB}{230,18,18}

    % =========================================================
    % IZQUIERDA: CROQUIS DEL ELEMENTO PRINCIPAL ROTADO
    % =========================================================
    \begin{scope}[shift={(-3.9, -0.1)}]
        % Ejes de referencia horizontal y vertical
        \draw[line width=0.65pt, black!75] (-2.15, 0) -- (2.15, 0);
        \draw[line width=0.65pt, black!75] (0, -2.15) -- (0, 2.15);

        % Elemento rotado con linea azul exactamente colineal al eje de compresion
        \begin{scope}[rotate=38]
            \fill[elemBlue] (-0.72, -0.72) rectangle (0.72, 0.72);
            \draw[line width=0.95pt, black] (-0.72, -0.72) rectangle (0.72, 0.72);
            % Linea azul de eje principal menor pasando exactamente por (0,0)
            \draw[line width=0.65pt, axisBlue] (0, -2.35) -- (0, 2.35);
            % sigma_max (traccion = 1221.954)
            \draw[->, line width=2.3pt, arrRed] (0.76, 0) -- (1.82, 0);
            \draw[->, line width=2.3pt, arrRed] (-0.76, 0) -- (-1.82, 0);
            % sigma_min (compresion = -621.954)
            \draw[->, line width=2.3pt, arrRed] (0, 1.82) -- (0, 0.76);
            \draw[->, line width=2.3pt, arrRed] (0, -1.82) -- (0, -0.76);
        \end{scope}

        \node[anchor=west, scale=0.92] at (1.42, 1.25) {$1221.954$};
        \node[anchor=east, scale=0.92] at (-1.05, 1.25) {$621.954$};
    \end{scope}

    % =========================================================
    % DERECHA: CIRCUNFERENCIA DE MOHR (CONVENCION N 1)
    % Escala: 1 unidad = 400 kg/cm2 -> C = (0.75, 0), R = 2.305
    % X = (-1.00, -1.50), Y = (2.50, 1.50)
    % =========================================================
    \begin{scope}[shift={(2.1, 0)}]
        \draw[->, line width=0.85pt, axisBlue] (-2.10, 0) -- (3.85, 0) node[below, black, font=\large] {$\sigma$};
        \draw[->, line width=0.85pt, axisBlue] (0, -3.15) -- (0, 3.30) node[left, black, font=\large] {$\tau$};

        % Circulo verde
        \draw[line width=2.0pt, mohrGreen] (0.75, 0) circle (2.305);

        % Diametro XY y lineas discontinuas
        \draw[line width=0.75pt, axisBlue] (-1.00, -1.50) -- (2.50, 1.50);
        \draw[line width=0.80pt, black!45, dashed] (-1.00, 0) -- (-1.00, -1.50) -- (0, -1.50);
        \draw[line width=0.80pt, black!45, dashed] (2.50, 0) -- (2.50, 1.50) -- (0, 1.50);
        \draw[line width=0.80pt, black!45, dashed] (0.75, -2.305) -- (0.75, 2.305);

        % Arcos rojos de convencion de giro centrados exactamente sobre el eje tau
        \draw[->, line width=1.15pt, arrRed] (-0.30, 2.72) arc (180:0:0.30);
        \draw[->, line width=1.15pt, arrRed] (-0.30, -2.72) arc (180:360:0.30);

        % Puntos notables
        \foreach \px/\py in {0.75/0, -1.555/0, 3.055/0, 0.75/2.305, 0.75/-2.305, -1.00/-1.50, 2.50/1.50} {
            \fill[white] (\px, \py) circle (0.105);
            \draw[line width=1.15pt, black] (\px, \py) circle (0.105);
        }

        % Etiquetas numericas y puntos X, Y
        \node[anchor=north west, scale=0.88] at (-0.96, -0.06) {$-400$};
        \node[anchor=north west, scale=0.88] at (0.86, -0.08) {$300$};
        \node[anchor=north, scale=0.88] at (2.50, -0.10) {$1000$};
        \node[anchor=east, scale=0.88] at (-0.08, 1.50) {$600$};
        \node[anchor=west, scale=0.88] at (0.06, -1.50) {$-600$};
        \node[anchor=north east, font=\large] at (-1.12, -1.52) {$X$};
        \node[anchor=south west, font=\large] at (2.56, 1.56) {$Y$};
    \end{scope}
\end{tikzpicture}
</script>

Figura 15: Circunferencia de Mohr según la Convención N° 1 y orientación de los esfuerzos principales.

---

#### Circunferencia de Mohr — Convención N° 2

$$ \tan 2\theta = \frac{600}{700} \;\rightarrow\; \theta = 20.301^\circ $$

$$ R = \sqrt{\left(\frac{\sigma_{11} - \sigma_{22}}{2}\right)^2 + \sigma_{12}^2} = 921.954 $$

$$ \begin{aligned}
\sigma_{\max} &= 300 + 921.954 = 1221.954 \\[4pt]
\sigma_{\min} &= 300 - 921.954 = -621.954
\end{aligned} $$

<script type="text/tikz">
\begin{tikzpicture}[>=latex, scale=0.92, line cap=round, line join=round]
    \definecolor{mohrGreen}{RGB}{0,162,72}
    \definecolor{axisBlue}{RGB}{52,112,188}
    \definecolor{elemBlue}{RGB}{216,226,243}
    \definecolor{arrRed}{RGB}{230,18,18}

    % =========================================================
    % IZQUIERDA: CROQUIS DEL ELEMENTO CON EJES x, y, n Y 20.301 deg
    % =========================================================
    \begin{scope}[shift={(-3.9, -0.1)}]
        \draw[line width=0.95pt, black] (-2.15, 0) -- (2.15, 0) node[right, font=\large] {$x$};
        \draw[line width=0.95pt, black] (0, -2.15) -- (0, 2.15) node[right, font=\large] {$y$};

        % Elemento rotado con eje n discontinuo exactamente colineal a la compresion
        \begin{scope}[rotate=38]
            \fill[elemBlue] (-0.72, -0.72) rectangle (0.72, 0.72);
            \draw[line width=0.95pt, black] (-0.72, -0.72) rectangle (0.72, 0.72);
            \draw[line width=0.85pt, axisBlue, dashed] (0, -2.42) -- (0, 2.32);
            \draw[->, line width=2.3pt, arrRed] (0.76, 0) -- (1.82, 0);
            \draw[->, line width=2.3pt, arrRed] (-0.76, 0) -- (-1.82, 0);
            \draw[->, line width=2.3pt, arrRed] (0, 1.82) -- (0, 0.76);
            \draw[->, line width=2.3pt, arrRed] (0, -1.82) -- (0, -0.76);
        \end{scope}

        % Etiqueta del eje n en el extremo inferior de la linea punteada (-52 deg)
        \node[anchor=west, font=\large] at (1.54, -1.92) {$n$};

        % Arco exacto entre el eje +x (0 deg) y el eje n (-52 deg)
        \draw[->, line width=0.72pt, black] (1.36, 0) arc (0:-52:1.36);
        \node[anchor=west, scale=0.88] at (1.30, -0.74) {$20.301^\circ$};

        \node[anchor=west, scale=0.92] at (1.42, 1.25) {$1221.954$};
        \node[anchor=east, scale=0.92] at (-1.05, 1.25) {$621.954$};
    \end{scope}

    % =========================================================
    % DERECHA: CIRCUNFERENCIA DE MOHR (CONVENCION N 2)
    % X = (-1.00, 1.50), Y = (2.50, -1.50), C = (0.75, 0)
    % =========================================================
    \begin{scope}[shift={(2.1, 0)}]
        \draw[->, line width=0.85pt, axisBlue] (-2.10, 0) -- (3.85, 0) node[below, black, font=\large] {$\sigma$};
        \draw[->, line width=0.85pt, axisBlue] (0, -3.15) -- (0, 3.30) node[left, black, font=\large] {$\tau$};

        % Circulo verde
        \draw[line width=2.0pt, mohrGreen] (0.75, 0) circle (2.305);

        % Diametro XY y lineas discontinuas
        \draw[line width=0.75pt, axisBlue] (-1.00, 1.50) -- (2.50, -1.50);
        \draw[line width=0.80pt, black!45, dashed] (-1.00, 0) -- (-1.00, 1.50) -- (0, 1.50);
        \draw[line width=0.80pt, black!45, dashed] (2.50, 0) -- (2.50, -1.50) -- (0, -1.50);
        \draw[line width=0.80pt, black!45, dashed] (0.75, -2.305) -- (0.75, 2.305);

        % Arcos rojos de convencion de giro centrados exactamente sobre el eje tau
        \draw[->, line width=1.15pt, arrRed] (0.30, 2.72) arc (0:180:0.30);
        \draw[->, line width=1.15pt, arrRed] (0.30, -2.72) arc (0:-180:0.30);
        % Arco rojo interno antihorario desde radio CX hacia el eje sigma
        \draw[->, line width=1.20pt, arrRed] (-0.12, 0.78) arc (70:230:0.42);

        % Puntos notables
        \foreach \px/\py in {0.75/0, -1.555/0, 3.055/0, 0.75/2.305, 0.75/-2.305, -1.00/1.50, 2.50/-1.50} {
            \fill[white] (\px, \py) circle (0.105);
            \draw[line width=1.15pt, black] (\px, \py) circle (0.105);
        }

        % Etiquetas numericas y puntos X, Y, N
        \node[anchor=north, scale=0.88] at (-1.00, -0.10) {$-400$};
        \node[anchor=north east, font=\large] at (-1.62, -0.12) {$N$};
        \node[anchor=south west, scale=0.88] at (0.85, 0.08) {$300$};
        \node[anchor=south, scale=0.88] at (2.50, 0.10) {$1000$};
        \node[anchor=south, scale=0.88] at (-0.48, 1.54) {$600$};
        \node[anchor=east, scale=0.88] at (-0.08, -1.50) {$-600$};
        \node[anchor=south east, font=\large] at (-1.12, 1.52) {$X$};
        \node[anchor=north west, font=\large] at (2.56, -1.56) {$Y$};
    \end{scope}
\end{tikzpicture}
</script>

Figura 16: Circunferencia de Mohr según la Convención N° 2 y orientación del eje normal $n$.

---

## 3. Esfuerzo Cortante Máximo

Para un estado triaxial de esfuerzos caracterizado por los esfuerzos principales $\sigma_1 \ge \sigma_2 \ge \sigma_3$, los tres círculos de Mohr definen los esfuerzos cortantes máximos en cada uno de los tres planos principales:

<script type="text/tikz">
\begin{tikzpicture}[>=latex, scale=0.84, line cap=round, line join=round]
    \definecolor{mohrShade}{RGB}{222,224,228}
    \definecolor{arrRed}{RGB}{230,18,18}

    % =========================================================
    % 1. IZQUIERDA: CUBO AXONOMETRICO EN DIRECCIONES PRINCIPALES
    % Vertice frontal interior Vc = (0.45, 0.25)
    % Vectores de ejes principales:
    % a1 = (1.25, -0.68), a2 = (0.62, 1.28), a3 = (-0.96, -0.34)
    % =========================================================
    \begin{scope}[shift={(-5.4, 0.0)}]
        % Contorno exterior del cubo
        \draw[line width=0.72pt, black!75]
            (-1.42, -0.35) -- (-0.17, -1.03) -- (0.79, -0.69) -- (1.41, 0.59)
            -- (0.16, 1.27) -- (-0.80, 0.93) -- cycle;
        % Tres aristas interiores concurrentes en Vc = (0.45, 0.25)
        \draw[line width=0.72pt, black!75] (-0.80, 0.93) -- (0.45, 0.25) -- (1.41, 0.59);
        \draw[line width=0.72pt, black!75] (0.45, 0.25) -- (-0.17, -1.03);

        % Eje y flecha sigma_1 desde centro de cara derecha C1 = (0.62, -0.22)
        \draw[line width=0.55pt, black!65] (0.62, -0.22) -- (2.38, -1.18);
        \draw[->, line width=2.2pt, arrRed] (0.62, -0.22) -- (1.92, -0.93);
        \node[anchor=north, color=arrRed, font=\large] at (1.72, -0.96) {$\sigma_1$};

        % Eje y flecha sigma_2 desde centro de cara superior C2 = (0.305, 0.76)
        \draw[line width=0.55pt, black!65] (0.305, 0.76) -- (1.20, 2.61);
        \draw[->, line width=2.2pt, arrRed] (0.305, 0.76) -- (0.98, 2.15);
        \node[anchor=west, color=arrRed, font=\large] at (0.96, 1.98) {$\sigma_2$};

        % Eje y flecha sigma_3 desde centro de cara frontal C3 = (-0.485, -0.05)
        \draw[line width=0.55pt, black!65] (-0.485, -0.05) -- (-2.30, -0.69);
        \draw[->, line width=2.2pt, arrRed] (-0.485, -0.05) -- (-1.78, -0.51);
        \node[anchor=north, color=arrRed, font=\large] at (-1.52, -0.52) {$\sigma_3$};
    \end{scope}

    % =========================================================
    % 2. CENTRO: TRES CIRCULOS DE MOHR 3D (SIN CLIP)
    % sigma_3 = -1.20, sigma_2 = 0.40, sigma_1 = 3.20
    % C13 = 1.00, R13 = 2.20 | C23 = -0.40, R23 = 0.80 | C12 = 1.80, R12 = 1.40
    % =========================================================
    \begin{scope}[shift={(-0.2, 0.0)}]
        % Region sombreada entre circulo exterior y dos interiores
        \fill[mohrShade] (1.00, 0) circle (2.20);
        \fill[white] (-0.40, 0) circle (0.80);
        \fill[white] (1.80, 0) circle (1.40);

        % Contornos de los tres circulos
        \draw[line width=1.20pt, black] (1.00, 0) circle (2.20);
        \draw[line width=1.20pt, black] (-0.40, 0) circle (0.80);
        \draw[line width=1.20pt, black] (1.80, 0) circle (1.40);

        % Ejes sigma y tau
        \draw[line width=0.80pt, black] (-1.65, 0) -- (3.85, 0) node[right] {$\sigma$};
        \draw[line width=0.80pt, black] (0, -2.55) -- (0, 2.95) node[above] {$\tau$};

        % Lineas verticales discontinuas de tau_1/3, tau_1/2, tau_2/3
        \draw[line width=0.68pt, black, dashed] (1.00, 0) -- (1.00, 2.20);
        \draw[line width=0.68pt, black, dashed] (1.80, 0) -- (1.80, 1.40);
        \draw[line width=0.68pt, black, dashed] (-0.40, 0) -- (-0.40, 0.80);

        % Etiquetas de esfuerzos principales y cortantes maximos
        \node[anchor=north west, scale=0.90] at (-1.18, -0.04) {$\sigma_3$};
        \node[anchor=north west, scale=0.90] at (0.42, -0.04) {$\sigma_2$};
        \node[anchor=north west, scale=0.90] at (3.22, -0.04) {$\sigma_1$};
        \node[anchor=south, scale=0.90] at (1.00, 2.24) {$\tau_{1/3}$};
        \node[anchor=south, scale=0.90] at (1.80, 1.44) {$\tau_{1/2}$};
        \node[anchor=south, scale=0.90] at (-0.40, 0.84) {$\tau_{2/3}$};
    \end{scope}

    % =========================================================
    % 3. DERECHA: PLANO DE CORTANTE MAXIMO A 45 GRADOS
    % =========================================================
    \begin{scope}[shift={(4.9, -0.95)}]
        \draw[line width=0.68pt, black, dashed] (0, 0) -- (0, 2.25) -- (2.25, 2.25);
        \fill[mohrShade] (0, 0) -- (2.25, 0) -- (2.25, 2.25) -- cycle;
        \draw[line width=1.10pt, black] (0, 0) -- (2.25, 0) -- (2.25, 2.25) -- cycle;

        % Esfuerzos sigma_1 y sigma_2 en las caras ortogonales
        \draw[->, line width=1.70pt, black] (2.25, 1.125) -- (3.08, 1.125);
        \node[anchor=north, scale=0.92] at (2.82, 1.05) {$\sigma_1$};
        \draw[->, line width=1.70pt, black] (1.125, 0) -- (1.125, -0.82);
        \node[anchor=west, scale=0.92] at (1.20, -0.64) {$\sigma_2$};

        % Esfuerzo normal sigma y cortante tau_1/2 cruzados ortogonalmente sobre la cara inclinada
        \draw[->, line width=1.70pt, black] (1.125, 1.125) -- (0.64, 1.61);
        \node[anchor=east, scale=0.92] at (0.60, 1.44) {$\sigma$};
        \draw[->, line width=1.70pt, black] (0.52, 1.01) -- (1.24, 1.73);
        \node[anchor=south, scale=0.92] at (1.02, 1.72) {$\tau_{1/2}$};
    \end{scope}
\end{tikzpicture}
</script>

Figura 17: Representación tridimensional de los círculos de Mohr y esfuerzos cortantes máximos.

$$ \tau_{1/2} = \frac{\sigma_1 - \sigma_2}{2}, \qquad \tau_{2/3} = \frac{\sigma_2 - \sigma_3}{2}, \qquad \tau_{1/3} = \frac{\sigma_1 - \sigma_3}{2} $$

---

## 4. Formulario Resumen

| Concepto / Magnitud | Expresión |
| :--- | :--- |
| Transformación plana de esfuerzos | $\sigma' = R\sigma R^T$<br><br>$\displaystyle \sigma_{nn} = \frac{\sigma_{11} + \sigma_{22}}{2} + \frac{\sigma_{11} - \sigma_{22}}{2}\cos 2\theta + \sigma_{12}\sin 2\theta$ |
| Esfuerzo cortante en el plano | $\displaystyle \sigma_{nt} = -\frac{\sigma_{11} - \sigma_{22}}{2}\sin 2\theta + \sigma_{12}\cos 2\theta$ |
| Ángulo principal y esfuerzos extremos | $\displaystyle \tan 2\theta = \frac{2\sigma_{12}}{\sigma_{11} - \sigma_{22}}$<br><br>$\displaystyle \sigma_{\max,\min} = \frac{\sigma_{11} + \sigma_{22}}{2} \pm \sqrt{\left(\frac{\sigma_{11} - \sigma_{22}}{2}\right)^2 + \sigma_{12}^2}$ |
| Circunferencia de Mohr | $\displaystyle \left[\sigma_{nn} - \left(\frac{\sigma_{11} + \sigma_{22}}{2}\right)\right]^2 + \sigma_{nt}^2 = R^2$ |
| Esfuerzos cortantes máximos (3D) | $\displaystyle \tau_{1/2} = \frac{\sigma_1 - \sigma_2}{2}, \quad \tau_{2/3} = \frac{\sigma_2 - \sigma_3}{2}, \quad \tau_{1/3} = \frac{\sigma_1 - \sigma_3}{2}$ |
