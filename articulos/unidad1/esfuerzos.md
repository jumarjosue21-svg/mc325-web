## 1. Cuerpo Sujeto a un Conjunto de Cargas Externas

Un medio continuo sometido a un conjunto de cargas externas $P_1, P_2, P_3, P_4$ desarrolla esfuerzos internos en cada punto $Q$ del interior del cuerpo, los cuales pueden analizarse al seccionar el sólido mediante planos ortogonales que pasan por dicho punto.

<script type="text/tikz">
\begin{tikzpicture}[>=latex, font=\sffamily, scale=0.88]
  \definecolor{cadBlue}{RGB}{0,20,245}
  \definecolor{cadGray}{RGB}{190,190,190}
  \definecolor{forceRed}{RGB}{230,15,15}
  \definecolor{planeBeige}{RGB}{250,236,207}
  \definecolor{planeBlue}{RGB}{198,220,238}
  \definecolor{planeGreenA}{RGB}{190,245,185}
  \definecolor{planeGreenB}{RGB}{145,225,160}

  % =========================================================
  % FIGURA IZQUIERDA: MEDIO CONTINUO SUJETO A CARGAS EXTERNAS
  % =========================================================
  \begin{scope}[shift={(0,0)}]
    % --- Lineas grises de construccion (caja isometrica y tangencias) ---
    % Cara superior de la caja envolvente (z = 3.5)
    \draw[thin, cadGray] (0.000,3.500) -- (5.196,6.500) -- (6.928,5.500) -- (1.732,2.500) -- cycle;
    \draw[thin, cadGray] (0.866,3.000) -- (5.196,5.500);
    \draw[thin, cadGray] (4.330,6.000) -- (6.062,5.000);

    % Cara inferior de la caja envolvente (z = 0)
    \draw[thin, cadGray] (0.000,0.000) -- (5.196,3.000) -- (6.928,2.000) -- (1.732,-1.000) -- cycle;

    % Generatrices de tangencia del redondeo inferior y de la oreja superior
    \draw[thin, cadGray] (3.997,2.308) -- (5.729,1.308);
    \draw[thin, cadGray] (4.330,2.885) -- (6.062,1.885);
    \draw[thin, cadGray] (4.330,4.000) -- (6.062,3.000);
    \draw[thin, cadGray] (5.196,5.500) -- (6.928,4.500);

    % Plano medio horizontal sobre el cuerpo (z = 1.75, prolongado hasta el arco de la oreja)
    \draw[thin, cadGray] (0.866,2.250) arc (120:240:0.57735) arc (240:300:1.73205) -- (6.639,3.583);

    % Aristas verticales de la caja y lineas verticales de tangencia
    \draw[thin, cadGray] (0.000,0.000) -- (0.000,3.500);
    \draw[thin, cadGray] (1.732,-1.000) -- (1.732,2.500);
    \draw[thin, cadGray] (5.196,3.000) -- (5.196,6.500);
    \draw[thin, cadGray] (6.928,2.000) -- (6.928,5.500);
    \draw[thin, cadGray] (0.866,-0.500) -- (0.866,4.000);
    \draw[thin, cadGray] (2.598,-0.500) -- (2.598,3.000);

    % Perfil posterior oculto (v = 0) perfectamente tangente y agujeros posteriores
    \draw[thin, cadGray] (0.577,0.000) arc (180:120:0.57735);
    \draw[thin, cadGray] (4.907,6.000) arc (60:0:0.57735) arc (0:-60:1.73205) -- (4.330,2.885) arc (0:-60:0.66684);
    \draw[thin, cadGray, rotate around={60:(4.330,5.000)}] (4.330,5.000) ellipse (0.52 and 0.30);
    \draw[thin, cadGray, rotate around={60:(4.023,2.795)}] (4.023,2.795) ellipse (0.21 and 0.125);

    % --- Contorno principal de la pieza en azul (trazo continuo cerrado) ---
    \draw[line width=1.25pt, cadBlue, line join=round]
      (4.330,6.000) -- (0.866,4.000)
      arc (120:240:0.57735)
      arc (240:300:1.73205)
      -- (6.062,5.000)
      arc (120:0:0.57735)
      arc (0:-60:1.73205)
      -- (6.062,1.885)
      arc (0:-60:0.66684)
      -- (2.598,-0.500)
      arc (300:240:1.73205)
      arc (240:180:0.57735)
      -- (0.577,3.500);

    % Oreja superior trasera y generatriz superior de la oreja
    \draw[line width=1.25pt, cadBlue, line join=round]
      (4.330,6.000) arc (120:60:0.57735) -- (6.639,5.000);

    % Agujeros en la cara frontal derecha (v = 1)
    \draw[line width=1.25pt, cadBlue, rotate around={60:(6.062,4.000)}] (6.062,4.000) ellipse (0.52 and 0.30);
    \draw[line width=1.25pt, cadBlue, rotate around={60:(5.758281,1.704545)}] (5.758281,1.704546) ellipse (0.21 and 0.125);

    % --- Flechas de fuerzas externas P1, P2, P3, P4 ---
    % P1
    \filldraw[fill=forceRed, draw=black, very thin]
      (1.460,5.050) -- (1.540,5.050) -- (1.540,3.850) -- (1.630,3.850) -- (1.500,3.480) -- (1.370,3.850) -- (1.460,3.850) -- cycle;
    \node[above] at (1.550,5.080) {\large $\mathsf{P}_{\!\mathsf{1}}$};

    % P2
    \filldraw[fill=forceRed, draw=black, very thin]
      (2.960,5.850) -- (3.040,5.850) -- (3.040,4.650) -- (3.130,4.650) -- (3.000,4.280) -- (2.870,4.650) -- (2.960,4.650) -- cycle;
    \node[above] at (3.100,5.880) {\large $\mathsf{P}_{\!\mathsf{2}}$};

    % P3
    \filldraw[fill=forceRed, draw=black, very thin]
      (4.310,6.580) -- (4.390,6.580) -- (4.390,5.380) -- (4.480,5.380) -- (4.350,5.010) -- (4.220,5.380) -- (4.310,5.380) -- cycle;
    \node[above right] at (4.280,6.560) {\large $\mathsf{P}_{\!\mathsf{3}}$};

    % P4
    \begin{scope}[shift={(2.598,1.250)}, rotate=-30]
      \filldraw[fill=forceRed, draw=black, very thin]
        (0.000,0.000) -- (0.370,0.130) -- (0.370,0.040) -- (1.650,0.040) -- (1.650,-0.040) -- (0.370,-0.040) -- (0.370,-0.130) -- cycle;
    \end{scope}
    \node[right] at (3.880,0.710) {\large $\mathsf{P}_{\!\mathsf{4}}$};

    % Titulo inferior izquierdo
    \node[anchor=north west, align=left] at (0.00,-1.35)
      {\fontsize{14}{17}\selectfont\sffamily Medio continuo sujeto a\\[2pt]\fontsize{14}{17}\selectfont\sffamily cargas externas};
  \end{scope}

  % =========================================================
  % FIGURA DERECHA: UN PUNTO DENTRO DEL CUERPO
  % =========================================================
  \begin{scope}[shift={(10.2,0.35)}]
    % --- Planos internos que se intersectan en Q (u=0.5, v=0.5, z=1.75) ---
    % 1. Plano vertical crema (u = 0.5)
    \fill[planeBeige, opacity=0.88]
      (0.866,0.500) -- (2.598,-0.500) -- (2.598,3.000) -- (0.866,4.000) -- cycle;

    % 2. Plano vertical celeste inferior (v = 0.5, z in [0,1.75])
    \fill[planeBlue, opacity=0.88]
      (0.866,-0.500) -- (1.732,0.000) -- (1.732,1.750) -- (0.866,1.250) -- cycle;

    % 3. Plano horizontal verde (z = 1.75)
    \fill[planeGreenA, opacity=0.88]
      (1.732,1.750) -- (0.866,2.250) arc (120:240:0.57735) -- cycle;
    \fill[planeGreenB, opacity=0.90]
      (1.732,1.750) -- (0.866,1.250) arc (240:300:1.73205) -- cycle;

    % 4. Plano vertical celeste superior (v = 0.5, z in [1.75,3.5])
    \fill[planeBlue, opacity=0.78]
      (0.866,1.250) -- (1.732,1.750) -- (1.732,3.500) -- (0.866,3.000) -- cycle;

    % Bordes y lineas de interseccion de los planos
    \draw[thin, cadGray!90!black] (0.866,0.500) -- (0.866,4.000);
    \draw[thin, cadGray!90!black] (0.866,4.000) -- (2.598,3.000);
    \draw[thin, cadGray!90!black] (0.866,0.500) -- (2.598,-0.500);
    \draw[thin, cadGray!90!black] (0.866,2.250) -- (2.598,1.250);
    \draw[thin, cadGray!90!black] (0.866,1.250) -- (1.732,1.750);
    \draw[thin, cadGray!90!black] (1.732,0.000) -- (1.732,3.500);
    \draw[thin, cadGray!90!black] (0.866,2.250) arc (120:240:0.57735) arc (240:300:1.73205);

    % --- Lineas grises de construccion (caja isometrica y tangencias) ---
    \draw[thin, cadGray] (0.000,3.500) -- (5.196,6.500) -- (6.928,5.500) -- (1.732,2.500) -- cycle;
    \draw[thin, cadGray] (0.866,3.000) -- (1.73,3.51);
    \draw[thin, cadGray] (4.330,6.000) -- (6.062,5.000);

    \draw[thin, cadGray] (0.000,0.000) -- (5.196,3.000) -- (6.928,2.000) -- (1.732,-1.000) -- cycle;

    % Generatrices de tangencia del redondeo inferior y de la oreja superior
    \draw[thin, cadGray] (3.997,2.308) -- (5.729,1.308);
    \draw[thin, cadGray] (4.330,2.885) -- (6.062,1.885);
    \draw[thin, cadGray] (4.330,4.000) -- (6.062,3.000);
    \draw[thin, cadGray] (5.196,5.500) -- (6.928,4.500);

    % Aristas verticales de la caja y lineas verticales de tangencia
    \draw[thin, cadGray] (0.000,0.000) -- (0.000,3.500);
    \draw[thin, cadGray] (1.732,-1.000) -- (1.732,2.500);
    \draw[thin, cadGray] (5.196,3.000) -- (5.196,6.500);
    \draw[thin, cadGray] (6.928,2.000) -- (6.928,5.500);
    \draw[thin, cadGray] (0.866,-0.500) -- (0.866,3.000);
    \draw[thin, cadGray] (2.598,-0.500) -- (2.598,3.000);

    % Perfil posterior oculto perfectamente tangente y agujeros posteriores
    \draw[thin, cadGray] (0.577,0.000) arc (180:120:0.57735);
    \draw[thin, cadGray] (4.907,6.000) arc (60:0:0.57735) arc (0:-60:1.73205) -- (4.330,2.885) arc (0:-60:0.66684);
    \draw[thin, cadGray, rotate around={60:(4.330,5.000)}] (4.330,5.000) ellipse (0.52 and 0.30);
    \draw[thin, cadGray, rotate around={60:(4.023,2.795)}] (4.023,2.795) ellipse (0.21 and 0.125);

    % --- Contorno principal de la pieza en azul (trazo continuo cerrado) ---
    \draw[line width=1.25pt, cadBlue, line join=round]
      (4.330,6.000) -- (0.866,4.000)
      arc (120:240:0.57735)
      arc (240:300:1.73205)
      -- (6.062,5.000)
      arc (120:0:0.57735)
      arc (0:-60:1.73205)
      -- (6.062,1.885)
      arc (0:-60:0.66684)
      -- (2.598,-0.500)
      arc (300:240:1.73205)
      arc (240:180:0.57735)
      -- (0.577,3.500);

    % Oreja superior trasera y generatriz superior de la oreja
    \draw[line width=1.25pt, cadBlue, line join=round]
      (4.330,6.000) arc (120:60:0.57735) -- (6.639,5.000);

    % Agujeros en la cara frontal derecha (v = 1)
    \draw[line width=1.25pt, cadBlue, rotate around={60:(6.062,4.000)}] (6.062,4.000) ellipse (0.52 and 0.30);
    \draw[line width=1.25pt, cadBlue, rotate around={60:(5.746265,1.695455)}] (5.746265,1.695455) ellipse (0.21 and 0.125);

    % --- Punto interno Q ---
    \filldraw[fill=white, draw=cadBlue, line width=1.2pt] (1.732,1.750) circle (0.075);
    \node[right] at (1.780,1.770) {\small $\mathsf{Q}$};

    % Titulo inferior derecho
    \node[anchor=north west, align=left] at (0.55,-1.55)
      {\fontsize{14}{17}\selectfont\sffamily Un punto dentro del cuerpo};
  \end{scope}
\end{tikzpicture}
</script>

Figura 1: Medio continuo sujeto a un conjunto de cargas externas y ubicación de un punto $Q$ dentro del cuerpo.

---

### 1.1. Vector de fuerzas en el plano 1

<script type="text/tikz">
\begin{tikzpicture}[scale=0.92, line cap=round, line join=round]
    \definecolor{cutCream}{RGB}{254,244,222}
    \definecolor{solidBlue}{RGB}{0,24,218}
    \definecolor{wireGray}{RGB}{196,196,196}
    \definecolor{diskOrange}{RGB}{242,162,42}
    \definecolor{vecGreen}{RGB}{28,118,52}
    \definecolor{vecSalmon}{RGB}{246,134,132}
    \definecolor{axisOrange}{RGB}{244,164,46}

    % =========================================================
    % 1. PLANO DE CORTE 1 (CARA FRONTAL IZQUIERDA, X = 0)
    % =========================================================
    \fill[cutCream] (0.000, 0.000) -- (1.732, -1.000) -- (1.732, 2.560) -- (0.000, 3.560) -- cycle;

    % =========================================================
    % 2. PROYECCIONES ISOMETRICAS, CAJA ENVOLVENTE Y ARISTAS OCULTAS
    % =========================================================
    \begin{scope}[color=wireGray, line width=0.52pt]
        % Ejes auxiliares exclusivamente sobre el plano de corte (X = 0)
        \draw (0.000, 1.780) -- (1.732, 0.780);
        \draw (0.866, -0.500) -- (0.866, 3.060);

        % Caja envolvente posterior (solo aristas visibles/proyeccion)
        \draw (3.551, 5.610) -- (4.434, 6.120) -- (6.166, 5.120) -- (5.283, 4.610);
        \draw (4.434, 6.120) -- (4.434, 2.560) -- (6.166, 1.560) -- (6.166, 5.120);
        \draw (0.000, 0.000) -- (4.434, 2.560);
        \draw (4.919, 0.840) -- (6.166, 1.560);

        % Cuatro lineas paralelas de proyeccion de tangencias (Y=0 -> Y=W)
        \draw (3.551, 5.610) -- (5.283, 4.610);
        \draw (3.551, 3.570) -- (5.283, 2.570);
        \draw (3.551, 2.470) -- (5.283, 1.470);
        \draw (3.187, 1.840) -- (4.919, 0.840);

        % Contorno oculto de la cara posterior izquierda (Y = 0)
        \draw (4.175, 5.672)
            .. controls (4.428, 5.526) and (4.504, 5.131) .. (4.367, 4.671)
            .. controls (4.230, 4.211) and (3.908, 3.776) .. (3.551, 3.570)
            -- (3.551, 2.470)
            .. controls (3.551, 2.238) and (3.388, 1.956) .. (3.187, 1.840);

        % Agujero superior posterior oculto (Y = 0)
        \draw (4.036, 4.870)
            .. controls (4.036, 5.179) and (3.819, 5.305) .. (3.551, 5.150)
            .. controls (3.283, 4.995) and (3.066, 4.619) .. (3.066, 4.310)
            .. controls (3.066, 4.001) and (3.283, 3.875) .. (3.551, 4.030)
            .. controls (3.819, 4.185) and (4.036, 4.561) .. (4.036, 4.870) -- cycle;

        % Agujero inferior posterior oculto (Y = 0)
        \draw (3.412, 2.310)
            .. controls (3.412, 2.420) and (3.335, 2.465) .. (3.239, 2.410)
            .. controls (3.143, 2.355) and (3.066, 2.220) .. (3.066, 2.110)
            .. controls (3.066, 2.000) and (3.143, 1.955) .. (3.239, 2.010)
            .. controls (3.335, 2.065) and (3.412, 2.200) .. (3.412, 2.310) -- cycle;
    \end{scope}

    % =========================================================
    % 3. CONTORNO PRINCIPAL VISIBLE DEL SOLIDO (AZUL)
    % =========================================================
    \begin{scope}[color=solidBlue, line width=1.15pt]
        % Borde del plano de corte (X = 0)
        \draw (0.000, 0.000) -- (1.732, -1.000) -- (1.732, 2.560) -- (0.000, 3.560) -- cycle;

        % Cara superior y generatriz tangente del lobulo superior (alpha = 45 deg)
        \draw (0.000, 3.560) -- (3.551, 5.610)
            .. controls (3.785, 5.745) and (4.010, 5.768) .. (4.175, 5.672)
            -- (5.907, 4.672);

        % Perfil completo visible de la cara frontal derecha (Y = 2.00)
        \draw (1.732, 2.560) -- (5.283, 4.610)
            .. controls (5.771, 4.892) and (6.166, 4.663) .. (6.166, 4.100)
            .. controls (6.166, 3.537) and (5.771, 2.852) .. (5.283, 2.570)
            -- (5.283, 1.470)
            .. controls (5.283, 1.238) and (5.120, 0.956) .. (4.919, 0.840)
            -- (1.732, -1.000);

        % Agujero superior frontal (Y = 2.00)
        \draw (5.768, 3.870)
            .. controls (5.768, 4.179) and (5.551, 4.305) .. (5.283, 4.150)
            .. controls (5.015, 3.995) and (4.798, 3.619) .. (4.798, 3.310)
            .. controls (4.798, 3.001) and (5.015, 2.875) .. (5.283, 3.030)
            .. controls (5.551, 3.185) and (5.768, 3.561) .. (5.768, 3.870) -- cycle;

        % Agujero inferior frontal (Y = 2.00)
        \draw (5.13, 1.36)
            .. controls (5.13, 1.47) and (5.05, 1.51) .. (4.96, 1.46)
            .. controls (4.86, 1.4) and (4.78, 1.27) .. (4.78, 1.16)
            .. controls (4.78, 1.05) and (4.86, 1) .. (4.96, 1.06)
            .. controls (5.05, 1.11) and (5.13, 1.25) .. (5.13, 1.36) -- cycle;
    \end{scope}

    % =========================================================
    % 4. AREA DIFERENCIAL DELTA A1, PUNTO Q Y VECTORES (n1, dF1)
    % =========================================================
    % Elipse isometrica naranja Delta A1 centrada en Q = (0.866, 1.280)
    \fill[diskOrange] (1.160, 1.110)
        .. controls (1.160, 1.298) and (1.029, 1.526) .. (0.866, 1.620)
        .. controls (0.703, 1.714) and (0.572, 1.638) .. (0.572, 1.450)
        .. controls (0.572, 1.262) and (0.703, 1.034) .. (0.866, 0.940)
        .. controls (1.029, 0.846) and (1.160, 0.922) .. (1.160, 1.110) -- cycle;
    \draw[line width=0.55pt, black!80] (1.160, 1.110)
        .. controls (1.160, 1.298) and (1.029, 1.526) .. (0.866, 1.620)
        .. controls (0.703, 1.714) and (0.572, 1.638) .. (0.572, 1.450)
        .. controls (0.572, 1.262) and (0.703, 1.034) .. (0.866, 0.940)
        .. controls (1.029, 0.846) and (1.160, 0.922) .. (1.160, 1.110) -- cycle;

    % Vector normal n1 (salmon, direccion +x)
    \filldraw[fill=vecSalmon, draw=black!80, line width=0.55pt]
        (0.887, 1.244) -- (-0.135, 0.654) -- (-0.177, 0.726) -- (0.845, 1.316) -- cycle;
    \filldraw[fill=vecSalmon, draw=black!80, line width=0.55pt]
        (-0.485, 0.500) -- (-0.083, 0.564)
        .. controls (-0.090, 0.636) and (-0.169, 0.774) .. (-0.228, 0.816) -- cycle;

    % Vector fuerza Delta F1 (verde oscuro, direccion oblicua superior izquierda)
    \filldraw[fill=vecGreen, draw=black!80, line width=0.55pt]
        (0.845, 1.244) -- (-0.177, 1.834) -- (-0.135, 1.906) -- (0.887, 1.316) -- cycle;
    \filldraw[fill=vecGreen, draw=black!80, line width=0.55pt]
        (-0.485, 2.060) -- (-0.228, 1.744)
        .. controls (-0.169, 1.786) and (-0.090, 1.924) .. (-0.083, 1.996) -- cycle;

    % Punto Q (aro azul sobre el origen de ambos vectores)
    \fill[white] (0.866, 1.280) circle (0.055);
    \draw[solidBlue, line width=0.95pt] (0.866, 1.280) circle (0.055);

    % Etiquetas del plano de corte
    \node[anchor=east, font=\large] at (-0.52, 2.12) {$\Delta F_1$};
    \node[anchor=north, font=\large] at (-0.56, 0.44) {$n_1$};
    \node[anchor=west, font=\small] at (0.92, 1.68) {$\Delta A_1$};
    \node[anchor=center, font=\footnotesize] at (0.93, 1.12) {$Q$};

    % =========================================================
    % 5. TRIADA DE EJES COORDENADOS (x, y, z) INFERIOR DERECHA
    % =========================================================
    % Eje z (verde oscuro, vertical arriba)
    \filldraw[fill=vecGreen, draw=black!80, line width=0.50pt]
        (5.134, -1.290) -- (5.134, -0.270) -- (5.206, -0.270) -- (5.206, -1.290) -- cycle;
    \filldraw[fill=vecGreen, draw=black!80, line width=0.50pt]
        (5.170, 0.050) -- (5.045, -0.270)
        .. controls (5.101, -0.296) and (5.239, -0.296) .. (5.295, -0.270) -- cycle;
    \node[anchor=west, font=\itshape\large] at (5.32, -0.02) {$z$};

    % Eje x (naranja, abajo-izquierda)
    \filldraw[fill=axisOrange, draw=black!80, line width=0.50pt]
        (5.188, -1.301) -- (4.322, -1.801) -- (4.286, -1.739) -- (5.152, -1.239) -- cycle;
    \filldraw[fill=axisOrange, draw=black!80, line width=0.50pt]
        (4.027, -1.930) -- (4.366, -1.878)
        .. controls (4.361, -1.817) and (4.292, -1.698) .. (4.241, -1.662) -- cycle;
    \node[anchor=north, font=\itshape\large] at (4.16, -1.94) {$x$};

    % Eje y (salmon, abajo-derecha)
    \filldraw[fill=vecSalmon, draw=black!80, line width=0.50pt]
        (5.188, -1.239) -- (6.054, -1.739) -- (6.018, -1.801) -- (5.152, -1.301) -- cycle;
    \filldraw[fill=vecSalmon, draw=black!80, line width=0.50pt]
        (6.313, -1.930) -- (6.099, -1.662)
        .. controls (6.048, -1.698) and (5.979, -1.817) .. (5.974, -1.878) -- cycle;
    \node[anchor=north, font=\itshape\large] at (6.36, -1.94) {$y$};
\end{tikzpicture}
</script>

Figura 2: Vector de fuerzas $\Delta F_1$ y vector normal $n_1$ actuando sobre el elemento de área $\Delta A_1$ en el plano 1.

Esfuerzo en dirección 1:

$$ \sigma_1 = \lim_{\Delta A_1 \to 0}\frac{\Delta F_1}{\Delta A_1} $$

Componentes en direcciones principales:

$$ \begin{aligned}
\sigma_{11} &= \lim_{\Delta A_1 \to 0}\frac{\Delta F_1 \cdot n_1}{\Delta A_1} = \lim_{\Delta A_1 \to 0}\frac{\Delta F_1}{\Delta A_1}\cdot n_1 = \sigma_1 \cdot n_1 \\[10pt]
\sigma_{12} &= \lim_{\Delta A_1 \to 0}\frac{\Delta F_1 \cdot n_2}{\Delta A_1} = \lim_{\Delta A_1 \to 0}\frac{\Delta F_1}{\Delta A_1}\cdot n_2 = \sigma_1 \cdot n_2 \\[10pt]
\sigma_{13} &= \lim_{\Delta A_1 \to 0}\frac{\Delta F_1 \cdot n_3}{\Delta A_1} = \lim_{\Delta A_1 \to 0}\frac{\Delta F_1}{\Delta A_1}\cdot n_3 = \sigma_1 \cdot n_3
\end{aligned} $$

---

### 1.2. Vector de fuerzas en el plano 2

<script type="text/tikz">
\begin{tikzpicture}[scale=0.90, line cap=round, line join=round]
    \definecolor{cutBlue}{RGB}{212,227,241}
    \definecolor{holeShade}{RGB}{177,206,230}
    \definecolor{solidBlue}{RGB}{0,24,218}
    \definecolor{wireGray}{RGB}{196,196,196}
    \definecolor{diskGreen}{RGB}{32,164,74}
    \definecolor{vecGreen}{RGB}{28,118,52}
    \definecolor{vecRed}{RGB}{246,16,12}
    \definecolor{vecSalmon}{RGB}{246,134,132}
    \definecolor{axisOrange}{RGB}{244,164,46}

    % =========================================================
    % 1. PLANO DE CORTE 2 (SECCION LONGITUDINAL Y = 1.00)
    % =========================================================
    \fill[cutBlue]
        (0.000, -1.000) -- (0.000, 2.560) -- (4.417, 5.110)
        .. controls (4.905, 5.392) and (5.300, 5.163) .. (5.300, 4.600)
        .. controls (5.300, 4.037) and (4.905, 3.352) .. (4.417, 3.070)
        -- (4.417, 1.970)
        .. controls (4.417, 1.738) and (4.254, 1.456) .. (4.053, 1.340)
        -- cycle;

    % Sombreado interno del agujero superior posterior (recortado al plano 2)
    \begin{scope}
        \clip
            (0.000, -1.000) -- (0.000, 2.560) -- (4.417, 5.110)
            .. controls (4.905, 5.392) and (5.300, 5.163) .. (5.300, 4.600)
            .. controls (5.300, 4.037) and (4.905, 3.352) .. (4.417, 3.070)
            -- (4.417, 1.970)
            .. controls (4.417, 1.738) and (4.254, 1.456) .. (4.053, 1.340)
            -- cycle;
        \fill[holeShade]
            (4.036, 4.870)
            .. controls (4.036, 5.179) and (3.819, 5.305) .. (3.551, 5.150)
            .. controls (3.283, 4.995) and (3.066, 4.619) .. (3.066, 4.310)
            .. controls (3.066, 4.001) and (3.283, 3.875) .. (3.551, 4.030)
            .. controls (3.819, 4.185) and (4.036, 4.561) .. (4.036, 4.870) -- cycle;
    \end{scope}

    % =========================================================
    % 2. PROYECCIONES ISOMETRICAS, CAJA ENVOLVENTE Y ARISTAS OCULTAS
    % =========================================================
    \begin{scope}[color=wireGray, line width=0.52pt]
        % Caja envolvente frontal izquierda (nariz cilindrica) y borde inferior
        \draw (-0.87, 3.06) -- (-0.87, -0.5) -- (0.87, -1.5) -- (6.17, 1.56);
        \draw (-0.866, 3.060) -- (0.000, 3.560);
        \draw (-0.866, 3.060) -- (0.000, 2.560);

        % Marco de la seccion X = 0 (vertical por Q y proyeccion frontal removida)
        \draw (0.000, 3.560) -- (1.732, 2.560) -- (1.732, -1.000);
        \draw (0.866, 3.060) -- (0.866, -1.500);
        \draw (0.000, 0.000) -- (1.732, -1.000);
        \draw (0.000, 1.780) -- (0.866, 1.280);
        \draw (0.000, 0.780) -- (0.866, 1.280);
        \draw (0.000, 3.560) -- (0.000, 2.560);

        % Arcos auxiliares de la nariz cilindrica (media altura Z=H/2 y base Z=0)
        \draw (0.000, 1.780)
            .. controls (-0.230, 1.647) and (-0.359, 1.468) .. (-0.359, 1.280)
            .. controls (-0.359, 1.092) and (-0.230, 0.913) .. (0.000, 0.780)
            .. controls (0.230, 0.647) and (0.541, 0.573) .. (0.866, 0.573)
            .. controls (1.191, 0.573) and (1.502, 0.647) .. (1.732, 0.780);
        \draw (0.000, 0.000)
            .. controls (-0.230, -0.133) and (-0.359, -0.312) .. (-0.359, -0.500);
        \draw (0.000, -1.000)
            .. controls (0.230, -1.133) and (0.541, -1.207) .. (0.866, -1.207)
            .. controls (1.191, -1.207) and (1.502, -1.133) .. (1.732, -1.000);

        % Caja envolvente posterior completa (hasta Y = 2.00)
        \draw (3.551, 5.610) -- (4.434, 6.120) -- (6.166, 5.120) -- (6.166, 1.560);
        \draw (4.434, 6.120) -- (4.434, 2.560) -- (6.166, 1.560);
        \draw (1.732, 2.560) -- (6.166, 5.120);
        \draw (-0.87, -0.5) -- (4.434, 2.560);

        % Lineas de proyeccion de tangencias (Y=0 -> Y=1 -> Y=2)
        \draw (3.551, 3.570) -- (5.283, 2.570);
        \draw (3.187, 1.840) -- (4.919, 0.840);

        % Perfil oculto de la cara posterior izquierda (Y = 0)
        \draw (4.175, 5.672)
            .. controls (4.428, 5.526) and (4.504, 5.131) .. (4.367, 4.671)
            .. controls (4.230, 4.211) and (3.908, 3.776) .. (3.551, 3.570)
            -- (3.551, 2.470)
            .. controls (3.551, 2.238) and (3.388, 1.956) .. (3.187, 1.840);

        % Perfil removido de la cara frontal derecha (Y = 2.00, lobulo inferior)
        \draw (5.283, 2.570) -- (5.283, 1.470)
            .. controls (5.283, 1.238) and (5.120, 0.956) .. (4.919, 0.840);

        % Agujero superior posterior oculto (Y = 0)
        \draw (4.036, 4.870)
            .. controls (4.036, 5.179) and (3.819, 5.305) .. (3.551, 5.150)
            .. controls (3.283, 4.995) and (3.066, 4.619) .. (3.066, 4.310)
            .. controls (3.066, 4.001) and (3.283, 3.875) .. (3.551, 4.030)
            .. controls (3.819, 4.185) and (4.036, 4.561) .. (4.036, 4.870) -- cycle;

        % Agujero inferior posterior oculto (Y = 0)
        \draw (3.412, 2.310)
            .. controls (3.412, 2.420) and (3.335, 2.465) .. (3.239, 2.410)
            .. controls (3.143, 2.355) and (3.066, 2.220) .. (3.066, 2.110)
            .. controls (3.066, 2.000) and (3.143, 1.955) .. (3.239, 2.010)
            .. controls (3.335, 2.065) and (3.412, 2.200) .. (3.412, 2.310) -- cycle;
    \end{scope}

    % =========================================================
    % 3. AGUJEROS PASANTES EN EL PLANO DE CORTE (FONDO BLANCO)
    % =========================================================
    \fill[white]
        (4.902, 4.370)
        .. controls (4.902, 4.679) and (4.685, 4.805) .. (4.417, 4.650)
        .. controls (4.149, 4.495) and (3.932, 4.119) .. (3.932, 3.810)
        .. controls (3.932, 3.501) and (4.149, 3.375) .. (4.417, 3.530)
        .. controls (4.685, 3.685) and (4.902, 4.061) .. (4.902, 4.370) -- cycle;
    \fill[white]
        (4.28, 1.83)
        .. controls (4.28, 1.94) and (4.2, 1.98) .. (4.11, 1.93)
        .. controls (4.01, 1.87) and (3.93, 1.74) .. (3.93, 1.63)
        .. controls (3.93, 1.52) and (4.01, 1.47) .. (4.11, 1.53)
        .. controls (4.2, 1.58) and (4.28, 1.72) .. (4.28, 1.83) -- cycle;

    % =========================================================
    % 4. CONTORNO PRINCIPAL VISIBLE DEL SOLIDO (AZUL)
    % =========================================================
    \begin{scope}[color=solidBlue, line width=1.15pt]
        % Nariz cilindrica frontal (arco superior, generatriz izquierda y arco inferior)
        \draw (0.000, 3.560)
            .. controls (-0.230, 3.427) and (-0.359, 3.248) .. (-0.359, 3.060)
            .. controls (-0.359, 2.872) and (-0.230, 2.693) .. (0.000, 2.560);
        \draw (-0.359, 3.060) -- (-0.359, -0.500)
            .. controls (-0.359, -0.688) and (-0.230, -0.867) .. (0.000, -1.000);

        % Borde superior trasero y generatriz tangente del lobulo superior (alpha = 45 deg)
        \draw (0.000, 3.560) -- (3.551, 5.610)
            .. controls (3.785, 5.745) and (4.010, 5.768) .. (4.175, 5.672)
            -- (5.041, 5.172);

        % Contorno completo del plano de corte 2 (Y = 1.00)
        \draw (0.000, -1.000) -- (0.000, 2.560) -- (4.417, 5.110)
            .. controls (4.905, 5.392) and (5.300, 5.163) .. (5.300, 4.600)
            .. controls (5.300, 4.037) and (4.905, 3.352) .. (4.417, 3.070)
            -- (4.417, 1.970)
            .. controls (4.417, 1.738) and (4.254, 1.456) .. (4.053, 1.340)
            -- cycle;

        % Contorno de ambos agujeros en el plano de corte (Y = 1.00)
        \draw (4.902, 4.370)
            .. controls (4.902, 4.679) and (4.685, 4.805) .. (4.417, 4.650)
            .. controls (4.149, 4.495) and (3.932, 4.119) .. (3.932, 3.810)
            .. controls (3.932, 3.501) and (4.149, 3.375) .. (4.417, 3.530)
            .. controls (4.685, 3.685) and (4.902, 4.061) .. (4.902, 4.370) -- cycle;
        \draw (4.26, 1.83)
            .. controls (4.26, 1.94) and (4.18, 1.99) .. (4.08, 1.93)
            .. controls (3.99, 1.88) and (3.91, 1.74) .. (3.91, 1.63)
            .. controls (3.91, 1.52) and (3.99, 1.48) .. (4.08, 1.53)
            .. controls (4.18, 1.59) and (4.26, 1.72) .. (4.26, 1.83) -- cycle;
    \end{scope}

    % =========================================================
    % 5. AREA DIFERENCIAL DELTA A2, PUNTO Q Y VECTORES (n2, dF2)
    % =========================================================
    % Elipse isometrica verde Delta A2 sobre plano Y = 1.00, centrada en Q = (0.866, 1.280)
    \fill[diskGreen]
        (1.204, 1.475)
        .. controls (1.204, 1.690) and (1.053, 1.778) .. (0.866, 1.670)
        .. controls (0.679, 1.562) and (0.528, 1.300) .. (0.528, 1.085)
        .. controls (0.528, 0.870) and (0.679, 0.782) .. (0.866, 0.890)
        .. controls (1.053, 0.998) and (1.204, 1.260) .. (1.204, 1.475) -- cycle;
    \draw[solidBlue, line width=0.90pt]
        (1.204, 1.475)
        .. controls (1.204, 1.690) and (1.053, 1.778) .. (0.866, 1.670)
        .. controls (0.679, 1.562) and (0.528, 1.300) .. (0.528, 1.085)
        .. controls (0.528, 0.870) and (0.679, 0.782) .. (0.866, 0.890)
        .. controls (1.053, 0.998) and (1.204, 1.260) .. (1.204, 1.475) -- cycle;

    % Vector fuerza Delta F2 (verde oscuro, oblicuo arriba-derecha)
    \filldraw[fill=vecGreen, draw=black!80, line width=0.55pt]
        (0.843, 1.318) -- (1.855, 1.925) -- (1.900, 1.850) -- (0.889, 1.242) -- cycle;
    \filldraw[fill=vecGreen, draw=black!80, line width=0.55pt]
        (2.203, 2.083) -- (1.801, 2.015)
        .. controls (1.809, 1.942) and (1.893, 1.802) .. (1.954, 1.761) -- cycle;

    % Vector normal n2 (rojo, direccion +y)
    \filldraw[fill=vecRed, draw=vecRed!80!black, line width=0.55pt]
        (0.888, 1.318) -- (1.910, 0.728) -- (1.866, 0.652) -- (0.844, 1.242) -- cycle;
    \filldraw[fill=vecRed, draw=vecRed!80!black, line width=0.55pt]
        (2.217, 0.500) -- (1.962, 0.818)
        .. controls (1.902, 0.776) and (1.821, 0.635) .. (1.814, 0.562) -- cycle;

    % Punto Q (aro azul sobre el origen de ambos vectores)
    \fill[white] (0.866, 1.280) circle (0.055);
    \draw[solidBlue, line width=0.95pt] (0.866, 1.280) circle (0.055);

    % Etiquetas del plano de corte 2
    \node[anchor=south, font=\large] at (1.02, 1.78) {$\Delta A_2$};
    \node[anchor=west, font=\large] at (2.26, 2.04) {$\Delta F_2$};
    \node[anchor=north, font=\large] at (2.30, 0.42) {$n_2$};
    \node[anchor=center, font=\footnotesize] at (0.69, 1.09) {$Q$};

    % =========================================================
    % 6. TRIADA DE EJES COORDENADOS (x, y, z) INFERIOR DERECHA
    % =========================================================
    % Eje z (verde oscuro, vertical arriba)
    \filldraw[fill=vecGreen, draw=black!80, line width=0.50pt]
        (5.114, -1.070) -- (5.114, -0.090) -- (5.186, -0.090) -- (5.186, -1.070) -- cycle;
    \filldraw[fill=vecGreen, draw=black!80, line width=0.50pt]
        (5.150, 0.230) -- (5.025, -0.090)
        .. controls (5.081, -0.116) and (5.219, -0.116) .. (5.275, -0.090) -- cycle;
    \node[anchor=west, font=\itshape\large] at (5.30, 0.16) {$z$};

    % Eje x (naranja, abajo-izquierda)
    \filldraw[fill=axisOrange, draw=black!80, line width=0.50pt]
        (5.168, -1.081) -- (4.337, -1.561) -- (4.301, -1.499) -- (5.132, -1.019) -- cycle;
    \filldraw[fill=axisOrange, draw=black!80, line width=0.50pt]
        (4.041, -1.690) -- (4.381, -1.638)
        .. controls (4.375, -1.577) and (4.306, -1.458) .. (4.256, -1.422) -- cycle;
    \node[anchor=north, font=\itshape\large] at (4.18, -1.70) {$x$};

    % Eje y (salmon, abajo-derecha)
    \filldraw[fill=vecSalmon, draw=black!80, line width=0.50pt]
        (5.168, -1.019) -- (5.999, -1.499) -- (5.963, -1.561) -- (5.132, -1.081) -- cycle;
    \filldraw[fill=vecSalmon, draw=black!80, line width=0.50pt]
        (6.259, -1.690) -- (6.044, -1.422)
        .. controls (5.994, -1.458) and (5.925, -1.577) .. (5.919, -1.638) -- cycle;
    \node[anchor=north, font=\itshape\large] at (6.30, -1.70) {$y$};
\end{tikzpicture}
</script>

Figura 3: Vector de fuerzas $\Delta F_2$ y vector normal $n_2$ actuando sobre el elemento de área $\Delta A_2$ en el plano 2.

Esfuerzo en dirección 2:

$$ \sigma_2 = \lim_{\Delta A_2 \to 0}\frac{\Delta F_2}{\Delta A_2} $$

Componentes en direcciones principales:

$$ \begin{aligned}
\sigma_{21} &= \lim_{\Delta A_2 \to 0}\frac{\Delta F_2 \cdot n_1}{\Delta A_2} = \lim_{\Delta A_2 \to 0}\frac{\Delta F_2}{\Delta A_2}\cdot n_1 = \sigma_2 \cdot n_1 \\[10pt]
\sigma_{22} &= \lim_{\Delta A_2 \to 0}\frac{\Delta F_2 \cdot n_2}{\Delta A_2} = \lim_{\Delta A_2 \to 0}\frac{\Delta F_2}{\Delta A_2}\cdot n_2 = \sigma_2 \cdot n_2 \\[10pt]
\sigma_{23} &= \lim_{\Delta A_2 \to 0}\frac{\Delta F_2 \cdot n_3}{\Delta A_2} = \lim_{\Delta A_2 \to 0}\frac{\Delta F_2}{\Delta A_2}\cdot n_3 = \sigma_2 \cdot n_3
\end{aligned} $$

---

### 1.3. Vector de fuerzas en el plano 3

<script type="text/tikz">
\begin{tikzpicture}[scale=0.90, line cap=round, line join=round]
    \definecolor{cutMint}{RGB}{204,255,204}
    \definecolor{solidBlue}{RGB}{0,24,218}
    \definecolor{wireGray}{RGB}{196,196,196}
    \definecolor{diskOrange}{RGB}{242,162,42}
    \definecolor{vecRed}{RGB}{246,16,12}
    \definecolor{vecCyan}{RGB}{0,242,248}
    \definecolor{vecGreen}{RGB}{28,118,52}
    \definecolor{vecSalmon}{RGB}{246,134,132}
    \definecolor{axisOrange}{RGB}{244,164,46}

    % =========================================================
    % 1. PLANO DE CORTE 3 (SECCION HORIZONTAL Z = H/2 = 1.78)
    % =========================================================
    \fill[cutMint]
        (0.000, 1.780)
        .. controls (-0.230, 1.647) and (-0.359, 1.468) .. (-0.359, 1.280)
        .. controls (-0.359, 1.092) and (-0.230, 0.913) .. (0.000, 0.780)
        .. controls (0.230, 0.647) and (0.541, 0.573) .. (0.866, 0.573)
        .. controls (1.191, 0.573) and (1.502, 0.647) .. (1.732, 0.780)
        -- (5.872, 3.170) -- (4.140, 4.170) -- cycle;

    % =========================================================
    % 2. PROYECCIONES ISOMETRICAS, CAJA ENVOLVENTE Y ARISTAS OCULTAS
    % =========================================================
    \begin{scope}[color=wireGray, line width=0.52pt]
        % Caja envolvente frontal izquierda (nariz cilindrica)
        \draw (-0.866, 1.280) -- (-0.866, -0.500) -- (0.866, -1.500) -- (1.732, -1.000);
        \draw (-0.866, 1.280) -- (0.000, 1.780);
        \draw (-0.866, 1.280) -- (0.866, 0.280) -- (0.866, -1.500);
        \draw (0.866, 0.280) -- (1.732, 0.780);

        % Lineas auxiliares internas de la nariz (vertical frontal hasta la base y cruce en X=0)
        \draw (0.000, 0.780) -- (0.000, -1.000);
        \draw (0.000, 0.000) -- (1.732, -1.000);
        \draw (-0.866, -0.500) -- (4.434, 2.560);
        \draw (0, -1) -- (0.87, -0.5);
        \draw (0.000, 0.000)
            .. controls (-0.230, -0.133) and (-0.359, -0.312) .. (-0.359, -0.500);

        % Caja envolvente posterior (extremo X = L = 5.12)
        \draw (4.140, 4.170) -- (4.434, 4.340) -- (6.166, 3.340) -- (5.872, 3.170);
        \draw (4.434, 4.340) -- (4.434, 2.560) -- (6.166, 1.560) -- (6.166, 3.340);
        \draw (4.919, 0.840) -- (6.166, 1.560);

        % Tres puentes paralelos de proyeccion de tangencias (Y = 0 -> Y = 2)
        \draw (3.551, 3.570) -- (5.283, 2.570);
        \draw (3.551, 2.470) -- (5.283, 1.470);
        \draw (3.187, 1.840) -- (4.919, 0.840);

        % Perfil oculto posterior izquierdo (Y = 0)
        \draw (4.140, 4.170)
            .. controls (3.978, 3.909) and (3.768, 3.696) .. (3.551, 3.570)
            -- (3.551, 2.470)
            .. controls (3.551, 2.238) and (3.388, 1.956) .. (3.187, 1.840);

        % Agujero inferior posterior oculto (Y = 0)
        \draw (3.412, 2.310)
            .. controls (3.412, 2.420) and (3.335, 2.465) .. (3.239, 2.410)
            .. controls (3.143, 2.355) and (3.066, 2.220) .. (3.066, 2.110)
            .. controls (3.066, 2.000) and (3.143, 1.955) .. (3.239, 2.010)
            .. controls (3.335, 2.065) and (3.412, 2.200) .. (3.412, 2.310) -- cycle;
    \end{scope}

    % =========================================================
    % 3. CONTORNO PRINCIPAL VISIBLE DEL SOLIDO (AZUL)
    % =========================================================
    \begin{scope}[color=solidBlue, line width=1.15pt]
        % Contorno completo del plano de corte horizontal (Z = 1.78)
        \draw (0.000, 1.780)
            .. controls (-0.230, 1.647) and (-0.359, 1.468) .. (-0.359, 1.280)
            .. controls (-0.359, 1.092) and (-0.230, 0.913) .. (0.000, 0.780)
            .. controls (0.230, 0.647) and (0.541, 0.573) .. (0.866, 0.573)
            .. controls (1.191, 0.573) and (1.502, 0.647) .. (1.732, 0.780)
            -- (5.872, 3.170) -- (4.140, 4.170) -- cycle;

        % Generatriz izquierda de la nariz y contorno inferior visible hasta el lobulo
        \draw (-0.359, 1.280) -- (-0.359, -0.500)
            .. controls (-0.359, -0.688) and (-0.230, -0.867) .. (0.000, -1.000)
            .. controls (0.230, -1.133) and (0.541, -1.207) .. (0.866, -1.207)
            .. controls (1.191, -1.207) and (1.502, -1.133) .. (1.732, -1.000)
            -- (4.919, 0.840)
            .. controls (5.120, 0.956) and (5.283, 1.238) .. (5.283, 1.470)
            -- (5.283, 2.570)
            .. controls (5.500, 2.696) and (5.710, 2.909) .. (5.872, 3.170);

        % Agujero inferior frontal (Y = 2.00)
        \draw (5.144, 1.310)
            .. controls (5.144, 1.420) and (5.067, 1.465) .. (4.971, 1.410)
            .. controls (4.875, 1.355) and (4.798, 1.220) .. (4.798, 1.110)
            .. controls (4.798, 1.000) and (4.875, 0.955) .. (4.971, 1.010)
            .. controls (5.067, 1.065) and (5.144, 1.200) .. (5.144, 1.310) -- cycle;
    \end{scope}

    % =========================================================
    % 4. AREA DIFERENCIAL DELTA A3, PUNTO Q Y VECTORES (n3, dF3)
    % =========================================================
    % Elipse isometrica naranja Delta A3 sobre plano Z = 1.78, centrada en Q = (0.866, 1.280)
    \fill[diskOrange]
        (1.212, 1.480)
        .. controls (1.404, 1.370) and (1.404, 1.190) .. (1.212, 1.080)
        .. controls (1.021, 0.970) and (0.711, 0.970) .. (0.520, 1.080)
        .. controls (0.328, 1.190) and (0.328, 1.370) .. (0.520, 1.480)
        .. controls (0.711, 1.590) and (1.021, 1.590) .. (1.212, 1.480) -- cycle;
    \draw[line width=0.55pt, black!80]
        (1.212, 1.480)
        .. controls (1.404, 1.370) and (1.404, 1.190) .. (1.212, 1.080)
        .. controls (1.021, 0.970) and (0.711, 0.970) .. (0.520, 1.080)
        .. controls (0.328, 1.190) and (0.328, 1.370) .. (0.520, 1.480)
        .. controls (0.711, 1.590) and (1.021, 1.590) .. (1.212, 1.480) -- cycle;

    % Vector normal n3 (rojo, direccion +z vertical arriba)
    \filldraw[fill=vecRed, draw=black!80, line width=0.55pt]
        (0.822, 1.280) -- (0.822, 2.460) -- (0.910, 2.460) -- (0.910, 1.280) -- cycle;
    \filldraw[fill=vecRed, draw=black!80, line width=0.55pt]
        (0.866, 2.840) -- (0.718, 2.460)
        .. controls (0.785, 2.430) and (0.947, 2.430) .. (1.014, 2.460) -- cycle;

    % Vector fuerza Delta F3 (cian, direccion oblicua superior izquierda)
    \filldraw[fill=vecCyan, draw=vecCyan!70!black, line width=0.50pt]
        (0.832, 1.252) -- (0.074, 2.156) -- (0.141, 2.212) -- (0.900, 1.308) -- cycle;
    \filldraw[fill=vecCyan, draw=black!80, line width=0.55pt]
        (-0.137, 2.475) -- (-0.006, 2.089)
        .. controls (0.065, 2.108) and (0.189, 2.213) .. (0.221, 2.279) -- cycle;

    % Punto Q (aro azul sobre el origen de ambos vectores)
    \fill[white] (0.866, 1.280) circle (0.055);
    \draw[solidBlue, line width=0.95pt] (0.866, 1.280) circle (0.055);

    % Etiquetas del plano de corte 3
    \node[anchor=west, font=\large] at (0.94, 2.94) {$n_3$};
    \node[anchor=east, font=\large] at (-0.22, 2.38) {$\Delta F_3$};
    \node[anchor=west, font=\large] at (1.36, 1.50) {$\Delta A_3$};
    \node[anchor=center, font=\footnotesize] at (0.69, 1.15) {$Q$};

    % =========================================================
    % 5. TRIADA DE EJES COORDENADOS (x, y, z) INFERIOR DERECHA
    % =========================================================
    \filldraw[fill=vecGreen, draw=black!80, line width=0.50pt]
        (4.614, -1.640) -- (4.614, -0.660) -- (4.686, -0.660) -- (4.686, -1.640) -- cycle;
    \filldraw[fill=vecGreen, draw=black!80, line width=0.50pt]
        (4.650, -0.340) -- (4.525, -0.660)
        .. controls (4.581, -0.686) and (4.719, -0.686) .. (4.775, -0.660) -- cycle;
    \node[anchor=west, font=\itshape\large] at (4.80, -0.40) {$z$};

    \filldraw[fill=axisOrange, draw=black!80, line width=0.50pt]
        (4.668, -1.651) -- (3.837, -2.131) -- (3.801, -2.069) -- (4.632, -1.589) -- cycle;
    \filldraw[fill=axisOrange, draw=black!80, line width=0.50pt]
        (3.541, -2.260) -- (3.881, -2.208)
        .. controls (3.875, -2.147) and (3.806, -2.028) .. (3.756, -1.992) -- cycle;
    \node[anchor=north, font=\itshape\large] at (3.68, -2.27) {$x$};

    \filldraw[fill=vecSalmon, draw=black!80, line width=0.50pt]
        (4.668, -1.589) -- (5.499, -2.069) -- (5.463, -2.131) -- (4.632, -1.651) -- cycle;
    \filldraw[fill=vecSalmon, draw=black!80, line width=0.50pt]
        (5.759, -2.260) -- (5.544, -1.992)
        .. controls (5.494, -2.028) and (5.425, -2.147) .. (5.419, -2.208) -- cycle;
    \node[anchor=north, font=\itshape\large] at (5.80, -2.27) {$y$};
\end{tikzpicture}
</script>

Figura 4: Vector de fuerzas $\Delta F_3$ y vector normal $n_3$ actuando sobre el elemento de área $\Delta A_3$ en el plano 3.

Esfuerzo en dirección 3:

$$ \sigma_3 = \lim_{\Delta A_3 \to 0}\frac{\Delta F_3}{\Delta A_3} $$

Componentes en direcciones principales:

$$ \begin{aligned}
\sigma_{31} &= \lim_{\Delta A_3 \to 0}\frac{\Delta F_3 \cdot n_1}{\Delta A_3} = \lim_{\Delta A_3 \to 0}\frac{\Delta F_3}{\Delta A_3}\cdot n_1 = \sigma_3 \cdot n_1 \\[10pt]
\sigma_{32} &= \lim_{\Delta A_3 \to 0}\frac{\Delta F_3 \cdot n_2}{\Delta A_3} = \lim_{\Delta A_3 \to 0}\frac{\Delta F_3}{\Delta A_3}\cdot n_2 = \sigma_3 \cdot n_2 \\[10pt]
\sigma_{33} &= \lim_{\Delta A_3 \to 0}\frac{\Delta F_3 \cdot n_3}{\Delta A_3} = \lim_{\Delta A_3 \to 0}\frac{\Delta F_3}{\Delta A_3}\cdot n_3 = \sigma_3 \cdot n_3
\end{aligned} $$

---

## 2. Tensor de Esfuerzos y Simetría

Reuniendo las nueve componentes obtenidas sobre los tres planos ortogonales que pasan por el punto $Q$, se conforma el **tensor de esfuerzos**:

$$ \sigma = \begin{pmatrix} \sigma_{11} & \sigma_{12} & \sigma_{13} \\ \sigma_{21} & \sigma_{22} & \sigma_{23} \\ \sigma_{31} & \sigma_{32} & \sigma_{33} \end{pmatrix} $$

<script type="text/tikz">
\begin{tikzpicture}[scale=0.95, line cap=round, line join=round]
    \definecolor{normOrange}{RGB}{244,162,42}
    \definecolor{shearGreen}{RGB}{28,118,52}

    % =========================================================
    % 1. CUBO ISOMETRICO DIFERENCIAL (ARISTA a = 3.00)
    % =========================================================
    \draw[line width=0.75pt, black!80]
        (0.000, 6.000) -- (-2.598, 4.500) -- (-2.598, 1.500)
        -- (0.000, 0.000) -- (2.598, 1.500) -- (2.598, 4.500) -- cycle;
    \draw[line width=0.75pt, black!80] (-2.598, 4.500) -- (0.000, 3.000) -- (2.598, 4.500);
    \draw[line width=0.75pt, black!80] (0.000, 3.000) -- (0.000, 0.000);

    % =========================================================
    % 2. CARA SUPERIOR (NORMAL 3): sigma_33, sigma_31, sigma_32
    % =========================================================
    \begin{scope}[shift={(0.000, 4.500)}]
        % sigma_31 (cortante, verde, direccion 1 abajo-izquierda)
        \filldraw[fill=shearGreen, draw=black!85, line width=0.50pt]
            (0.016, -0.028) -- (-0.659, -0.418) -- (-0.691, -0.362) -- (-0.016, 0.028) -- cycle;
        \filldraw[fill=shearGreen, draw=black!85, line width=0.50pt]
            (-0.918, -0.530) -- (-0.619, -0.487)
            .. controls (-0.625, -0.432) and (-0.687, -0.325) .. (-0.731, -0.293) -- cycle;
        \node[anchor=south, font=\large] at (-0.74, -0.24) {$\sigma_{31}$};

        % sigma_32 (cortante, verde, direccion 2 abajo-derecha)
        \filldraw[fill=shearGreen, draw=black!85, line width=0.50pt]
            (0.016, 0.028) -- (0.691, -0.362) -- (0.659, -0.418) -- (-0.016, -0.028) -- cycle;
        \filldraw[fill=shearGreen, draw=black!85, line width=0.50pt]
            (0.918, -0.530) -- (0.731, -0.293)
            .. controls (0.687, -0.325) and (0.625, -0.432) .. (0.619, -0.487) -- cycle;
        \node[anchor=north, font=\large] at (0.66, -0.52) {$\sigma_{32}$};

        % sigma_33 (normal, naranja, direccion 3 vertical arriba)
        \filldraw[fill=normOrange, draw=normOrange!75!black, line width=0.50pt]
            (-0.032, -0.010) -- (-0.032, 0.780) -- (0.032, 0.780) -- (0.032, -0.010) -- cycle;
        \filldraw[fill=normOrange, draw=black!85, line width=0.50pt]
            (0.000, 1.060) -- (-0.112, 0.780)
            .. controls (-0.062, 0.758) and (0.062, 0.758) .. (0.112, 0.780) -- cycle;
        \node[anchor=west, font=\large] at (0.10, 1.02) {$\sigma_{33}$};
    \end{scope}

    % =========================================================
    % 3. CARA FRONTAL IZQUIERDA (NORMAL 1): sigma_11, sigma_12, sigma_13
    % =========================================================
    \begin{scope}[shift={(-1.299, 2.250)}]
        % sigma_13 (cortante, verde, direccion 3 vertical arriba)
        \filldraw[fill=shearGreen, draw=black!85, line width=0.50pt]
            (-0.032, -0.010) -- (-0.032, 0.780) -- (0.032, 0.780) -- (0.032, -0.010) -- cycle;
        \filldraw[fill=shearGreen, draw=black!85, line width=0.50pt]
            (0.000, 1.060) -- (-0.112, 0.780)
            .. controls (-0.062, 0.758) and (0.062, 0.758) .. (0.112, 0.780) -- cycle;
        \node[anchor=west, font=\large] at (0.10, 1.00) {$\sigma_{13}$};

        % sigma_12 (cortante, verde, direccion 2 abajo-derecha)
        \filldraw[fill=shearGreen, draw=black!85, line width=0.50pt]
            (0.016, 0.028) -- (0.691, -0.362) -- (0.659, -0.418) -- (-0.016, -0.028) -- cycle;
        \filldraw[fill=shearGreen, draw=black!85, line width=0.50pt]
            (0.918, -0.530) -- (0.731, -0.293)
            .. controls (0.687, -0.325) and (0.625, -0.432) .. (0.619, -0.487) -- cycle;
        \node[anchor=north, font=\large] at (0.74, -0.54) {$\sigma_{12}$};

        % sigma_11 (normal, naranja, direccion 1 abajo-izquierda)
        \filldraw[fill=normOrange, draw=black!85, line width=0.50pt]
            (0.016, -0.028) -- (-0.659, -0.418) -- (-0.691, -0.362) -- (-0.016, 0.028) -- cycle;
        \filldraw[fill=normOrange, draw=black!85, line width=0.50pt]
            (-0.918, -0.530) -- (-0.619, -0.487)
            .. controls (-0.625, -0.432) and (-0.687, -0.325) .. (-0.731, -0.293) -- cycle;
        \node[anchor=south, font=\large] at (-0.78, -0.24) {$\sigma_{11}$};
    \end{scope}

    % =========================================================
    % 4. CARA FRONTAL DERECHA (NORMAL 2): sigma_22, sigma_21, sigma_23
    % =========================================================
    \begin{scope}[shift={(1.299, 2.250)}]
        % sigma_23 (cortante, verde, direccion 3 vertical arriba)
        \filldraw[fill=shearGreen, draw=black!85, line width=0.50pt]
            (-0.032, -0.010) -- (-0.032, 0.780) -- (0.032, 0.780) -- (0.032, -0.010) -- cycle;
        \filldraw[fill=shearGreen, draw=black!85, line width=0.50pt]
            (0.000, 1.060) -- (-0.112, 0.780)
            .. controls (-0.062, 0.758) and (0.062, 0.758) .. (0.112, 0.780) -- cycle;
        \node[anchor=west, font=\large] at (0.10, 1.00) {$\sigma_{23}$};

        % sigma_21 (cortante, verde, direccion 1 abajo-izquierda)
        \filldraw[fill=shearGreen, draw=black!85, line width=0.50pt]
            (0.016, -0.028) -- (-0.659, -0.418) -- (-0.691, -0.362) -- (-0.016, 0.028) -- cycle;
        \filldraw[fill=shearGreen, draw=black!85, line width=0.50pt]
            (-0.918, -0.530) -- (-0.619, -0.487)
            .. controls (-0.625, -0.432) and (-0.687, -0.325) .. (-0.731, -0.293) -- cycle;
        \node[anchor=south, font=\large] at (-0.72, -0.24) {$\sigma_{21}$};

        % sigma_22 (normal, naranja, direccion 2 abajo-derecha)
        \filldraw[fill=normOrange, draw=black!85, line width=0.50pt]
            (0.016, 0.028) -- (0.691, -0.362) -- (0.659, -0.418) -- (-0.016, -0.028) -- cycle;
        \filldraw[fill=normOrange, draw=black!85, line width=0.50pt]
            (0.918, -0.530) -- (0.731, -0.293)
            .. controls (0.687, -0.325) and (0.625, -0.432) .. (0.619, -0.487) -- cycle;
        \node[anchor=north, font=\large] at (0.72, -0.54) {$\sigma_{22}$};
    \end{scope}
\end{tikzpicture}
</script>

Figura 5: Componentes normales y cortantes del tensor de esfuerzos en un elemento cúbico diferencial.

### 2.1. Simetría del tensor de esfuerzos

Realizando la sumatoria de momentos alrededor del eje 3:

$$ dz\,dx\,dy\,\sigma_{21} = dz\,dx\,dy\,\sigma_{12} $$

De esta ecuación se obtiene que:

$$ \sigma_{21} = \sigma_{12} $$

Análogamente:

$$ \sigma_{31} = \sigma_{13}, \qquad \sigma_{32} = \sigma_{23} $$

---

## 3. Componentes en Dirección Arbitraria

Las componentes del tensor de esfuerzos en las direcciones coordenadas $x$, $y$ y $z$ se obtienen multiplicando el tensor $\sigma$ por los vectores unitarios $e_1$, $e_2$ y $e_3$:

Componentes del tensor en $x$:

$$ \sigma \cdot e_1 = \begin{pmatrix} \sigma_{11} & \sigma_{12} & \sigma_{13} \\ \sigma_{21} & \sigma_{22} & \sigma_{23} \\ \sigma_{31} & \sigma_{32} & \sigma_{33} \end{pmatrix} \cdot \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix} = \begin{pmatrix} \sigma_{11} \\ \sigma_{21} \\ \sigma_{31} \end{pmatrix} $$

Componentes del tensor en $y$:

$$ \sigma \cdot e_2 = \begin{pmatrix} \sigma_{11} & \sigma_{12} & \sigma_{13} \\ \sigma_{21} & \sigma_{22} & \sigma_{23} \\ \sigma_{31} & \sigma_{32} & \sigma_{33} \end{pmatrix} \cdot \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix} = \begin{pmatrix} \sigma_{12} \\ \sigma_{22} \\ \sigma_{32} \end{pmatrix} $$

Componentes del tensor en $z$:

$$ \sigma \cdot e_3 = \begin{pmatrix} \sigma_{11} & \sigma_{12} & \sigma_{13} \\ \sigma_{21} & \sigma_{22} & \sigma_{23} \\ \sigma_{31} & \sigma_{32} & \sigma_{33} \end{pmatrix} \cdot \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix} = \begin{pmatrix} \sigma_{13} \\ \sigma_{23} \\ \sigma_{33} \end{pmatrix} $$

Para una dirección arbitraria en el espacio definida por el vector unitario $n = (\lambda_1, \lambda_2, \lambda_3)^T$, los esfuerzos actuantes sobre el plano inclinado de normal $n$ se analizan mediante el equilibrio del tetraedro de Cauchy:

<script type="text/tikz">
\begin{tikzpicture}[scale=1.05, line cap=round, line join=round]
    \definecolor{axisOrange}{RGB}{244,164,46}
    \definecolor{axisGreen}{RGB}{28,118,52}
    \definecolor{vecCrimson}{RGB}{164,28,32}
    \definecolor{projBlue}{RGB}{214,232,248}

    % --- 1. Triangulo vertical sombreado de proyeccion del vector n ---
    \fill[projBlue, fill opacity=0.78] (0.000, 0.000) -- (-0.554, -1.100) -- (-0.554, 0.700) -- cycle;

    % --- 2. Lineas discontinuas de proyeccion en el plano xy y vertical ---
    \draw[line width=0.55pt, black!70, densely dashed] (-1.230, -0.710) -- (-0.554, -1.100);
    \draw[line width=0.55pt, black!70, densely dashed] (0.675, -0.390) -- (-0.554, -1.100);
    \draw[line width=0.55pt, black!70, densely dashed] (0.000, 0.000) -- (-0.554, -1.100);
    \draw[line width=0.55pt, black!70, densely dashed] (-0.554, -1.100) -- (-0.554, 0.700);

    % --- 3. Eje z (verde oscuro, vertical arriba) ---
    \filldraw[fill=axisGreen, draw=black!80, line width=0.50pt]
        (-0.044, -0.020) -- (-0.044, 1.650) -- (0.044, 1.650) -- (0.044, -0.020) -- cycle;
    \filldraw[fill=axisGreen, draw=black!80, line width=0.50pt]
        (0.000, 2.050) -- (-0.155, 1.650)
        .. controls (-0.085, 1.618) and (0.085, 1.618) .. (0.155, 1.650) -- cycle;
    \node[anchor=west, font=\itshape\Large] at (0.24, 1.88) {$z$};

    % --- 4. Eje x (naranja, abajo-izquierda) ---
    \filldraw[fill=axisOrange, draw=black!80, line width=0.50pt]
        (0.022, -0.038) -- (-1.407, -0.863) -- (-1.451, -0.787) -- (-0.022, 0.038) -- cycle;
    \filldraw[fill=axisOrange, draw=black!80, line width=0.50pt]
        (-1.775, -1.025) -- (-1.351, -0.959)
        .. controls (-1.359, -0.883) and (-1.444, -0.735) .. (-1.506, -0.691) -- cycle;
    \node[anchor=north, font=\itshape\Large] at (-1.55, -1.12) {$x$};

    % --- 5. Eje y (blanco con contorno oscuro, abajo-derecha) ---
    \filldraw[fill=white, draw=black!75, line width=0.50pt]
        (0.022, 0.038) -- (1.451, -0.787) -- (1.407, -0.863) -- (-0.022, -0.038) -- cycle;
    \filldraw[fill=white, draw=black!75, line width=0.50pt]
        (1.775, -1.025) -- (1.506, -0.691)
        .. controls (1.444, -0.735) and (1.359, -0.883) .. (1.351, -0.959) -- cycle;
    \node[anchor=north, font=\itshape\Large] at (1.88, -1.12) {$y$};

    % --- 6. Vector director unitario n (rojo oscuro en el primer octante) ---
    \filldraw[fill=vecCrimson, draw=black!85, line width=0.50pt]
        (-0.035, -0.027) -- (-0.328, 0.343) -- (-0.259, 0.398) -- (0.035, 0.027) -- cycle;
    \filldraw[fill=vecCrimson, draw=black!85, line width=0.50pt]
        (-0.554, 0.700) -- (-0.423, 0.268)
        .. controls (-0.344, 0.288) and (-0.201, 0.401) .. (-0.164, 0.473) -- cycle;

    % --- 7. Expresion del vector columna n = (lambda_1, lambda_2, lambda_3)^T ---
    \begin{scope}[shift={(1.15, 0.85)}]
        \node[anchor=west, font=\large] at (0.00, 0.00) {$n =$};
        \draw[line width=0.80pt, black]
            (0.94, 0.72) .. controls (0.70, 0.36) and (0.70, -0.36) .. (0.94, -0.72);
        \node[font=\large] at (1.16, 0.46) {$\lambda_1$};
        \node[font=\large] at (1.16, 0.00) {$\lambda_2$};
        \node[font=\large] at (1.16, -0.46) {$\lambda_3$};
        \draw[line width=0.80pt, black]
            (1.38, 0.72) .. controls (1.62, 0.36) and (1.62, -0.36) .. (1.38, -0.72);
    \end{scope}
\end{tikzpicture}
</script>

Figura 6: Vector unitario director $n$ y sus cosenos directores $(\lambda_1, \lambda_2, \lambda_3)$ en el espacio.

<script type="text/tikz">
\begin{tikzpicture}[>=latex, scale=0.92, line cap=round, line join=round]

    % =========================================================
    % 1. TETRAEDRO DE CAUCHY OABC Y EJES COORDENADOS
    % =========================================================
    % Ejes ocultos internos OA, OB, OC (discontinuos)
    \draw[line width=0.75pt, black, dash pattern=on 6pt off 4pt] (0.00, 0.00) -- (-2.51, -2.51);
    \draw[line width=0.75pt, black, dash pattern=on 6pt off 4pt] (0.00, 0.00) -- (3.40, 0.00);
    \draw[line width=0.75pt, black, dash pattern=on 6pt off 4pt] (0.00, 0.00) -- (0.00, 3.40);

    % Prolongaciones visibles de los ejes mas alla de A, B y C
    \draw[line width=0.75pt, black] (-2.51, -2.51) -- (-2.93, -2.93);
    \draw[line width=0.75pt, black] (3.40, 0.00) -- (4.15, 0.00);
    \draw[line width=0.75pt, black] (0.00, 3.40) -- (0.00, 4.25);

    % Aristas visibles de la cara inclinada ABC
    \draw[line width=0.95pt, black] (-2.51, -2.51) -- (3.40, 0.00) -- (0.00, 3.40) -- cycle;

    % Etiquetas de vertices O, A, B, C
    \node[anchor=east, font=\itshape\small] at (-0.06, 0.04) {$O$};
    \node[anchor=north west, font=\itshape\small] at (-2.48, -2.54) {$A$};
    \node[anchor=north, font=\itshape\small] at (3.46, -0.08) {$B$};
    \node[anchor=south west, font=\itshape\small] at (0.04, 3.36) {$C$};

    % =========================================================
    % 2. ESFUERZOS EN LAS TRES CARAS POSTERIORES OCULTAS (DISCONTINUOS)
    % =========================================================
    % --- Cara OBC (x = 0, trasera derecha): tau_xx, tau_xy, tau_xz ---
    \draw[->, line width=0.80pt, black, dash pattern=on 5pt off 3pt] (1.62, 1.02) -- (2.43, 1.83);
    \node[anchor=west, font=\small] at (2.46, 1.82) {$\tau_{xx}$};

    % tau_xy con corte limpio al cruzar bajo tau_nn
    \draw[line width=0.80pt, black, dash pattern=on 5pt off 3pt] (1.62, 1.02) -- (1.28, 1.02);
    \draw[->, line width=0.80pt, black, dash pattern=on 5pt off 3pt] (1.06, 1.02) -- (0.36, 1.02);
    \node[anchor=south, font=\small] at (0.68, 1.08) {$\tau_{xy}$};

    \draw[->, line width=0.80pt, black, dash pattern=on 5pt off 3pt] (1.62, 1.02) -- (1.62, 0.04);
    \node[anchor=west, font=\small] at (1.66, 0.34) {$\tau_{xz}$};

    % --- Cara OAC (y = 0, trasera izquierda): tau_yy, tau_yx, tau_yz ---
    \draw[->, line width=0.80pt, black, dash pattern=on 5pt off 3pt] (-0.88, 0.35) -- (-1.93, 0.35);
    \node[anchor=north, font=\small] at (-1.80, 0.28) {$\tau_{yy}$};

    \draw[->, line width=0.80pt, black, dash pattern=on 5pt off 3pt] (-0.88, 0.35) -- (-0.16, 1.07);
    \node[anchor=east, font=\small] at (-0.64, 0.90) {$\tau_{yx}$};

    \draw[->, line width=0.80pt, black, dash pattern=on 5pt off 3pt] (-0.88, 0.35) -- (-0.88, -0.67);
    \node[anchor=east, font=\small] at (-0.94, -0.58) {$\tau_{yz}$};

    % --- Cara OAB (z = 0, base inferior): tau_zz, tau_zx, tau_zy ---
    \draw[->, line width=0.80pt, black, dash pattern=on 5pt off 3pt] (0.72, -0.78) -- (1.44, -0.06);
    \node[anchor=west, font=\small] at (1.42, -0.22) {$\tau_{zx}$};

    \draw[->, line width=0.80pt, black, dash pattern=on 5pt off 3pt] (0.72, -0.78) -- (-0.33, -0.78);
    \node[anchor=north, font=\small] at (-0.28, -0.84) {$\tau_{zy}$};

    \draw[->, line width=0.80pt, black, dash pattern=on 5pt off 3pt] (0.72, -0.78) -- (0.72, -1.80);
    \node[anchor=west, font=\small] at (0.78, -1.70) {$\tau_{zz}$};

    % =========================================================
    % 3. ESFUERZOS EN LA CARA INCLINADA ABC Y FUERZA DE CUERPO
    % =========================================================
    % Vector normal n y componente normal tau_nn (trazo grueso)
    \draw[->, line width=1.15pt, black] (0.72, 0.56) -- (2.74, 2.58);
    \draw[->, line width=1.15pt, black] (2.68, 2.52) -- (3.30, 3.14);
    \node[anchor=west, font=\small] at (2.82, 2.54) {$\tau_{nn}$};
    \node[anchor=west, font=\bfseries\itshape\small] at (3.32, 3.18) {n};

    % Componente cortante tau_ns sobre la cara inclinada
    \draw[->, line width=0.95pt, black] (0.72, 0.56) -- (-0.36, 1.64);
    \draw[->, line width=0.60pt, black] (-0.52, 2.18) .. controls (-0.26, 2.02) and (-0.22, 1.78) .. (-0.22, 1.54);
    \node[anchor=east, font=\small] at (-0.52, 2.24) {$\tau_{ns}$};

    % Fuerza de cuerpo (peso diferencial vertical hacia abajo)
    \draw[->, line width=0.85pt, black] (0.17, 1.11) -- (0.17, 0.13);
    \draw[->, line width=0.60pt, black] (-0.82, 1.38) .. controls (-0.30, 1.36) and (0.04, 1.18) .. (0.16, 0.88);
    \node[anchor=east, font=\small] at (-0.84, 1.34) {$\displaystyle \frac{\gamma\,dx\,dy\,dz}{2}$};

    % =========================================================
    % 4. LINEAS DE LLAMADA PARA DELTA x, DELTA y, DELTA z
    % =========================================================
    % Delta z
    \draw[->, line width=0.55pt, black] (0.64, 3.36) .. controls (0.36, 3.32) and (0.18, 3.14) .. (0.03, 2.94);
    \node[anchor=west, font=\small] at (0.64, 3.38) {$\Delta z$};

    % Delta y
    \draw[->, line width=0.55pt, black] (2.80, -0.78) .. controls (2.56, -0.58) and (2.52, -0.26) .. (2.56, -0.02);
    \node[anchor=west, font=\small] at (2.80, -0.82) {$\Delta y$};

    % Delta x
    \draw[->, line width=0.55pt, black] (-1.38, -2.52) .. controls (-1.62, -2.36) and (-1.80, -2.14) .. (-1.94, -1.96);
    \node[anchor=west, font=\small] at (-1.36, -2.56) {$\Delta x$};

    % =========================================================
    % 5. TRIADA AUXILIAR DE EJES (x, y, z) A LA DERECHA
    % =========================================================
    \begin{scope}[shift={(5.45, 0.25)}]
        \draw[line width=0.75pt, black] (0.00, 0.00) -- (0.00, 2.30);
        \draw[line width=0.75pt, black] (0.00, 0.00) -- (2.40, 0.00);
        \draw[line width=0.75pt, black] (0.00, 0.00) -- (-1.60, -1.60);
        \node[anchor=west, font=\itshape\small] at (0.06, 2.24) {$z$};
        \node[anchor=north, font=\itshape\small] at (2.28, -0.06) {$y$};
        \node[anchor=north west, font=\itshape\small] at (-1.58, -1.58) {$x$};
    \end{scope}

\end{tikzpicture}
</script>

Figura 7: Tetraedro de Cauchy sometido a esfuerzos en sus caras coordenadas y componentes normal $\tau_{nn}$ y cortante $\tau_{ns}$ sobre el plano oblicuo de normal $n$.

---

## 4. Formulario Resumen

| Concepto / Magnitud | Expresión |
| :--- | :--- |
| Tensor de esfuerzos simétrico | $\sigma_{21} = \sigma_{12}, \quad \sigma_{31} = \sigma_{13}, \quad \sigma_{32} = \sigma_{23}$ |
