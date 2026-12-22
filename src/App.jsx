import React, { useState, useEffect, useRef } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import {
  Camera, Trophy, Shield, LogOut, Lock, Phone, Mail, User as UserIcon,
  ArrowRight, AlertCircle, Check, X, Loader2, Calendar,
  Trash2, ArrowLeft, ClipboardList, Hash, Users, Target, ChevronRight, ChevronLeft,
  Settings, ListChecks, Clock, Save, Crown, TrendingUp,
  Unlock, Database, MessageCircle, Copy, ExternalLink, Eye, EyeOff, Download,
} from "lucide-react";
// Armazenamento externo (Firebase Firestore) — substitui o antigo window.storage do Claude.
// Ver src/firebase.js para a configuração e as funções storageGet/storageSet.
import { storageGet as _storageGet, storageSet as _storageSet } from "./firebase";
// ===== MODO VISITANTE: dados 100% fictícios, só leitura =====
const VISITANTE_DADOS = {"palpitao_participantes": "[{\"id\": \"p1\", \"nome\": \"Administrador (exemplo)\", \"celular\": \"(00) 00000-0000\", \"email\": \"\", \"senha_hash\": \"a1b2c3d4e5f60718:417e41bcaeea95de21c78932c6e390b530dc13fb5e99d1ceee28eac2e024f817\", \"foto_url\": \"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'120'%20height%3D'120'%3E%3Crect%20width%3D'120'%20height%3D'120'%20fill%3D'%23C0252B'%2F%3E%3Ctext%20x%3D'60'%20y%3D'78'%20font-size%3D'52'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3EMA%3C%2Ftext%3E%3C%2Fsvg%3E\", \"is_admin\": true, \"aprovado\": true, \"criado_em\": \"2026-09-01T23:41:30.214Z\"}, {\"id\": \"p2\", \"nome\": \"Comissão (exemplo)\", \"celular\": \"(00) 00000-0000\", \"email\": \"\", \"senha_hash\": \"a1b2c3d4e5f60718:417e41bcaeea95de21c78932c6e390b530dc13fb5e99d1ceee28eac2e024f817\", \"foto_url\": \"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'120'%20height%3D'120'%3E%3Crect%20width%3D'120'%20height%3D'120'%20fill%3D'%232B6CB0'%2F%3E%3Ctext%20x%3D'60'%20y%3D'78'%20font-size%3D'52'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3EAP%3C%2Ftext%3E%3C%2Fsvg%3E\", \"is_admin\": true, \"aprovado\": true, \"criado_em\": \"2026-09-02T23:41:30.214Z\"}, {\"id\": \"p3\", \"nome\": \"João Pedro\", \"celular\": \"(00) 00000-0000\", \"email\": \"\", \"senha_hash\": \"a1b2c3d4e5f60718:417e41bcaeea95de21c78932c6e390b530dc13fb5e99d1ceee28eac2e024f817\", \"foto_url\": \"\", \"is_admin\": false, \"aprovado\": true, \"criado_em\": \"2026-09-03T23:41:30.214Z\"}, {\"id\": \"p4\", \"nome\": \"Maria Clara\", \"celular\": \"(00) 00000-0000\", \"email\": \"\", \"senha_hash\": \"a1b2c3d4e5f60718:417e41bcaeea95de21c78932c6e390b530dc13fb5e99d1ceee28eac2e024f817\", \"foto_url\": \"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'120'%20height%3D'120'%3E%3Crect%20width%3D'120'%20height%3D'120'%20fill%3D'%23B7791F'%2F%3E%3Ctext%20x%3D'60'%20y%3D'78'%20font-size%3D'52'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3EMC%3C%2Ftext%3E%3C%2Fsvg%3E\", \"is_admin\": false, \"aprovado\": true, \"criado_em\": \"2026-09-04T23:41:30.214Z\"}, {\"id\": \"p5\", \"nome\": \"Carlos Eduardo\", \"celular\": \"(00) 00000-0000\", \"email\": \"\", \"senha_hash\": \"a1b2c3d4e5f60718:417e41bcaeea95de21c78932c6e390b530dc13fb5e99d1ceee28eac2e024f817\", \"foto_url\": \"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'120'%20height%3D'120'%3E%3Crect%20width%3D'120'%20height%3D'120'%20fill%3D'%236B46C1'%2F%3E%3Ctext%20x%3D'60'%20y%3D'78'%20font-size%3D'52'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3ECE%3C%2Ftext%3E%3C%2Fsvg%3E\", \"is_admin\": false, \"aprovado\": true, \"criado_em\": \"2026-09-05T23:41:30.214Z\"}, {\"id\": \"p6\", \"nome\": \"Dona Lourdes\", \"celular\": \"(00) 00000-0000\", \"email\": \"\", \"senha_hash\": \"a1b2c3d4e5f60718:417e41bcaeea95de21c78932c6e390b530dc13fb5e99d1ceee28eac2e024f817\", \"foto_url\": \"\", \"is_admin\": false, \"aprovado\": true, \"criado_em\": \"2026-09-06T23:41:30.214Z\"}, {\"id\": \"p7\", \"nome\": \"Seu Antônio\", \"celular\": \"(00) 00000-0000\", \"email\": \"\", \"senha_hash\": \"a1b2c3d4e5f60718:417e41bcaeea95de21c78932c6e390b530dc13fb5e99d1ceee28eac2e024f817\", \"foto_url\": \"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'120'%20height%3D'120'%3E%3Crect%20width%3D'120'%20height%3D'120'%20fill%3D'%232C7A7B'%2F%3E%3Ctext%20x%3D'60'%20y%3D'78'%20font-size%3D'52'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3ESA%3C%2Ftext%3E%3C%2Fsvg%3E\", \"is_admin\": false, \"aprovado\": true, \"criado_em\": \"2026-09-07T23:41:30.214Z\"}, {\"id\": \"p8\", \"nome\": \"Beatriz Lima\", \"celular\": \"(00) 00000-0000\", \"email\": \"\", \"senha_hash\": \"a1b2c3d4e5f60718:417e41bcaeea95de21c78932c6e390b530dc13fb5e99d1ceee28eac2e024f817\", \"foto_url\": \"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'120'%20height%3D'120'%3E%3Crect%20width%3D'120'%20height%3D'120'%20fill%3D'%23B83280'%2F%3E%3Ctext%20x%3D'60'%20y%3D'78'%20font-size%3D'52'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3EBL%3C%2Ftext%3E%3C%2Fsvg%3E\", \"is_admin\": false, \"aprovado\": true, \"criado_em\": \"2026-09-08T23:41:30.214Z\"}, {\"id\": \"p9\", \"nome\": \"Lucas Gabriel\", \"celular\": \"(00) 00000-0000\", \"email\": \"\", \"senha_hash\": \"a1b2c3d4e5f60718:417e41bcaeea95de21c78932c6e390b530dc13fb5e99d1ceee28eac2e024f817\", \"foto_url\": \"\", \"is_admin\": false, \"aprovado\": true, \"criado_em\": \"2026-09-09T23:41:30.214Z\"}, {\"id\": \"p10\", \"nome\": \"Fernanda Souza\", \"celular\": \"(00) 00000-0000\", \"email\": \"\", \"senha_hash\": \"a1b2c3d4e5f60718:417e41bcaeea95de21c78932c6e390b530dc13fb5e99d1ceee28eac2e024f817\", \"foto_url\": \"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'120'%20height%3D'120'%3E%3Crect%20width%3D'120'%20height%3D'120'%20fill%3D'%23D69E2E'%2F%3E%3Ctext%20x%3D'60'%20y%3D'78'%20font-size%3D'52'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3EFS%3C%2Ftext%3E%3C%2Fsvg%3E\", \"is_admin\": false, \"aprovado\": true, \"criado_em\": \"2026-09-10T23:41:30.214Z\"}, {\"id\": \"p11\", \"nome\": \"Rafael Costa\", \"celular\": \"(00) 00000-0000\", \"email\": \"\", \"senha_hash\": \"a1b2c3d4e5f60718:417e41bcaeea95de21c78932c6e390b530dc13fb5e99d1ceee28eac2e024f817\", \"foto_url\": \"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'120'%20height%3D'120'%3E%3Crect%20width%3D'120'%20height%3D'120'%20fill%3D'%233182CE'%2F%3E%3Ctext%20x%3D'60'%20y%3D'78'%20font-size%3D'52'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3ERC%3C%2Ftext%3E%3C%2Fsvg%3E\", \"is_admin\": false, \"aprovado\": true, \"criado_em\": \"2026-09-11T23:41:30.214Z\"}, {\"id\": \"p12\", \"nome\": \"Vovó Dirce\", \"celular\": \"(00) 00000-0000\", \"email\": \"\", \"senha_hash\": \"a1b2c3d4e5f60718:417e41bcaeea95de21c78932c6e390b530dc13fb5e99d1ceee28eac2e024f817\", \"foto_url\": \"\", \"is_admin\": false, \"aprovado\": true, \"criado_em\": \"2026-09-12T23:41:30.214Z\"}, {\"id\": \"p13\", \"nome\": \"Pedro Henrique (10 anos)\", \"celular\": \"(00) 00000-0000\", \"email\": \"\", \"senha_hash\": \"a1b2c3d4e5f60718:417e41bcaeea95de21c78932c6e390b530dc13fb5e99d1ceee28eac2e024f817\", \"foto_url\": \"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'120'%20height%3D'120'%3E%3Crect%20width%3D'120'%20height%3D'120'%20fill%3D'%23DD6B20'%2F%3E%3Ctext%20x%3D'60'%20y%3D'78'%20font-size%3D'52'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3EPH%3C%2Ftext%3E%3C%2Fsvg%3E\", \"is_admin\": false, \"aprovado\": true, \"criado_em\": \"2026-09-13T23:41:30.214Z\"}, {\"id\": \"p14\", \"nome\": \"Juliana Alves\", \"celular\": \"(00) 00000-0000\", \"email\": \"\", \"senha_hash\": \"a1b2c3d4e5f60718:417e41bcaeea95de21c78932c6e390b530dc13fb5e99d1ceee28eac2e024f817\", \"foto_url\": \"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'120'%20height%3D'120'%3E%3Crect%20width%3D'120'%20height%3D'120'%20fill%3D'%23805AD5'%2F%3E%3Ctext%20x%3D'60'%20y%3D'78'%20font-size%3D'52'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3EJA%3C%2Ftext%3E%3C%2Fsvg%3E\", \"is_admin\": false, \"aprovado\": true, \"criado_em\": \"2026-09-14T23:41:30.214Z\"}, {\"id\": \"visitante\", \"nome\": \"Visitante\", \"celular\": \"(00) 00000-0000\", \"email\": \"\", \"senha_hash\": \"\", \"foto_url\": \"\", \"is_admin\": false, \"aprovado\": true, \"criado_em\": \"2026-01-01T00:00:00.000Z\"}]", "palpitao_competicoes": "[{\"id\": \"serie-b-2026\", \"nome\": \"SERIE B 2026 (EXEMPLO)\", \"criado_em\": \"2026-09-01T23:41:30.214Z\", \"membros\": {\"p1\": \"aprovado\", \"p2\": \"aprovado\", \"p3\": \"aprovado\", \"p4\": \"aprovado\", \"p5\": \"aprovado\", \"p6\": \"aprovado\", \"p7\": \"aprovado\", \"p8\": \"aprovado\", \"p9\": \"aprovado\", \"p10\": \"aprovado\", \"p11\": \"aprovado\", \"p12\": \"aprovado\", \"p13\": \"aprovado\", \"p14\": \"aprovado\", \"visitante\": \"aprovado\"}}, {\"id\": \"goianao-2027\", \"nome\": \"GOIANÃO 2027 (EXEMPLO)\", \"criado_em\": \"2026-11-25T23:41:30.214Z\", \"membros\": {\"p1\": \"aprovado\", \"p2\": \"aprovado\", \"p3\": \"aprovado\", \"p4\": \"aprovado\", \"p5\": \"aprovado\", \"p6\": \"pendente\", \"p7\": \"pendente\", \"visitante\": \"aprovado\"}}, {\"id\": \"copa-verde-2026\", \"nome\": \"COPA VERDE 2026 (EXEMPLO)\", \"criado_em\": \"2026-09-21T23:41:30.214Z\", \"finalizada\": true, \"finalizada_em\": \"2026-10-21T23:41:30.214Z\", \"finalizada_por\": {\"id\": \"p1\", \"nome\": \"Marco Aurélio\"}, \"membros\": {\"p1\": \"aprovado\", \"p2\": \"aprovado\", \"p3\": \"aprovado\", \"p4\": \"aprovado\", \"p5\": \"aprovado\", \"p6\": \"aprovado\", \"p7\": \"aprovado\", \"p8\": \"aprovado\", \"p9\": \"aprovado\", \"p10\": \"aprovado\", \"visitante\": \"aprovado\"}}]", "palpitao_jogos": "[{\"id\":\"sj1\",\"rodada\":1,\"nomeRodada\":\"1º Turno\",\"fase\":\"\",\"mandante\":\"Atlético-GO\",\"visitante\":\"Vila Nova\",\"mandanteClubeId\":\"c1\",\"visitanteClubeId\":\"c2\",\"data\":\"2026-10-19\",\"hora\":\"19:00\",\"liberado\":false,\"resultadoMandante\":2,\"resultadoVisitante\":1,\"criado_em\":\"2026-09-21T23:41:30.214Z\"},{\"id\":\"sj2\",\"rodada\":2,\"nomeRodada\":\"\",\"fase\":\"\",\"mandante\":\"Novorizontino\",\"visitante\":\"Atlético-GO\",\"mandanteClubeId\":\"c3\",\"visitanteClubeId\":\"c1\",\"data\":\"2026-10-26\",\"hora\":\"19:00\",\"liberado\":false,\"resultadoMandante\":1,\"resultadoVisitante\":1,\"criado_em\":\"2026-09-21T23:41:30.214Z\"},{\"id\":\"sj3\",\"rodada\":3,\"nomeRodada\":\"\",\"fase\":\"\",\"mandante\":\"Atlético-GO\",\"visitante\":\"Coritiba\",\"mandanteClubeId\":\"c1\",\"visitanteClubeId\":\"c4\",\"data\":\"2026-11-02\",\"hora\":\"19:00\",\"liberado\":false,\"resultadoMandante\":3,\"resultadoVisitante\":0,\"criado_em\":\"2026-09-21T23:41:30.214Z\"},{\"id\":\"sj4\",\"rodada\":4,\"nomeRodada\":\"\",\"fase\":\"\",\"mandante\":\"Criciúma\",\"visitante\":\"Atlético-GO\",\"mandanteClubeId\":\"c5\",\"visitanteClubeId\":\"c1\",\"data\":\"2026-11-09\",\"hora\":\"19:00\",\"liberado\":false,\"resultadoMandante\":0,\"resultadoVisitante\":2,\"criado_em\":\"2026-09-21T23:41:30.214Z\"},{\"id\":\"sj5\",\"rodada\":5,\"nomeRodada\":\"\",\"fase\":\"\",\"mandante\":\"Atlético-GO\",\"visitante\":\"Avaí\",\"mandanteClubeId\":\"c1\",\"visitanteClubeId\":\"c6\",\"data\":\"2026-11-16\",\"hora\":\"19:00\",\"liberado\":false,\"resultadoMandante\":1,\"resultadoVisitante\":0,\"criado_em\":\"2026-09-21T23:41:30.214Z\"},{\"id\":\"sj6\",\"rodada\":6,\"nomeRodada\":\"\",\"fase\":\"\",\"mandante\":\"Operário-PR\",\"visitante\":\"Atlético-GO\",\"mandanteClubeId\":\"c7\",\"visitanteClubeId\":\"c1\",\"data\":\"2026-11-23\",\"hora\":\"19:00\",\"liberado\":false,\"resultadoMandante\":2,\"resultadoVisitante\":2,\"criado_em\":\"2026-09-21T23:41:30.214Z\"},{\"id\":\"sj7\",\"rodada\":7,\"nomeRodada\":\"\",\"fase\":\"\",\"mandante\":\"Atlético-GO\",\"visitante\":\"Ceará\",\"mandanteClubeId\":\"c1\",\"visitanteClubeId\":\"c8\",\"data\":\"2026-12-05\",\"hora\":\"20:30\",\"liberado\":true,\"resultadoMandante\":null,\"resultadoVisitante\":null,\"criado_em\":\"2026-09-21T23:41:30.214Z\"},{\"id\":\"sj8\",\"rodada\":8,\"nomeRodada\":\"\",\"fase\":\"\",\"mandante\":\"Vila Nova\",\"visitante\":\"Atlético-GO\",\"mandanteClubeId\":\"c2\",\"visitanteClubeId\":\"c1\",\"data\":\"2026-12-12\",\"hora\":\"19:00\",\"liberado\":false,\"resultadoMandante\":null,\"resultadoVisitante\":null,\"criado_em\":\"2026-09-21T23:41:30.214Z\"}]", "palpitao_clubes": "[{\"id\":\"c1\",\"nome\":\"Atlético-GO\",\"escudo_url\":\"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'100'%20height%3D'100'%3E%3Cpath%20d%3D'M10%208h80v46q0%2028-40%2040Q10%2082%2010%2054z'%20fill%3D'%23C0252B'%20stroke%3D'white'%20stroke-width%3D'4'%2F%3E%3Ctext%20x%3D'50'%20y%3D'58'%20font-size%3D'28'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3EACG%3C%2Ftext%3E%3C%2Fsvg%3E\",\"criado_em\":\"2026-09-11T23:41:30.214Z\"},{\"id\":\"c2\",\"nome\":\"Vila Nova\",\"escudo_url\":\"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'100'%20height%3D'100'%3E%3Cpath%20d%3D'M10%208h80v46q0%2028-40%2040Q10%2082%2010%2054z'%20fill%3D'%23B7000F'%20stroke%3D'white'%20stroke-width%3D'4'%2F%3E%3Ctext%20x%3D'50'%20y%3D'58'%20font-size%3D'28'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3EVIL%3C%2Ftext%3E%3C%2Fsvg%3E\",\"criado_em\":\"2026-09-11T23:41:30.214Z\"},{\"id\":\"c3\",\"nome\":\"Novorizontino\",\"escudo_url\":\"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'100'%20height%3D'100'%3E%3Cpath%20d%3D'M10%208h80v46q0%2028-40%2040Q10%2082%2010%2054z'%20fill%3D'%23D69E2E'%20stroke%3D'white'%20stroke-width%3D'4'%2F%3E%3Ctext%20x%3D'50'%20y%3D'58'%20font-size%3D'28'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3ENOV%3C%2Ftext%3E%3C%2Fsvg%3E\",\"criado_em\":\"2026-09-11T23:41:30.214Z\"},{\"id\":\"c4\",\"nome\":\"Coritiba\",\"escudo_url\":\"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'100'%20height%3D'100'%3E%3Cpath%20d%3D'M10%208h80v46q0%2028-40%2040Q10%2082%2010%2054z'%20fill%3D'%232F855A'%20stroke%3D'white'%20stroke-width%3D'4'%2F%3E%3Ctext%20x%3D'50'%20y%3D'58'%20font-size%3D'28'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3ECOR%3C%2Ftext%3E%3C%2Fsvg%3E\",\"criado_em\":\"2026-09-11T23:41:30.214Z\"},{\"id\":\"c5\",\"nome\":\"Criciúma\",\"escudo_url\":\"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'100'%20height%3D'100'%3E%3Cpath%20d%3D'M10%208h80v46q0%2028-40%2040Q10%2082%2010%2054z'%20fill%3D'%23B7791F'%20stroke%3D'white'%20stroke-width%3D'4'%2F%3E%3Ctext%20x%3D'50'%20y%3D'58'%20font-size%3D'28'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3ECRI%3C%2Ftext%3E%3C%2Fsvg%3E\",\"criado_em\":\"2026-09-11T23:41:30.214Z\"},{\"id\":\"c6\",\"nome\":\"Avaí\",\"escudo_url\":\"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'100'%20height%3D'100'%3E%3Cpath%20d%3D'M10%208h80v46q0%2028-40%2040Q10%2082%2010%2054z'%20fill%3D'%232B6CB0'%20stroke%3D'white'%20stroke-width%3D'4'%2F%3E%3Ctext%20x%3D'50'%20y%3D'58'%20font-size%3D'28'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3EAVA%3C%2Ftext%3E%3C%2Fsvg%3E\",\"criado_em\":\"2026-09-11T23:41:30.214Z\"},{\"id\":\"c7\",\"nome\":\"Operário-PR\",\"escudo_url\":\"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'100'%20height%3D'100'%3E%3Cpath%20d%3D'M10%208h80v46q0%2028-40%2040Q10%2082%2010%2054z'%20fill%3D'%234A5568'%20stroke%3D'white'%20stroke-width%3D'4'%2F%3E%3Ctext%20x%3D'50'%20y%3D'58'%20font-size%3D'28'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3EOPE%3C%2Ftext%3E%3C%2Fsvg%3E\",\"criado_em\":\"2026-09-11T23:41:30.214Z\"},{\"id\":\"c8\",\"nome\":\"Ceará\",\"escudo_url\":\"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'100'%20height%3D'100'%3E%3Cpath%20d%3D'M10%208h80v46q0%2028-40%2040Q10%2082%2010%2054z'%20fill%3D'%234A5568'%20stroke%3D'white'%20stroke-width%3D'4'%2F%3E%3Ctext%20x%3D'50'%20y%3D'58'%20font-size%3D'28'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3ECEA%3C%2Ftext%3E%3C%2Fsvg%3E\",\"criado_em\":\"2026-09-11T23:41:30.214Z\"}]", "palpitao_palpites": "[{\"id\":\"ssj11\",\"participanteId\":\"p1\",\"jogoId\":\"sj1\",\"placarMandante\":0,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj12\",\"participanteId\":\"p2\",\"jogoId\":\"sj1\",\"placarMandante\":0,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj13\",\"participanteId\":\"p3\",\"jogoId\":\"sj1\",\"placarMandante\":1,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj14\",\"participanteId\":\"p4\",\"jogoId\":\"sj1\",\"placarMandante\":2,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj15\",\"participanteId\":\"p5\",\"jogoId\":\"sj1\",\"placarMandante\":2,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj16\",\"participanteId\":\"p6\",\"jogoId\":\"sj1\",\"placarMandante\":2,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj17\",\"participanteId\":\"p7\",\"jogoId\":\"sj1\",\"placarMandante\":0,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj18\",\"participanteId\":\"p8\",\"jogoId\":\"sj1\",\"placarMandante\":0,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj19\",\"participanteId\":\"p9\",\"jogoId\":\"sj1\",\"placarMandante\":2,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj110\",\"participanteId\":\"p10\",\"jogoId\":\"sj1\",\"placarMandante\":2,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj111\",\"participanteId\":\"p11\",\"jogoId\":\"sj1\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj112\",\"participanteId\":\"p12\",\"jogoId\":\"sj1\",\"placarMandante\":2,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj113\",\"participanteId\":\"p13\",\"jogoId\":\"sj1\",\"placarMandante\":1,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj21\",\"participanteId\":\"p1\",\"jogoId\":\"sj2\",\"placarMandante\":1,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj22\",\"participanteId\":\"p2\",\"jogoId\":\"sj2\",\"placarMandante\":0,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj23\",\"participanteId\":\"p3\",\"jogoId\":\"sj2\",\"placarMandante\":2,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj24\",\"participanteId\":\"p4\",\"jogoId\":\"sj2\",\"placarMandante\":0,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj25\",\"participanteId\":\"p5\",\"jogoId\":\"sj2\",\"placarMandante\":2,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj26\",\"participanteId\":\"p6\",\"jogoId\":\"sj2\",\"placarMandante\":1,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj27\",\"participanteId\":\"p7\",\"jogoId\":\"sj2\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj28\",\"participanteId\":\"p8\",\"jogoId\":\"sj2\",\"placarMandante\":0,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj29\",\"participanteId\":\"p9\",\"jogoId\":\"sj2\",\"placarMandante\":3,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj210\",\"participanteId\":\"p10\",\"jogoId\":\"sj2\",\"placarMandante\":2,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj212\",\"participanteId\":\"p12\",\"jogoId\":\"sj2\",\"placarMandante\":0,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj213\",\"participanteId\":\"p13\",\"jogoId\":\"sj2\",\"placarMandante\":1,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj31\",\"participanteId\":\"p1\",\"jogoId\":\"sj3\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj32\",\"participanteId\":\"p2\",\"jogoId\":\"sj3\",\"placarMandante\":3,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj33\",\"participanteId\":\"p3\",\"jogoId\":\"sj3\",\"placarMandante\":3,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj34\",\"participanteId\":\"p4\",\"jogoId\":\"sj3\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj35\",\"participanteId\":\"p5\",\"jogoId\":\"sj3\",\"placarMandante\":2,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj36\",\"participanteId\":\"p6\",\"jogoId\":\"sj3\",\"placarMandante\":3,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj37\",\"participanteId\":\"p7\",\"jogoId\":\"sj3\",\"placarMandante\":3,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj39\",\"participanteId\":\"p9\",\"jogoId\":\"sj3\",\"placarMandante\":3,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj310\",\"participanteId\":\"p10\",\"jogoId\":\"sj3\",\"placarMandante\":3,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj311\",\"participanteId\":\"p11\",\"jogoId\":\"sj3\",\"placarMandante\":3,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj312\",\"participanteId\":\"p12\",\"jogoId\":\"sj3\",\"placarMandante\":0,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj313\",\"participanteId\":\"p13\",\"jogoId\":\"sj3\",\"placarMandante\":3,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj314\",\"participanteId\":\"p14\",\"jogoId\":\"sj3\",\"placarMandante\":3,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj41\",\"participanteId\":\"p1\",\"jogoId\":\"sj4\",\"placarMandante\":0,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj42\",\"participanteId\":\"p2\",\"jogoId\":\"sj4\",\"placarMandante\":0,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj43\",\"participanteId\":\"p3\",\"jogoId\":\"sj4\",\"placarMandante\":0,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj44\",\"participanteId\":\"p4\",\"jogoId\":\"sj4\",\"placarMandante\":0,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj45\",\"participanteId\":\"p5\",\"jogoId\":\"sj4\",\"placarMandante\":1,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj46\",\"participanteId\":\"p6\",\"jogoId\":\"sj4\",\"placarMandante\":1,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj48\",\"participanteId\":\"p8\",\"jogoId\":\"sj4\",\"placarMandante\":0,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj410\",\"participanteId\":\"p10\",\"jogoId\":\"sj4\",\"placarMandante\":0,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj412\",\"participanteId\":\"p12\",\"jogoId\":\"sj4\",\"placarMandante\":1,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj413\",\"participanteId\":\"p13\",\"jogoId\":\"sj4\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj414\",\"participanteId\":\"p14\",\"jogoId\":\"sj4\",\"placarMandante\":1,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj51\",\"participanteId\":\"p1\",\"jogoId\":\"sj5\",\"placarMandante\":3,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj52\",\"participanteId\":\"p2\",\"jogoId\":\"sj5\",\"placarMandante\":2,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj53\",\"participanteId\":\"p3\",\"jogoId\":\"sj5\",\"placarMandante\":3,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj54\",\"participanteId\":\"p4\",\"jogoId\":\"sj5\",\"placarMandante\":0,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj55\",\"participanteId\":\"p5\",\"jogoId\":\"sj5\",\"placarMandante\":1,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj56\",\"participanteId\":\"p6\",\"jogoId\":\"sj5\",\"placarMandante\":1,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj57\",\"participanteId\":\"p7\",\"jogoId\":\"sj5\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj58\",\"participanteId\":\"p8\",\"jogoId\":\"sj5\",\"placarMandante\":3,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj59\",\"participanteId\":\"p9\",\"jogoId\":\"sj5\",\"placarMandante\":0,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj510\",\"participanteId\":\"p10\",\"jogoId\":\"sj5\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj512\",\"participanteId\":\"p12\",\"jogoId\":\"sj5\",\"placarMandante\":0,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj513\",\"participanteId\":\"p13\",\"jogoId\":\"sj5\",\"placarMandante\":0,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj514\",\"participanteId\":\"p14\",\"jogoId\":\"sj5\",\"placarMandante\":2,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj61\",\"participanteId\":\"p1\",\"jogoId\":\"sj6\",\"placarMandante\":2,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj62\",\"participanteId\":\"p2\",\"jogoId\":\"sj6\",\"placarMandante\":3,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj63\",\"participanteId\":\"p3\",\"jogoId\":\"sj6\",\"placarMandante\":2,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj64\",\"participanteId\":\"p4\",\"jogoId\":\"sj6\",\"placarMandante\":2,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj65\",\"participanteId\":\"p5\",\"jogoId\":\"sj6\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj67\",\"participanteId\":\"p7\",\"jogoId\":\"sj6\",\"placarMandante\":2,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj68\",\"participanteId\":\"p8\",\"jogoId\":\"sj6\",\"placarMandante\":0,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj610\",\"participanteId\":\"p10\",\"jogoId\":\"sj6\",\"placarMandante\":3,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj611\",\"participanteId\":\"p11\",\"jogoId\":\"sj6\",\"placarMandante\":2,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj612\",\"participanteId\":\"p12\",\"jogoId\":\"sj6\",\"placarMandante\":2,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj613\",\"participanteId\":\"p13\",\"jogoId\":\"sj6\",\"placarMandante\":0,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj614\",\"participanteId\":\"p14\",\"jogoId\":\"sj6\",\"placarMandante\":1,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj71\",\"participanteId\":\"p1\",\"jogoId\":\"sj7\",\"placarMandante\":0,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj72\",\"participanteId\":\"p2\",\"jogoId\":\"sj7\",\"placarMandante\":2,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj73\",\"participanteId\":\"p3\",\"jogoId\":\"sj7\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":true,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj74\",\"participanteId\":\"p4\",\"jogoId\":\"sj7\",\"placarMandante\":3,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj75\",\"participanteId\":\"p5\",\"jogoId\":\"sj7\",\"placarMandante\":0,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj76\",\"participanteId\":\"p6\",\"jogoId\":\"sj7\",\"placarMandante\":1,\"placarVisitante\":1,\"inbox\":true,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj77\",\"participanteId\":\"p7\",\"jogoId\":\"sj7\",\"placarMandante\":0,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj78\",\"participanteId\":\"p8\",\"jogoId\":\"sj7\",\"placarMandante\":2,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj79\",\"participanteId\":\"p9\",\"jogoId\":\"sj7\",\"placarMandante\":0,\"placarVisitante\":0,\"inbox\":true,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj710\",\"participanteId\":\"p10\",\"jogoId\":\"sj7\",\"placarMandante\":3,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj711\",\"participanteId\":\"p11\",\"jogoId\":\"sj7\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj712\",\"participanteId\":\"p12\",\"jogoId\":\"sj7\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":true,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj713\",\"participanteId\":\"p13\",\"jogoId\":\"sj7\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj714\",\"participanteId\":\"p14\",\"jogoId\":\"sj7\",\"placarMandante\":1,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj81\",\"participanteId\":\"p1\",\"jogoId\":\"sj8\",\"placarMandante\":2,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj82\",\"participanteId\":\"p2\",\"jogoId\":\"sj8\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj83\",\"participanteId\":\"p3\",\"jogoId\":\"sj8\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":true,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj84\",\"participanteId\":\"p4\",\"jogoId\":\"sj8\",\"placarMandante\":2,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj85\",\"participanteId\":\"p5\",\"jogoId\":\"sj8\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj86\",\"participanteId\":\"p6\",\"jogoId\":\"sj8\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":true,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj87\",\"participanteId\":\"p7\",\"jogoId\":\"sj8\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj88\",\"participanteId\":\"p8\",\"jogoId\":\"sj8\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj89\",\"participanteId\":\"p9\",\"jogoId\":\"sj8\",\"placarMandante\":3,\"placarVisitante\":2,\"inbox\":true,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj810\",\"participanteId\":\"p10\",\"jogoId\":\"sj8\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj811\",\"participanteId\":\"p11\",\"jogoId\":\"sj8\",\"placarMandante\":3,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj812\",\"participanteId\":\"p12\",\"jogoId\":\"sj8\",\"placarMandante\":0,\"placarVisitante\":0,\"inbox\":true,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj813\",\"participanteId\":\"p13\",\"jogoId\":\"sj8\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"ssj814\",\"participanteId\":\"p14\",\"jogoId\":\"sj8\",\"placarMandante\":1,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"}]", "palpitao_jogos__copa-verde-2026": "[{\"id\":\"vj1\",\"rodada\":1,\"nomeRodada\":\"1º Turno\",\"fase\":\"\",\"mandante\":\"Atlético-GO\",\"visitante\":\"Novorizontino\",\"mandanteClubeId\":\"c1\",\"visitanteClubeId\":\"c3\",\"data\":\"2026-10-01\",\"hora\":\"19:00\",\"liberado\":true,\"resultadoMandante\":2,\"resultadoVisitante\":0,\"criado_em\":\"2026-09-21T23:41:30.214Z\"},{\"id\":\"vj2\",\"rodada\":2,\"nomeRodada\":\"\",\"fase\":\"\",\"mandante\":\"Coritiba\",\"visitante\":\"Atlético-GO\",\"mandanteClubeId\":\"c4\",\"visitanteClubeId\":\"c1\",\"data\":\"2026-10-08\",\"hora\":\"19:00\",\"liberado\":true,\"resultadoMandante\":0,\"resultadoVisitante\":1,\"criado_em\":\"2026-09-21T23:41:30.214Z\"},{\"id\":\"vj3\",\"rodada\":3,\"nomeRodada\":\"\",\"fase\":\"\",\"mandante\":\"Atlético-GO\",\"visitante\":\"Vila Nova\",\"mandanteClubeId\":\"c1\",\"visitanteClubeId\":\"c2\",\"data\":\"2026-10-15\",\"hora\":\"19:00\",\"liberado\":true,\"resultadoMandante\":3,\"resultadoVisitante\":2,\"criado_em\":\"2026-09-21T23:41:30.214Z\"}]", "palpitao_clubes__copa-verde-2026": "[{\"id\":\"c1\",\"nome\":\"Atlético-GO\",\"escudo_url\":\"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'100'%20height%3D'100'%3E%3Cpath%20d%3D'M10%208h80v46q0%2028-40%2040Q10%2082%2010%2054z'%20fill%3D'%23C0252B'%20stroke%3D'white'%20stroke-width%3D'4'%2F%3E%3Ctext%20x%3D'50'%20y%3D'58'%20font-size%3D'28'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3EACG%3C%2Ftext%3E%3C%2Fsvg%3E\",\"criado_em\":\"2026-09-11T23:41:30.214Z\"},{\"id\":\"c2\",\"nome\":\"Vila Nova\",\"escudo_url\":\"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'100'%20height%3D'100'%3E%3Cpath%20d%3D'M10%208h80v46q0%2028-40%2040Q10%2082%2010%2054z'%20fill%3D'%23B7000F'%20stroke%3D'white'%20stroke-width%3D'4'%2F%3E%3Ctext%20x%3D'50'%20y%3D'58'%20font-size%3D'28'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3EVIL%3C%2Ftext%3E%3C%2Fsvg%3E\",\"criado_em\":\"2026-09-11T23:41:30.214Z\"},{\"id\":\"c3\",\"nome\":\"Novorizontino\",\"escudo_url\":\"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'100'%20height%3D'100'%3E%3Cpath%20d%3D'M10%208h80v46q0%2028-40%2040Q10%2082%2010%2054z'%20fill%3D'%23D69E2E'%20stroke%3D'white'%20stroke-width%3D'4'%2F%3E%3Ctext%20x%3D'50'%20y%3D'58'%20font-size%3D'28'%20font-family%3D'Arial'%20font-weight%3D'bold'%20text-anchor%3D'middle'%20fill%3D'white'%3ENOV%3C%2Ftext%3E%3C%2Fsvg%3E\",\"criado_em\":\"2026-09-11T23:41:30.214Z\"}]", "palpitao_palpites__copa-verde-2026": "[{\"id\":\"vvj11\",\"participanteId\":\"p1\",\"jogoId\":\"vj1\",\"placarMandante\":2,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj12\",\"participanteId\":\"p2\",\"jogoId\":\"vj1\",\"placarMandante\":0,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj13\",\"participanteId\":\"p3\",\"jogoId\":\"vj1\",\"placarMandante\":2,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj15\",\"participanteId\":\"p5\",\"jogoId\":\"vj1\",\"placarMandante\":2,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj16\",\"participanteId\":\"p6\",\"jogoId\":\"vj1\",\"placarMandante\":2,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj17\",\"participanteId\":\"p7\",\"jogoId\":\"vj1\",\"placarMandante\":2,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj18\",\"participanteId\":\"p8\",\"jogoId\":\"vj1\",\"placarMandante\":2,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj19\",\"participanteId\":\"p9\",\"jogoId\":\"vj1\",\"placarMandante\":2,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj110\",\"participanteId\":\"p10\",\"jogoId\":\"vj1\",\"placarMandante\":2,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj21\",\"participanteId\":\"p1\",\"jogoId\":\"vj2\",\"placarMandante\":0,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj22\",\"participanteId\":\"p2\",\"jogoId\":\"vj2\",\"placarMandante\":2,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj23\",\"participanteId\":\"p3\",\"jogoId\":\"vj2\",\"placarMandante\":2,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj24\",\"participanteId\":\"p4\",\"jogoId\":\"vj2\",\"placarMandante\":1,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj25\",\"participanteId\":\"p5\",\"jogoId\":\"vj2\",\"placarMandante\":3,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj26\",\"participanteId\":\"p6\",\"jogoId\":\"vj2\",\"placarMandante\":0,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj27\",\"participanteId\":\"p7\",\"jogoId\":\"vj2\",\"placarMandante\":0,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj28\",\"participanteId\":\"p8\",\"jogoId\":\"vj2\",\"placarMandante\":0,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj29\",\"participanteId\":\"p9\",\"jogoId\":\"vj2\",\"placarMandante\":0,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj210\",\"participanteId\":\"p10\",\"jogoId\":\"vj2\",\"placarMandante\":0,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj31\",\"participanteId\":\"p1\",\"jogoId\":\"vj3\",\"placarMandante\":1,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj32\",\"participanteId\":\"p2\",\"jogoId\":\"vj3\",\"placarMandante\":2,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj33\",\"participanteId\":\"p3\",\"jogoId\":\"vj3\",\"placarMandante\":2,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj34\",\"participanteId\":\"p4\",\"jogoId\":\"vj3\",\"placarMandante\":3,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj35\",\"participanteId\":\"p5\",\"jogoId\":\"vj3\",\"placarMandante\":3,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj36\",\"participanteId\":\"p6\",\"jogoId\":\"vj3\",\"placarMandante\":2,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj37\",\"participanteId\":\"p7\",\"jogoId\":\"vj3\",\"placarMandante\":3,\"placarVisitante\":0,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj38\",\"participanteId\":\"p8\",\"jogoId\":\"vj3\",\"placarMandante\":2,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj39\",\"participanteId\":\"p9\",\"jogoId\":\"vj3\",\"placarMandante\":3,\"placarVisitante\":2,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"},{\"id\":\"vvj310\",\"participanteId\":\"p10\",\"jogoId\":\"vj3\",\"placarMandante\":0,\"placarVisitante\":1,\"inbox\":false,\"atualizadoEm\":\"2026-11-29T23:41:30.214Z\"}]", "palpitao_chat": "[{\"id\":\"m1\",\"autorId\":\"p3\",\"autor\":\"João Pedro\",\"texto\":\"Bora Dragão! Hoje é vitória!\",\"ts\":\"2026-11-30T16:29:30.214Z\"},{\"id\":\"m2\",\"autorId\":\"p6\",\"autor\":\"Dona Lourdes\",\"texto\":\"Já postei meu palpite: 2 x 0 ⚽\",\"ts\":\"2026-11-30T18:53:30.214Z\"},{\"id\":\"m3\",\"autorId\":\"p4\",\"autor\":\"Maria Clara\",\"texto\":\"Quem vai cravar essa rodada?\",\"ts\":\"2026-11-30T21:17:30.214Z\"}]", "palpitao_recados": "[{\"id\":\"r1\",\"autorId\":\"p5\",\"autor\":\"Carlos Eduardo\",\"nota\":5,\"texto\":\"App muito fácil de usar, adorei o Hall da Fama!\",\"ts\":\"2026-11-27T23:41:30.214Z\",\"status\":\"aprovado\"},{\"id\":\"r2\",\"autorId\":\"p7\",\"autor\":\"Seu Antônio\",\"nota\":4,\"texto\":\"Melhor bolão que já participei.\",\"ts\":\"2026-11-28T23:41:30.214Z\",\"status\":\"aprovado\"},{\"id\":\"r3\",\"autorId\":\"p9\",\"autor\":\"Lucas Gabriel\",\"nota\":5,\"texto\":\"Show! Quero mais competições.\",\"ts\":\"2026-11-30T11:41:30.214Z\",\"status\":\"pendente\"}]"};
const AVATARES_ICONES = [["⚽", "#1f6f3a"], ["🥅", "#2a6b6b"], ["🧤", "#444a55"], ["🏆", "#9c7a12"], ["🥇", "#8a6d12"], ["🥈", "#5a6470"], ["🥉", "#8a5a2b"], ["🏅", "#2b5d8a"], ["🎖️", "#6b4fa3"], ["🎽", "#1d4f91"], ["👕", "#a3261a"], ["👟", "#444"], ["🧦", "#8b1a1a"], ["🥾", "#5b3a1e"], ["🚩", "#b8741a"], ["🟨", "#333"], ["🟥", "#222"], ["⏱️", "#1f3d5a"], ["🏟️", "#2f6b3a"], ["📣", "#a3261a"], ["📢", "#7a3b8f"], ["🥁", "#8b1a1a"], ["🎺", "#9c7a12"], ["🔔", "#444a55"], ["🎯", "#a3261a"], ["🏃", "#1d4f91"], ["💪", "#8b1a1a"], ["🦵", "#b8741a"], ["👏", "#2a6b6b"], ["🙌", "#6b4fa3"], ["🤝", "#1f6f3a"], ["🔥", "#a3261a"], ["⭐", "#6b4fa3"], ["🌟", "#1d4f91"], ["👑", "#7a3b8f"], ["💥", "#c2571a"], ["⚡", "#2b2b6b"], ["🛡️", "#8b1a1a"], ["⚔️", "#333"], ["🏁", "#222"], ["🧢", "#1d4f91"], ["🎉", "#a3261a"], ["🍀", "#1f6f3a"], ["🦅", "#1d4f91"], ["🦁", "#b8741a"], ["🐯", "#c2571a"], ["🐉", "#8b1a1a"], ["😎", "#2b5d8a"]];
function gerarAvatarIcone(emoji, cor) {
  const c = document.createElement("canvas");
  c.width = 240; c.height = 240;
  const x = c.getContext("2d");
  x.fillStyle = cor; x.fillRect(0, 0, 240, 240);
  x.font = "130px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";
  x.textAlign = "center"; x.textBaseline = "middle";
  x.fillText(emoji, 120, 128);
  return c.toDataURL("image/jpeg", 0.85);
}
function SeletorIcones({ onEscolher }) {
  return (
    <div className="avatar-icones">
      <div className="avatar-icones-t">Ou escolha um ícone (toque para usar):</div>
      <div className="avatar-icones-scroll">
        <div className="avatar-icones-g">
          {AVATARES_ICONES.map(([em, cor]) => (
            <button type="button" key={em} className="avatar-ico" style={{ background: cor }} onClick={() => onEscolher(gerarAvatarIcone(em, cor))}>{em}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
function compSituacao(c) {
  if (!c) return "aberta";
  if (c.finalizada) return "encerrada";
  if (c.situacao === "nao_aberta") return "nao_aberta";
  return "aberta";
}
const MSG_COMP_ENCERRADA = "COMPETIÇÃO ENCERRADA — esta competição já terminou e não aceita novos participantes.";
const MSG_COMP_NAO_ABERTA = "COMPETIÇÃO AINDA NÃO ABERTA — o Administrador ainda vai abrir as participações. Volte mais tarde.";
let MODO_VISITANTE = false;
let VISITANTE_AVISO = () => {};
function visitanteDados() {
  const d = { ...VISITANTE_DADOS };
  // desloca as datas dos jogos para que a rodada "aberta" fique sempre no futuro próximo
  const dia = 86400000;
  const base = new Date("2026-12-05T12:00:00").getTime();
  const alvo = new Date(); alvo.setHours(12, 0, 0, 0);
  const desloc = Math.round((alvo.getTime() + dia - base) / dia);
  Object.keys(d).forEach((k) => {
    if (!k.startsWith("palpitao_jogos")) return;
    try {
      const l = JSON.parse(d[k]);
      if (k.includes("copa-verde")) return;
      l.forEach((j) => { if (j.data) { const t = new Date(j.data + "T12:00:00"); t.setDate(t.getDate() + desloc); j.data = t.toISOString().slice(0, 10); } });
      d[k] = JSON.stringify(l);
    } catch (e) { /* ignora */ }
  });
  return d;
}
let _visDados = null;
async function storageGet(k) {
  if (MODO_VISITANTE) {
    if (!_visDados) _visDados = visitanteDados();
    return k in _visDados ? { key: k, value: _visDados[k] } : null;
  }
  return _storageGet(k);
}
async function storageSet(k, v) {
  if (MODO_VISITANTE) { VISITANTE_AVISO(); throw new Error("Modo visitante: somente visualização."); }
  return _storageSet(k, v);
}


const MAX_PARTICIPANTES = 50;
// Competição "original" (Série B 2026): continua usando as chaves antigas do banco, então nenhum dado precisa ser movido.
const COMP_LEGADA_ID = "serie-b-2026";
const COMP_LEGADA_NOME = "SERIE B 2026";
// reduz a imagem (logo) para caber no banco; mantém PNG para preservar fundo transparente
function redimensionarImagem(file, maxLado = 180) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Não foi possível ler a imagem."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Arquivo de imagem inválido."));
      img.onload = () => {
        const escala = Math.min(1, maxLado / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * escala));
        canvas.height = Math.max(1, Math.round(img.height * escala));
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/png"));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
// O Administrador (dono do app) é o primeiro admin da lista (o primeiro cadastro). Os demais admins são "Membros da Comissão".
function idDoDono(lista) {
  const a = (lista || []).find((p) => p.is_admin);
  return a ? a.id : null;
}
const CHAVE_RECADOS = "palpitao_recados"; // recados e avaliações do app (o Administrador aprova antes de aparecerem)
const CHAVE_CHAT = "palpitao_chat"; // a Resenha é UMA só para o app inteiro (não por competição)
const CHAVE_RESENHA_CONFIG = "palpitao_resenha_config"; // { escudo: imagem em base64 }
function lerLocal(chave) { try { return localStorage.getItem(chave); } catch { return null; } }
function gravarLocal(chave, valor) { try { localStorage.setItem(chave, valor); } catch { /* sem armazenamento local: ignora */ } }
const CHAT_MAX_MENSAGENS = 300; // guarda só as mais recentes, pra não pesar
const CHAT_MAX_CARACTERES = 500;
function formatarHoraChat(iso) {
  try {
    const d = new Date(iso);
    const dd = String(d.getDate()).padStart(2, "0"), mm = String(d.getMonth() + 1).padStart(2, "0");
    const hh = String(d.getHours()).padStart(2, "0"), mi = String(d.getMinutes()).padStart(2, "0");
    return `${dd}/${mm} ${hh}:${mi}`;
  } catch { return ""; }
}
// ---------- Ícones 3D (SVG com degradê, brilho e sombra) usados nos botões do menu ----------
const ICONES3D_CORES = {
  grupo: ["#5BC0FF", "#1769D1"], aprovar: ["#6EE7A0", "#16994F"], times: ["#FF7A7A", "#B3141B"], jogos: ["#FFD36B", "#E08A00"],
  palpites: ["#7DE3FF", "#1C8FC9"], pontuacao: ["#FFE27A", "#E0A100"], classificacao: ["#B39DFF", "#5B3FD1"],
  desempenho: ["#6EE7C8", "#0E9C84"], hall: ["#FFB86B", "#E0610A"], perfil: ["#9AA9FF", "#3C4FD6"], comps: ["#FFD36B", "#C27A00"],
  finalizar: ["#8E9AAF", "#2F3744"], campeao: ["#FFD36B", "#D9760A"], pessoa: ["#8FA6C8", "#46608A"], camera: ["#9AA7BA", "#47566E"], recados: ["#FFB347", "#D9570A"], web: ["#5BD0FF", "#1659C9"], pdf: ["#FF6B6B", "#A81220"], liberar: ["#8CF08C", "#1F9E3A"], resultado: ["#FF8FA3", "#C21F45"], resenha: ["#FF5B5B", "#8E0F16"], backup: ["#8FB6FF", "#2B55C4"],
};
const ESTRELA_PTS = "32,25 33.65,29.74 38.66,29.84 34.66,32.87 36.11,37.66 32,34.8 27.89,37.66 29.34,32.87 25.34,29.84 30.35,29.74";
function Icone3D({ tipo, size = 58, img }) {
  const [c1, c2] = ICONES3D_CORES[tipo] || ICONES3D_CORES.grupo;
  const glifo = (() => {
    switch (tipo) {
      case "grupo":
        return (<>
          <circle cx="19" cy="27" r="5" fill="#fff" opacity=".75" /><path d="M8 46c0-7 4-12 11-12 2 0 3 .3 4.200.9-3 2.200-4.600 6-4.600 11.100z" fill="#fff" opacity=".7" />
          <circle cx="45" cy="27" r="5" fill="#fff" opacity=".75" /><path d="M56 46c0-7-4-12-11-12-2 0-3 .3-4.200.9 3 2.200 4.600 6 4.600 11.100z" fill="#fff" opacity=".7" />
          <circle cx="32" cy="23" r="7.500" fill="url(#wg)" /><path d="M18 50c0-10 5.500-16 14-16s14 6 14 16z" fill="url(#wg)" />
        </>);
      case "aprovar":
        return (<>
          <g transform="translate(-4 -3) scale(.9)">
            <circle cx="32" cy="23" r="7" fill="url(#wg)" /><path d="M18 50c0-10 5.500-16 14-16s14 6 14 16z" fill="url(#wg)" />
          </g>
          <circle cx="45" cy="43" r="10.500" fill="#22B45A" stroke="#fff" strokeWidth="2" />
          <path d="M40 43.500l4 4 7-8.500" stroke="#fff" strokeWidth="3.200" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>);
      case "times":
        return (<>
          <path d="M32 9L50 15.500V32c0 12-10 19-18 22-8-3-18-10-18-22V15.500z" fill="url(#wg)" />
          <path d="M32 16l12 4.200V32c0 8-6 12.500-12 15-6-2.500-12-7-12-15V20.200z" fill="#C4161C" />
          <polygon points={ESTRELA_PTS} fill="#fff" transform="translate(32 31) scale(1.300) translate(-32 -31)" />
        </>);
      case "jogos":
        return (<>
          <rect x="12" y="15" width="40" height="38" rx="6" fill="url(#wg)" />
          <path d="M12 21a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v8H12z" fill="#E5322D" />
          <rect x="21" y="10" width="4.500" height="11" rx="2.200" fill="#555" /><rect x="38.500" y="10" width="4.500" height="11" rx="2.200" fill="#555" />
          <circle cx="32" cy="41" r="8.500" fill="#fff" stroke="#1b2433" strokeWidth="1.500" />
          <polygon points="32,36.500 36,39.500 34.500,44 29.500,44 28,39.500" fill="#1b2433" />
        </>);
      case "palpites":
        return (<>
          <circle cx="32" cy="32" r="19" fill="url(#wg)" stroke="#1b2433" strokeWidth="1.600" />
          <polygon points="32,25.500 38.200,30 35.800,37.300 28.200,37.300 25.800,30" fill="#1b2433" />
          <path d="M32 25.500V14.500M38.200 30l10-5.500M35.800 37.300l6 9.500M28.200 37.300l-6 9.500M25.800 30l-10-5.500" stroke="#1b2433" strokeWidth="1.600" strokeLinecap="round" fill="none" />
        </>);
      case "pontuacao":
        return (<>
          <polygon points="24,42 40,42 44,56 32,50 20,56" fill="#E5322D" transform="translate(0 -4)" />
          <g transform="translate(32 28) scale(2.500) translate(-32 -31)"><polygon points={ESTRELA_PTS} fill="url(#gg)" stroke="#B87800" strokeWidth=".5" /></g>
        </>);
      case "classificacao":
        return (<>
          <rect x="8" y="31" width="16" height="21" rx="2" fill="#D5DBE5" /><rect x="24" y="22" width="16" height="30" rx="2" fill="url(#gg)" /><rect x="40" y="37" width="16" height="15" rx="2" fill="#D9925A" />
          <text x="16" y="45" textAnchor="middle" fontSize="12" fontWeight="800" fill="#5b6575">2</text>
          <text x="32" y="40" textAnchor="middle" fontSize="14" fontWeight="800" fill="#7a5200">1</text>
          <text x="48" y="48" textAnchor="middle" fontSize="11" fontWeight="800" fill="#7a4520">3</text>
          <g transform="translate(32 14) scale(.9) translate(-32 -31)"><polygon points={ESTRELA_PTS} fill="url(#gg)" /></g>
        </>);
      case "desempenho":
        return (<>
          <rect x="11" y="37" width="10" height="14" rx="2" fill="#fff" opacity=".85" /><rect x="25" y="29" width="10" height="22" rx="2" fill="#fff" opacity=".92" /><rect x="39" y="21" width="10" height="30" rx="2" fill="url(#wg)" />
          <polyline points="11,33 24,25 36,29 51,13" stroke="#FFB020" strokeWidth="3.600" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="53,10 44,12 51,20" fill="#FFB020" />
        </>);
      case "hall":
        return (<>
          <path d="M11 43L13 19l12 11 7-15 7 15 12-11 2 24z" fill="url(#gg)" />
          <rect x="11" y="44" width="42" height="8" rx="2.500" fill="#D9930A" />
          <circle cx="32" cy="37" r="3" fill="#E5322D" /><circle cx="20" cy="38" r="2.400" fill="#2D7BFF" /><circle cx="44" cy="38" r="2.400" fill="#22B45A" />
        </>);
      case "perfil":
        return (<>
          <circle cx="29" cy="23" r="8.500" fill="url(#wg)" /><path d="M12 51c0-11 7-17 17-17s17 6 17 17z" fill="url(#wg)" />
          <circle cx="47" cy="43" r="8.500" fill="none" stroke="#FFD04A" strokeWidth="4.500" strokeDasharray="3.500 3.500" />
          <circle cx="47" cy="43" r="6" fill="#FFD04A" /><circle cx="47" cy="43" r="2.500" fill={c2} />
        </>);
      case "comps":
        return (<>
          <path d="M22 17h-8c0 8 3.500 12.500 9 13.500M42 17h8c0 8-3.500 12.500-9 13.500" stroke="url(#gg)" strokeWidth="3.500" fill="none" strokeLinecap="round" />
          <path d="M21 11h22v16c0 8-5 13.500-11 13.500S21 35 21 27z" fill="url(#gg)" />
          <rect x="28.500" y="40" width="7" height="8" fill="#D9930A" /><rect x="21" y="48" width="22" height="6" rx="2.500" fill="#B87800" />
          <path d="M26 15v12c0 4 1.500 6 3 7" stroke="#fff" strokeWidth="2.600" opacity=".55" fill="none" strokeLinecap="round" />
        </>);
      case "finalizar":
        return (<>
          <rect x="16" y="11" width="4" height="43" rx="2" fill="#E9EDF3" />
          <rect x="21" y="14" width="30" height="22" fill="#fff" />
          {[0, 1, 2, 3, 4].flatMap((i) => [0, 1, 2].map((j2) => ((i + j2) % 2 === 0
            ? <rect key={`${i}-${j2}`} x={21 + i * 6} y={14 + j2 * 7.330} width="6" height="7.330" fill="#1b2433" /> : null)))}
          <rect x="21" y="14" width="30" height="22" fill="none" stroke="#1b2433" strokeWidth="1" />
        </>);
      case "pessoa":
        return (<>
          <circle cx="32" cy="23" r="9.500" fill="url(#wg)" /><path d="M13 52c0-12 8-19 19-19s19 7 19 19z" fill="url(#wg)" />
        </>);
      case "camera":
        return (<>
          <path d="M22 15h20l3 6H19z" fill="#E4EAF2" />
          <rect x="9" y="20" width="46" height="31" rx="7" fill="url(#wg)" />
          <circle cx="32" cy="35.500" r="11" fill="#2b3548" /><circle cx="32" cy="35.500" r="7.500" fill="#4C79C8" /><circle cx="29" cy="32.500" r="2.500" fill="#fff" opacity=".7" />
          <circle cx="48" cy="26" r="2" fill="#E5322D" />
        </>);
      case "campeao":
        return (<>
          <polygon points="22,38 30,38 26,56 18,52" fill="#2D7BFF" /><polygon points="42,38 34,38 38,56 46,52" fill="#E5322D" />
          <circle cx="32" cy="27" r="17" fill="url(#gg)" stroke="#B87800" strokeWidth="2" />
          <circle cx="32" cy="27" r="12" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.500" />
          <text x="32" y="34" textAnchor="middle" fontSize="20" fontWeight="800" fill="#7a5200">1</text>
        </>);
      case "pdf":
        return (<>
          <path d="M16 8h22l11 11v37H16z" fill="url(#wg)" />
          <path d="M38 8v11h11z" fill="#B9C4D4" />
          <rect x="16" y="33" width="33" height="13" fill="#E5322D" />
          <text x="32.500" y="43.500" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">PDF</text>
          <rect x="21" y="22" width="17" height="2.500" rx="1" fill="#9AA8BC" /><rect x="21" y="27" width="22" height="2.500" rx="1" fill="#9AA8BC" />
        </>);
      case "recados":
        return (<>
          <path d="M10 12h44a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H30l-12 10V46h-8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" fill="url(#wg)" transform="translate(-2 -2) scale(.97)" />
          <g transform="translate(32 26) scale(2.300) translate(-32 -31)"><polygon points={ESTRELA_PTS} fill="url(#gg)" stroke="#B87800" strokeWidth=".5" /></g>
        </>);
      case "web":
        return (<>
          <circle cx="32" cy="32" r="20" fill="url(#wg)" />
          <ellipse cx="32" cy="32" rx="8.500" ry="20" fill="none" stroke="#1659C9" strokeWidth="1.800" />
          <path d="M12 32h40M15 22h34M15 42h34" stroke="#1659C9" strokeWidth="1.800" fill="none" />
          <circle cx="32" cy="32" r="20" fill="none" stroke="#1659C9" strokeWidth="2" />
        </>);
      case "liberar":
        return (<>
          <path d="M23 30v-8a9 9 0 0 1 17.500-3" stroke="#EEF2F6" strokeWidth="5" fill="none" strokeLinecap="round" />
          <rect x="15" y="29" width="34" height="24" rx="6" fill="url(#gg)" />
          <circle cx="32" cy="39.500" r="3.500" fill="#7a5200" /><rect x="30.800" y="41" width="2.400" height="7" rx="1" fill="#7a5200" />
        </>);
      case "resultado":
        return (<>
          <rect x="17" y="43" width="4.500" height="11" rx="1.500" fill="#cfd6e0" /><rect x="42.500" y="43" width="4.500" height="11" rx="1.500" fill="#cfd6e0" />
          <rect x="8" y="14" width="48" height="30" rx="5" fill="#1b2433" stroke="#fff" strokeWidth="1.600" />
          <text x="32" y="36" textAnchor="middle" fontSize="17" fontWeight="800" fill="#FFE27A">2 : 1</text>
        </>);
      case "resenha":
        return img
          ? <image href={img} x="14" y="9" width="36" height="46" preserveAspectRatio="xMidYMid meet" />
          : (<path d="M12 16h40v26H30l-10 9v-9h-8z" fill="url(#wg)" />);
      case "backup":
        return (<>
          <path d="M14 20v24c0 4 8 7 18 7s18-3 18-7V20z" fill="url(#wg)" />
          <ellipse cx="32" cy="20" rx="18" ry="7" fill="#fff" />
          <path d="M14 32c0 4 8 7 18 7s18-3 18-7" stroke={c2} strokeWidth="2" opacity=".45" fill="none" />
        </>);
      default:
        return null;
    }
  })();
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" style={{ display: "block" }}>
      <defs>
        <linearGradient id={`b-${tipo}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient>
        <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#CBD6E4" /></linearGradient>
        <linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF1A8" /><stop offset=".55" stopColor="#FFC93A" /><stop offset="1" stopColor="#E0940A" /></linearGradient>
        <filter id="sh3d" x="-20%" y="-20%" width="150%" height="150%"><feDropShadow dx="0" dy="2.200" stdDeviation="1.600" floodColor="#000" floodOpacity=".45" /></filter>
      </defs>
      <rect x="2.500" y="4.500" width="59" height="57" rx="16" fill="#000" opacity=".28" />
      <rect x="2" y="2" width="60" height="58" rx="16" fill={`url(#b-${tipo})`} />
      <path d="M6 22C6 10 14 4 24 4h16c10 0 18 6 18 18-8-4-18-6-26-6S14 18 6 22z" fill="#fff" opacity=".28" />
      <rect x="2" y="2" width="60" height="58" rx="16" fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="1.200" />
      <g filter="url(#sh3d)">{glifo}</g>
    </svg>
  );
}

function chaveJogosDe(id) { return id === COMP_LEGADA_ID ? "palpitao_jogos" : `palpitao_jogos__${id}`; }
function chaveClubesDe(id) { return id === COMP_LEGADA_ID ? "palpitao_clubes" : `palpitao_clubes__${id}`; }
function chavePalpitesDe(id) { return id === COMP_LEGADA_ID ? "palpitao_palpites" : `palpitao_palpites__${id}`; }
// Escudo do Atlético Clube Goianiense (enviado pelo Administrador)
const ESCUDO_ATLETICO = "data:image/png;base64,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";
const DRAGAO_IMG = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAQDAwMDAgQDAwMEBAQFBgoGBgUFBgwICQcKDgwPDg4MDQ0PERYTDxAVEQ0NExoTFRcYGRkZDxIbHRsYHRYYGRj/2wBDAQQEBAYFBgsGBgsYEA0QGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBj/wAARCAJ8AlgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD8/wCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiilAycUAJRT8cdOPWm44osAlFFFABRRRQAUUUUAFFFFABRRTsDPtRYBtFdJc+ENRtfhrZeNHT/Qbu+ksUOP40UMf0P6VzhpJp7BYSiiimAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFKOtOwCVLBG0kyRopZmOAAMkn0FEalnCgAknGDX1j8Dfgjp/gzQI/jT8XLU29laD7RpOjTjD3MgGVkdT/COoHfGe1c+KxEMPHmk99jWjSlUdkjxb4neB4Ph54f8ADGg3iFPEN1aHUtTRjnyRIR5MeOxChifc15ma7P4o+ONQ+IvxU1nxdqUhaS9nLIp/gjHCKB7ACuM5rSnzci5tyJ2UmkJRRSjoaskSin4+WnKm5d3FK4EVFSnB4HFKR8uCuaLjsQ0U8g5xTcAU0ISrdvbS3V1HbwRNJLI4REUZLEnAAH1qsMnrX2V+x7+z/dav4jtfip4tsTHpVqfM0y2nT/j6k7S4PBUdR6mubGYqGGpucn/wTSlTc5WRJ8ffh4vw9/YT8F+HbpEXULS+Se4A6+bKjF/14/CvjA19wftm+KINa8G3cUGTBBrMdjCwORIYkYyMP+BNjPevh81yZRVlUoucurZ04+moTUV2Eooor1DiCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACjFKOlT29rPdXEdvbRSTTSMEjijUszsegAHU07dQIQpyB612/wAOfhT48+J/iAaV4N8O3OoMp/fXG3bBAM4y8h+UD8c19R/Br9iUz6bH4q+Ml01hbBBMmiQyhJNoGf37/wAA9QOa7nxb8bh4D0+28EfDLw3pWg6R5n2WO9tArxF2+VSnfd15b9a8jE5rFS5MP70jtw+CnV12Rk+DPgh8KfgMom8dXcPiLx68Bks7Xyt0ULdnhVhhip/jPTFfP/xy+M/iPxbKdCv9VF3LF+7nliwEVQeEXHHUAsR1IFZnxQ+It1Prrx2+qTX2rBn+06kz7ypYEMqn8foO1eNsXZ3diSSckmpweDlUl7fEav8AI6sRWhQj7Olv1YxskZNMwTUwDFvvH0q5b6Tfz6bc6hBbSva22POnC/IhJwAT0yew6nn0Nex0PKUW9jMCnFSwxs52qM7uB71t+GfDGueLPElvomhWEt3eTnaqIuQo7sT2A9TxX0lpXgfwj8F9COp6kbfWfFYj3gsoeK0PqoPBIz1NcOMx9PDaPVvoe1k+RYjM5tUl7q3b2Pm7V/CWr6FpdtdaxbfYWul8yC3mOJXjP8ezqB7nrUXh/wAOa54m1NNK0LS7i/u5DxHCm4/j6V6BaabN8QvG83iPxZfXAtGkLEqd0soH8K56D/aPArurzx7pvhnR20fwlYwaRaBSHW3wWl9TJJ1P51zVsycEoQjeb/A93AcHvEt1qs1CivtPr6I5IfAqXRbJLvxr4l0/Sn27jZQHz5wPfHyqfxri/EA8EWMj2mhwXt2w4NxcyDH1CrUHiTxdf61cuhmKwZztB+99a3fhz8D/AImfFW7C+DvC9zcWwOHv5h5VsnOCfMbAOPbJrej7VR9piJWPLzSvgKD+r4CHMlvJ7v0POpUHmnaPl9jmtbw54W8QeLtch0bw3o93qd7KcJDaxF2/HHQe5r7X+Hv7DXhqyvQfiF4ri1e/iYNJpelyBVTvh2+8fyFfRsPg/wAMfDzwPPb+BrbRvCccY3m4e2VkOO0hJyw/HPpXBi8/o0XyUveZ5VHAzqO7Pmr4P/sX2ui2sfiz4uRNfywjzk8O2Q83d/syEffP+ytex/Ev416Z4c0J/DHglGXXvLWD7G0BhbTlZQFLoQCG54B/lXE+Jf2jddW3n8OWENjBqaAk6tauWt5o/wC/CG5B9Q3I7V5Fcaxb+EY5fjF4km+1ziN4dLtJ23PqN23IkOesaH5ifUYrx26+MmnX+S8z2KWEhQi6kuhwH7R+pCwbw98PYZhI2kWpuL4jnN1Ly2T6gYznvmvAq1td1fUNf1+81jU7lri7u5WnllY5LMxyayupr7DCUPYUo02eBi63tqrmJRQaK3OYKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAkVCexzX6Ffsy/s9/8ID4GtPiX4j0uzn8WXcYnsbbUmKR6dARw7cHDkYPsDXzL+yj8NofiT+0ZpFnqkHm6TpgOo3ikcFU5VT/ALzYFfYvx1+NNo1nN4W8Gw3uqTySFLueyTbCqDgokjEKx7HaSOD9K8LOcTVSVCju9z0MBQVSd2effFv4veMdRjl07UbvTZPDcUuyefSjIpJ/vOGGWQH0+tfOfxM8VPbadHp4JW9uCs6qT/x7R/wnj+Ij8hXS6trh1vU4fD01tc2CKjTXsNwoUsi87Rg4Ye9eD+INVl1rxHdag5/1rnaM9F6Aflipy3BJWclserj8RGjScKfUz2aSRi75JJzk16BfeBv7B+Clv4s1pCl/q84j061YYKwDl5iPc4UfjWh8CfhwnxC+IqvqiY0LS1F5qDnhSiniP/gR4+ma7r4qjUPiv8ZdE8N6LCkMM0gtLWKMYSGBer4HQBQT9BXdiMbCFaNFPzZOXZNVr4StjWrxWi9XoeZfC34W6t8R/EzwQs1ppVoPNv8AUHHywJ6e7HsK7v4lQQa1qWi/C34e6b5emwTDykX71xKcq00rdzyeT0FeueJ5NF8B+D4Pht4PUR28Xz3twP8AWXD+rnuTzx2FeJWetyWXiq91CzJWcH7MrrwQvcA9q8f+1J4iq5wXux29T7vCcHU8Ll0ZYp8s6r+6PU9b0mDQvg/4SPh/w/LBda/OgN/qKgHB7qD2APQfia8d8b6/PqFx9g+0GVpG33Emck4NXNY8RR29oyRyhrgr8xB4XI5P515lJqgNxPcSy7geEX+9U4DCVK1V162563EGY4HJsGstwL1a95o3pdU/s/Tm3Tsi7cbEbGfYe1VfDHhjxh8TvFcHh7whpFxqF3Kc+TEPljHTe7HhQPU+lWfhv8PfFHxi+JNt4Z0GEmRx5k0zDEdtCD80jH0HYd6/ST4ceGPhV8CvBo8O6Xr2jwXeAb2+uLmNbi6kHUuM5CjsvYY9a7MZjaeXra9R9D8vxWPq4793F2gjyP4bfse+Cvh3p9v4h+KUF74s1TO7+z9NtJbm2gOM/MqAl/qfl+te+aZ8WvhpbGLQLbWbPQjCoji0+8t20/gDoqSBegx0rA8W/HvwLotqF0jWbLXbxztS2srhH2n/AGjnj8q+dvHnjvWPiK/keIBBJYoxMdkEyie5Pc+9fOyr4jGyvXTii8Nlt1zLY9S+LPxO+H+tTNDZ+HItW1GJfLi1bmBoD2KOuGJBrwjUfHWuXztpfijxJd34tole1F1IXfaexxnewI+uPpXFf25e6drV74btIpdQljKtbOXz5SsOFZv9n8TWNd/EDTPB2oXF5b+RrviZxt+0SDdb2ZB6KP4yPyz616dHLXa0Vc63VoYdc3Y7nWZNJ0KxtfFfj7zLa3CM2m6Ir4u74nje46onBOT+HNeC+NfG2teOdfOo6q4VEXyra1jGI7aMfdRR2AH5029u9Y8W6rPrGvahcXd1OcmaZtxb/AVr+HfB1hqmpKL+6a2tl5eQ9cegAr2KUKWDj7So9TnhgcbmslGhHRnBEOQBj8KdHazSuqRxszE4CqMk/gK+iLLw38KNGmS6fRptR2DBF3MdjH1PasnXfi1pOjQPY+DfDukafJyFmt4AXU/7xGadPNlXly0abZ14rgyrgaftMbVjBdr3b+R4xfaJqWm26S39lNbCT7iyjaze+Dzis7HNamsapf6vqM1/qN3Lc3Ep3PJISSay69OLbWp8fWUFNqGwlFFFUZBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRSgEnAp2AApbpShTnGKt2On3l/fxWVjazXVzMwSKCBC7ux6AKOSa+x/gz+wf4h8SWtvr3xT1B/D9g+HTSoAHu5V/2yeI/pyfpWdSpGmrtgfF6xuzhEXczcADkn8K6zS/hZ8SNathc6V4F8QXcLHAkisZCD9Div1Li8Bfs6/ALRI5B4e0i2uGO2J7pBdXdw/YLuBJP0xXnHxS/a9/4QbSh9j0uOK5kGbWwYjzGToGfHCL24ya4Z5lBTUIK7fQ7qOXVqlKVa1orqz8+9W+FvxI0KNpdX8CeIbONRlnlsJAqj1JxxXIFSpwQQfevZfiH+078YviJcSRar4tubTT2yBYWH7mEA9iBy31NeOO25iTkk9STXoJu2pwjKUZpKco5pgffP7B/g+1m+Eni7xDdW7+bqF0mnpKjFGMSAFkDDnBJH5VD8WfFGl/8LBu0uLuzsbGzb7HaQ5CAInHyqB6g11vwBuNV8JfsDaHN4Yt1k1bVZrq4WSbiK3/AHjKZnx/CqpnHc8d6+TtCvZJfjDqcl7LNfRXHmi3vLsZaUo+GYemTu4FfJ1qLxGKqTctI7H0WVy9lFO25b8TanpeueLLhNPu47gx6bIkTxtyj7ST+leF7T6ZJ6AV7Z8RbOyjiTWIcw3inYjwna0mRjHqfr9aZ8OPhbHrXx/0Xw/qURSxskW+1I4yAsYDMp9mOF/GvWw1eFKi5vYrGYOtiJe6r+nmz1jSdG/4Vj+zvpOgIgi1nXwL+/fGHCN92M/hgfia4nSNdl0D4jx6pYOiXtvB5cbkZ2B8g/pxXV/EfxSuveNdQ1N5ALOAmOI9lRT2rxC211rrXbzVWXerNhFzgAL0r5uhCeLnUqvqftvLhMgy3C4Osk5SfM15JdTuvE2sta2c95cTs88uWLHkknOTXmovTFaq7PtLHJY9ct/n+dVNZ8RS6jqWy5m8wZydvQe1P8NeGNe8ea+bLSoB9niG6aeQ4it0H8Tt2+nU17mCwEcPScqjsfCcTcWPNsVGOEWi0irGZf3k12Wt7YFkJ+YryWPt7Vn6dpeoatrFvpVhayXN3cyrDDFGMl3JwAK9J8ZL4Z8H6J/YPhlPtNy423OqyjDynrhB/Ant1NetfsgeDdBsNVvPij4wnghhs822lxupZnlI/eSgY/hBAHu3tXVPHQo4eVZLTp5nxeYYCv8AWY0arvN7rt5H1X8AvhDpvwd+F9vYJDHLr16izandgZLSdowf7q5/PJqP4ifFbQ/C5fT9H0+zv9TOVdzEDHFz/EcfMfUV5X8V/jV4fsFuopvF/iF7eXJjsrSRLQhT/DhdzsPc4618deI/G82ra/E3h2DVNM3PjM9880kmTwTngV8xhssq46o8RWe5r+7wlotX12PfPFMsfi7WJ9R1u0tpbiU4LRRiIoO23HSvPZ9R1ux1+Xwpp832yVgjQXDnLQI3GH9W6Y9iKSfxRqnhjTBDrB/tB3jK29wowxkAH7th6ZOc1zGqam/hnwxNc/aPM1vUi26XugP3iPp90fQ17GGwsoe69ex2YnFQS5o6W3KHirxHbaSlx4f0CcySsSt9qJPzzP8AxKp/ug9+9cNaQJNOWldVRRySetVpGYyMzNznn3q7aCBSC2JG64Jwo+te9CHso2R8zKt7arzPbsb9pMm9XjUmNexHFax1rU9my38mAZx0/wAisaK4jdVCLuAPLAYX8PWrtrIEnVmUMveuCpTjJ3krn2OAx9SCUKc+VPsbGjeHR4l1ZE1zWbm3tSDvljTdt44wuea0dS+BOtyoZ/CurafrsZBIiSURTL9Vfqfoap2+vXVrGscNuGQchSy80ybx3q9qd8GlhSOjB+n5Vwxljoz/AHSVj6HFYXh6vQ/2qrL2nfV6mJc/CP4kQko/g3VgQcHEJIP41zWreHdY0GYQ6vZvZy5x5cjDcPwB4rpdV+JHjW6XyZNTu7WIjHlo7LkVx9zPNcymSV2kcnJZjk5r2cPKs43q2+R+aZjTwVObjh5SfqrECwyyOqRozsxwqqMkn6V22mfBr4r6vbLcab8O/ElzE43K6WEmCPUZFcbFM8EyyxyOsikFWU4IPqK9y+Hf7Wnxm8BiCyXxRPq2lxkD7JqWJcL6Kx5FbyclG8Vc82MU3a55tq/wr+JOgqW1jwJ4hs1AyWlsZMD6kCuTaGRXKshDDgg8EfhX6lfDP9qTTvF3hhdT1C2FxbKNl8kQBkt/9+P+JfcdcV2+tfCj4CfG/wALpqT6Bo99HPnbqOmgQTI3fleh9iK8yGa023GejR2YjL61FKbV4vZo/Hwo3pTcH0r7D+Nn7DXibwdZz+IPhrfSeJtKTc8mnuNt5CB3UDiUD2wfY18hz2s8M8kUsTxyRkq0bgqykdQQecivRp1oVVeDOKzK9FKQR1pK0EFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAOAzitfw/4c1fxP4ks9D0Kylvr+8lEMMES5Lsf6dyewFZMf3gcivavhj8UfDPww8KXFxpelXd94ovVMct2QsawR9PLjbk4PVj14wKyr1Jwg3BXfY3w9JVJpSdl3Pqb4R+AvAH7PGmLqeoJZeI/G7oPtN4zhbbT8/wDLONj39WHpjpXq/i39pTRfDfw8m1h7SRdTIMcVqrBwznhdpHXJ7fnX5xeIfGHjX4haioupXt7TfuWCIlY0+p6t0712Wl+LPM8V6RN41jurix0S2Bt7WFN/2qYcBj24GPyr5zEYavUmpVJ69l+R9fhcvw0qd40pWuvefX/gHtr3monT774sfEe4a61cQNcRW0hyljGR8kSD+8cjJ98dq+M/FPiTUfFXii81vVZWee4kLYznaOyj2A4r034r/FzxF4m0hNJhsv7L0aVyfK3bpJypHLHt16CvF3fc2eOnSu/KMHOkpVq3xS28kcHEONpuUcLQvyx/EHbIGDUZpSemKb3r2j5gkVCV3ZGKXZg4Jx7Gp7RozJGJvmTcNyjgkd+a6r4heB7nwV4tewZmltZo47m2mx9+KRA6/jg4/Cs+dJ8rN4Yec4OpFXS3PvT4bX01j/wTQ0l7FS93Jp1xBAFGSZHuHVR/30a+S/jXD/whXj3T7Hw/IEXRrZLIP97dIF/eMfXLFq+ivgB4zsrv9k3wzoP26AXOmXN3NNDnLiOFzKpx6FnAr5k8fySeJPGohL75ru4yG6/fbNfMUJOnjJp7Xf3H22VZZ9YyyrW66JerM/4WaXqHjz47+H9I1S5lmDXazzFuQEQ7249OK+h742/gez1zVY1xrWtzuqDPMcGTj865/wCBvhqDQfFXinx/exJHa2KmxtC3GX2jeR+HH1Ncl478U3+ta6wgRpb+8fZDCg5UE4CgVyZjWeLrqjT+FLU+w4UyqOBpVsTjfhi/m2tkjjfHGuvLZtpdi5Ykb55V6KPT865jwrpGp6/J/ZOmIM8vNcScJCndmPb+td5q3hKeOC28JWDRy6jcOG1C76qmOSoP91f1NbTNpHhTw0NC0hQEwWurnOGuG65Y/wB30Fd0MXTw9BU6SvJ/1cnGZPjM5zSWKxb5KaWvkuy8+5w+mfDceJfGraPpVx5OnWg33+qT/Kkajq349AOpr0HVde0Lw/4cHhjwcNmnIcFzjzbl+nmSY689BnArnLDTPE+ueHLi405Dp+gGXm6myouJDxhQOZD9eBT9D+FXizXtbNvZ3JNljL3c8ZiAz1wTmliKsalo1p2S6GeWYRYKc8XhaHPdtKWll6J/meaeJLz7XrWwtiNCBnGcnPJ969w0K78a+JPDNjoPgHSTo2gWUARtY1IbM8fM31JJ6Zro7L4VfD7wIItY8UTjxBqagGGzA2wKfp1b6nj2qj4o8cX+q2xhmaO1sl4jtIAEQAdM4rDE5pSnGNOlHmt32JyvgrG42vUxuLlyQf32OQ13QvB/hS2luWvpfEGpkZl1G9GI93pEhPI92/KvNfDlxaXfj0ajfyxoikum7hS3YelWfGOoz30XmO4S3V9sYYcyH1x6VV0c29n4dlmmERMmXO8dR0AFevhKc1S5qju2fL8SYrDLERwmDjalT1v1b8zptbvF1XxXDbo6vb2PLdw0h/wGK4LxPqjalr8jZ/dQgQxgei8Z/E5NX7XWLax0Ro0dnuZQzNgdCf8A61c2sMk5GxS7HoByTXfQpKDv2PlMVXdSPLHqR7SSB3NPRmjl+6pweAwzivRPCvwS8a+JljuDaJplm2D9oviY8j2Xqa9Y0f4N/DbwkBN4o1KbXL1R/qIzsjB+gyT+JrnxOa4ehpKV2ellfCmZZi17Gk7d3ofOdtHrWo3Ahsobm5cdEhjLEfgBXb6T8GfiLqaC4vLMaRbEZ+0apMLdD9M8k+wFe7XHjvSPDmnm28N6LYaNEgyrJEpf/wDX9TXiHjj4palrU0kNtdzOrHDTO+cj0A6CuGhmVbFz5aNOy7s+nxvCGHyaj7bM6/vfyrc5fxLoFj4dnNmniCLU7xWxJ9kVhGntubBJ+gxV3whohubyO5vH/d/eCOeorK0uxa4n+23QLDOQD3rrbGzv7kObSSBdv8LZrsxc5RpuF9Tz8gwMKuMVb2blFbR6s9eOp+FvEGlw6R4t8MWlzbRKI47i2HlyxqOnzd64bxV8CIriyk1T4f6qNShALNYTfLOg9F7N9ODXK3Wt+INCkInst0X99CSKv6R8Vvsd1HKYZ4HB++jcZ+leNQo43DvnovmR9vmtThvMP3OKi6FXzVjzG90+6sLp7W7t5YZo22skilSp9DVdAR1wK+i7zxD8P/inpS6drkkdjrGNsGpRptIPYOO4rxTxb4Q1Xwlq5s9RjUoRvhuIm3xzp2ZWHUV7+ExirLlqR5ZH5bnGRywMuenNVKb2ad/vNX4XeOL7wJ46tdVgdjaOwiu4QeJIiefxHUH2r7Ke+1n4aX8fxD8BSySaVOFm1XSk/wBVNGyg+dGOzAHkd+a+Al+VTkHr2r6N+GXx61TTvB8Oh+JNAl1TTbZPsq3Vq371UOeGU8Nx05FebnWCnKUa1Jardd0dWQ4yMoSwlbVPbyZ9vRftAeH7j4dp4ks9hLxhy0j7YkXHLFuePbrXg3xZ+FHgn9oLRJfFvgNLPSfHAjMptoHAttXAHYj7snHU9cc+tfNaeJrm6t9b8E6A1wuhX9x50ck4KvBGTlkxyPTPOOKi0Txh4t+FOqpJp1y15pm/cIXOBn1U9VP0rjwmGqYadqc9d7d1/md2IyqnPDuvGm+RaOS6P07HlmpaXfaXqtzpuoW0trdW8jRywTIVdGU4IIPQ1RK4OCa9u+M3xK8E/FKwsvEEOlX2neLI/wB3eTGNTHepj5WkII/eDpuAGR16V4m4G7jNfT0pucbtWPi6sFCVk7oZRQeDRWhmFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFACqAWAPSn7VweT+VMX7wqZBufBPBPXFAxqAbxjJr0Dwd4TaYLqmpR4i+9FG3G7t+VP8ABfgkSRprusIRag/6PC4wZz6kf3B39eldvcXCgCNQAf7i/wAI9PavDzLMeX9zSep+o8F8Jc7WY42Pur4Yvr5la6eLcNiIgXnIAAArFi1KC+Z2gbckbYz6n1rH8Xa+LeN9NtW/eN/rGB6D0qr4TY/2fIzc7pBkfhWVHCSVLnm9T0s44jpzxv1XDpcq3ttfsUfHEv8AxNoLc9UiDMfc81yhOetdJ44bd4xuBngKoH/fIrmzXu0VaCPyvNKjqYqpJ9wJzSDrRTjWh55Kg2gMfwr6s+KHhmLV/hl4Ke5jH2uXRYhv75C/Ln8MV4f8MPAsvjmTXLe3geaWx083KKgyc71Xj86+tvjJpsem2GgacgG2xtFteOgKoq/zBr5vPcYqLgov3j9G8PMFDE4yVKsrwkmmfPfwSmfQLzxnHM5SQ6abaPPQMZBnH4Cl0bR7vUvjnp0LKdjMZIwfYdfwpsJTSdUKsozPId56Z571v6VfHS/G8V8hBlgtpCjfUEf1rgr4qUqkqlt4n6PgOGqeFwMcNGXvRqKTXz0Ow8d+J9O8N+Bo/C2lS74o3eS5cf8ALWRmzt/x+lcR4RgOnTP4ku0EmoTA+QrDPlKe/wBaxJGOu+JN1yxFpanLZP3m6/nV7Wru4h062Yr5PnjfGh4Pl9ifr1rkjRcIci+KW56tL6upurVf7uDbS/mfV+nYsX+sOkkphKh2OZJR3Oc9fSt34VfDofE3XZtU1eSSDwzp7brhz8pu36+WD/d9SO1ZHhb4Z+I/HGs2kEsclho7Hzbi6mypKD0Hqewr0zxZ410jw/4Zg8J+ECLXSrPhpRw0r9Cff2qqs1h4clHWb/A8vF1cVndZ0ILlpLVvyNTxZ4w0HT9Rj07SdHimis+LdGAWKHsNqjv7muK1Hx7r9x8v2yO1jUcJCoUD3ryTVvH269eCBwF53ysc4/xNc5e+MsoQgllbPDO2Bj3qsPklees+oVeLsiyuHsaS53HS/wDkenXmvRSu8j3L3M3OWZiTz1yTXK6tq0bM32mVcDoi9RXJWWp6xqj4gKQxd2x0rrNI0eKRSuwtn78rjJJr0VgaeDXPM85cTYvP5KhhVaL26I4a9XUNd1TFtbSMo4QbTwK3bHwFqEyLLrNx9khA4UnJb6CvS4xbaXZZjjCdgFHLGuY1xNf1iJora2EKt/E7Y49qulmk6z5ILlXc5MVwLhsDCWJxkpVqv8qWnzOGutHtLjVvs+mCQW0XDzOeWP0r1XwRB4a8LqlzHp0Go6oQBG0wJVD9PWvLJrvUdBu/7PCW0kg6hDvyffFdfp2oTQxiRVVZWUZ/2eOcf410ZjCrKCinoeNwvLL6WJnOrTTkt01ovJHp+q+LdWu4CLu9EMXTy4vlH09a47VfEkVpbNKJBGO7tyW+g/xrldX8VQWgI803E3ZQen1rgdR1e81G5Mk8nBPCjoK4cDkrm+aqfR8Q+IlHB0/q+BjZ/kamv+KLrVLhkjd1hz0J6+5rBik2zL8oI/2ulRjaTzwKu28tlG37yDPuTX08KcaUeWKPxTE4yvjqrrV5Xb7nS6fvEYka4SUdAsYwBW5YXZtbpWO7YRhsHmuZsp4FbfblST1GcfpW7ayRiVWlGVJwQehH4V52KgnF3Ps8jxPs5w5JWa+473TLlUu47qIRThD80cqBlYdwQfWrXiP4TaL400OXW/AUaWWqqC0+lFvkc9/Lz90+3T6Vx+650nbdxB5rMj5tpyyD39RXW+HvEn2e7ivtJvcTLgkKc8ehFfPylXwsvaUXdH6ji8Hgc+ovDYtKNZd/0Z4Fd21zpd9LbXUUsFxGxRo3BVlI4NWm8R6pNpH9l3k5uLUHciS8+WcYyp6jivoz4h+BNM+KHhWXxT4eVIPEtombq0HS6QDt/tenrjHvXzBcRNDI0bghlOCp6ivqMFi6eLp81tVufhmeZTislxEsPO/L0fRiGQkcLiu7+H1w81rqtq3IWNZgPocGuA6AEV3HwyBfXtQj7HT5SR9CDW2LjzUmjiyeu6WMpzXc6ldUs4dTSxkbZJMoZXGBntg/lWu0EFzGIZ4VkQj7rAGvM/FzvFq9s6HDLECP++jXW+EvECarZfZrggXEYxwfvj1+tfP4vByhTVanufr3D3ElHE4qpl2KSs9uzOc8YeD5dMzqmnb5dOc4ORloW/ut/Q1xhTL4PXOK+gIZV+aKSNZ4nUpJDIMq6+hHp+vpXnnjjwN/YxXWtFMk+jTNjJGWtn7o/wDRu4969DLcyVZezqbny/GfBksDJ4zBq9N7rt/wDz6QYkK+lNqSQfvTjOfemc17B+aCUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAU7A9KbUg+97e1ACIuXGK9N8BfD+O6s/+Em8QxMmmIf8AR4Dw1247D0T1P4U74bfDiPW1PibxCJIdCtmyQvDXTjpGntnqewr0TX9ZieN7mdY7azgTZFBGMJCi8BVHSvDzLMuT9zR1bP03gvg/61fMMbpSjrr1M3W9ZW0ie6kCbnAWGFRhcdAqjsBXI6trLaRpDStJm7lzj3J/oKzV1Z9a1mfVbk+XaWoOxc8DsK5HV9Sl1PUGmdvlHCL6CoweA1XPvuz0+IeLk6Uvq+i+GC8ur/yKdzNLcTGWUEsxySe9dN4VmAs5oyQCGDCuVZ2ZRkcDvWz4alxevEf4k/rXsVo/u2fmOX13HEqc3uS+NEZfFkrsOJI0cEdwVFc4etdn41tmksdL1QLlXja3Y/7SHIz+BH5Vxrdf1q6L5oJmGNi41pX9RtO703vS960RyHv37LfjWx8E+N9eu7qSNZZ9IkWBZTgSSKwbb+le9W3iGz+IGjM+oCOSTOZ4jyyt/eBr4PimePaYztI5zXpfgjxtq2m+XJcNcJEW8pLoZClgPuE181nmVTr/AL6D1P0rgXPMJhZ/V6/uyb0l2Ox+LOh/2Bco1jcLMI2EpBHzKpPAPrXM3euKohuFkUS+XsAzycirfjfXF1PRZfLkdztLFn7msnw/4Ptrvw/danql0/2xV3RIGwFwM5rLB04xwydfdH12cYnEzzSVHAvnvFNu+mnVHR+ENMbxF4x0jwhbzBZL2TzLqVediY3MfrgGvY73TPCSfF65utdERtdMhihtbMD92HC4G712gdPXFeY/AvVNH8PeKtb1rU42e6VRbQEdYweXb8QMfjU2veLbK58Q3lyuXkmlZwnsfX3rz8eput7Okum/qelw/Tji6Mq+Ply09VH5M7/xP8RZJrG4trJltrUsy+YgwSvoPTPrXzx4v8VvdM1vavx91Mdfr+XFL4p8WvKDawyZc8Hb0UegrqPg38IbLxjq1v4g8Z+ItO0Pw9E++QXM6iW5A/hVc8A+prswuDp4Ci8Xint82/kfMcW8W05J5ZlmkXu+pY+D/wCzt4h+JCprF9HcWulFsgL8sk/0z91f9o/hXJ/GbwdYeC/i9d+FdNgCR2kcSMivuO4jJyfXmvt7xL+0x8KPhp4JOg+EZo9avbeDyYLeyX5HYcKGccAetfGUdnrXjTx3f+L/ABESbm+na4kGMBcngewHAArgyXN8wxNeri8ZD2dJK0Yvr5/cfGYLJp5jUhhcNTu76yM/RNDuGEMU7+QrAFY0HUeprsrXSLaxkHlmR++GbA+tXLPTlgmM0qDzM4A/uijUXiEe2SOUqOu3ilisc8RUsnof0HkfDdDKaHNJXku5T1PV7OygLSPG7Kcewrz/AFzxvPLG0NqzZ5G4dPwrqLkWEilltTnOTuORiuY1e88NpGVubNHlXp5XGfqa9PLaFJPWN2fH8Y5rjalNqFeMI/11Ocs7i1t2N3NL5lweQAOanlv9Zv8AMdpC6IeMqOT+NUbeGO81dPsSiBSeN7ZxXfwRrAEUgOFADYG3dXt4ioqXvWuz8tyrDzxqcHPlgnq118+5ieG/htrPiS88k3draDG5pLhsAV3Vv8A9KRd2peOrFPaGIn+ZoTX3SERw2sUagY4zgVQvfF8VshaW8iB/uphjXjyxWPqStTSSPu4cNcNYempYiq27am4nwU+H8aEzeNbyQjqI7ZR/Wqd98NPhfp8ZeTxDq0gHfbGorgtT8eXMreXaB/Z5Dk/l0rmZ9S1DUbj9/clv95uK66WFx05XqVbI+ezDMeG8P7uDw7qPz2N3X4fB1hK0WgS6lO/aSVlCg/QDmodH+2Eie5uJI4M9COT/APWpum2VvnzmKTOO/pXR6bbrNc+RIMiRCv4111JKEeVu/meRgMLLE11OKUb7RX6nSaJdRbTbyFdr9MjIPt9KxPEXhbUbOWXWfD4l2xjzJIoskoB3+lUreaTRtXTTL12RDzDMeBg+teoeFdZfT9WgupFV1A2OGAIdDww/EV4VaUsJP20dYvc/VsJRo57gpYSp7tant3TOL8DfFO40vV7druQwzhhiZOjD/aH9at/GfwnYXttH8RfDVuosLtwl9BF0gnPOeP4W559ayfjR4Lg8M+KItc0SALo2qKZYdo+WN/4k9vWsPwd4+k0eyvtC1eJrvRdRhMFxCTyueVdf9pTyPxr1MPho3jisNs90fmmZZtVqU5ZZmqvOHwy6nDugBwO9d/8ACyIrfa7eY+WDTHXPuzKB/WuGvBHHdusL+YgYhG/vDsa9L8CQf2d8MNV1Aq3najcJaR+6J8zH8yK9PEy/ds+Ry6D+sryOQ8YybtbiHpCo/U1j6dezWF9HdQOUZGzxVrxJMs/iGdgchSF/IVlZOeDiqpxXs1Fk4jESWJdWD1TPYbTVxqGmR6jaY81BuePPp1FdTomr2727SeSl1YXK7J7WTlZE7qff0PUV4l4Z1yXStUQMSbd/ldT0wa6631UeHfEvlFi2nXZEikdEz3FfP4rLnGT5N90fseRcX0sTSj9bV4P3Z+T6P0fUj+Ivw4Hh9Y9f0N3u9Cuj8j9Wt2xny3+nQHvivOCoB54Ga+m9F1S1iimstShS90m8TZcwHlXU9CPf0PXvXlPxL+Gtx4RvV1LTna70K7O62ul5299je4/WuvLMzVX9zV0l+Z8pxnwdLLpvF4Rc1GX4f8A81NFKQaSvbPzgKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACn4GAdtMp4GRQCFCjrivQvhr8O5fGWtme9DW2i2mHu7k8cf3V9SayPAvgq/8ceJodLsl8uPhppyOI0zyxr6D1W403R9Fh8I+HR5enWy4kYdZmHUkjrz/nFeRmmZLDR9nD4mfe8FcJTziuqtVWpLfzKes6pBOIdO0uIW2kWaeXbwDgAD+I+5rxfxx4lOo3a6bZOfIQ4bb/Ea6Txp4iGn6e1vA/7+UbTg8j3ryy3kCStO+4uo3An1riynBO7xFTdn1fHnENOhCOTYJ2gvif6Gjqd4LbS4tLt34GHlI7tj+lYe9sYyallfzZHkJOTzzUHfrX0MI8qsfkOKryrzUntshSTjHNWtNufs2pRyHlc4I9RVVlZQCRjI4pBkEEdRVNXVjCDcJJnpFzD/AGr4TvNPwDJGftkIHcgfMP8Avn+VecsMHkV2vh7UysUE6N+8ibDKejDHQ/WsjxTpUVlqX2qzU/Y7n95Hx9w90PuDXLQlytwPYzGn7WEcRDruc/gYHGKDwelP444/SvofVv2X9RPwY8PeO/D2pNdvfWMdze2MsR8yDcT8yBeWXAyRjP1rWviKVBJ1Ha55lHDzrNqmr2PntMFcACvpX4CQT3/wp1nw14m+GOr+JPD19K1xaXtjFh4rhV24Rz06dexq74E/Zh8J3Mmn6p4o+I+mX9rMQ4s9HYsZB3RnIyhHQ8ZzxX0X4n8T6R4a8CxaB4YvYtAsLNRDDHbRBsL6Kvr3J65Jr57OM1oSj9XV279NLfM+nyThrGYqcXZxv5HzfY/Brw34ajS7+IV14jvIWTzBpthbMEhLchHn7sMgHHcVi+JNK8EwWbT+GLnWNMZOGiunMqMPfI4rd1zxF4j1LW0sLDUdU1y+nbZb2wZjJISf7meK0dZ+CviSz8Jy6v418cWejXxVjDpkS+eSccKxzyfXANcFLEVajU6s0kfpMsrwWUpYZXq130V9PV/ofP8Ae6jNot21zpt+Jo7j5pAO5rIfXtTu2eOIrCZPvEcE/UmultdHj1W4m028tFS4t22l4PlBrYTwVHHCoMVvI2P41Gfzr3JYyhQdp7nzUeH82zFOWGlalfbXR9TzoaLqsqeasBkzzlWyauadaQxsy6jHMsmf4wQPxr0iw8PGNCDtgGcbVFaD6VZpGWnbenfeK56mcw+Gx6uD8NqytXcrPzM/QZYIIIzbaRZxgYy4TO73yea6U6mJAFhjQYOdiDFUobfdBuJEFuo+83yjHtWReeLvDukybFczydyOleLUhPFSvGLZ+j4WrhckpL6xUjFLra33Gnd6rqcIJWxYIOckZrGuPFAki8q5uvLDcFW4FZN38SLORyEjfaeMbRxWJfeJ9Mu4f+PWR2PUNgg/4V6OFyySs5wsfIZ3xlh5X+qYrm9Tfl17SIVJa7jbHZec1mXmt+F72PbLprzv/eRdpripwk1wzW0TqhOdp5xXQaDlQY5IlRsfeA5r1vqdOkudNn5++JMXmEnQnGKT62v+Zlvpt3cXbPp9pKsJPyBsZH1rYtrPxt5AhtLS8cDtGm810dj5CSq9wjuq+ldjpfio6XIGsHlhP0FceIzScHaMLnt5PwdQxEJVJYlwb6I8bv7LxXbq39oWmpQpnkyRMoP6ViSCTd827P0r6otfipfrGI7gQXKAciaPNR3niLwRrsBTW/COkzM//LRYgsg9wwwRUU88cfjpNehOM8Oa8neliVL1Z8tqGZvmNXoLW1mUbHYSf7XevZtT8DfC3UCXsrm/0p+wRhIn5Mc/rXn3iHwhpmlgy6X4tsb1AeFfMcn5dP1r1aGYUsSrQun5nyWP4WxuWLmrJNeTTIrQeZbqu1Y2Hynjp71p6RcNJIrkFXjkwwHX6/lmuSs9YkhIjuF8xOmR1xWpLqZtdXgv40fypVAcFcbj6iorUW049zpyvMKdKUanRNX8j0bxjoaax8KJNYgXN3pkikgDkxE4J/DINcZ4T8WXGmtHa6kWazf7rsOV+lem+EdQttT8J6xYl98d1YSp/uttPX6c15VpNvFcQJZXKB0dC8fHcHnr7V5eDaqUJ0a62Z9pnbrYbM6OY4CdueKfk2u57xBp9r47+GOp+E7lkeYxm706UnOyRff3zj8TXyzdQTWd1JbTIUlicowPZgcEV9XeFPDY0T4Z6P4q0/UzORcmAwOADG2SfLz3yAcfgO9eK/HDQotJ+IjX9nD5dpqca3ceBxk/eA/H17mlkdZU6s8P9m90eZx9hoY2lTzSmrSek12Z5zDFLdXMVtGpd2YBQOpJIFeqayY9E0ax0FGAj0+EtKQeDM/LflwPwrnfAOmR29xJ4nvVBitP+PaNhnzZu34L1/KofFd84tTEz7p5nJcnvznPv1r26z9pNQXQ+GwVP2FCVeXXY4+4mea6kmc5LsWzUZJPelIJIHrTWRkkKnqK7FpoeHK7dx6uwPB+ldDFfHU/D32CQ/vrcFoie69xXPIjEg4zmp7aRobkSAsuD2rOaUjswmJlRbT2ejPR/AvidpFj0i+lyyjETk9B0xXrug6hp93p0/hjxBGJ9JvBsZWP+qbsyntXy+1yYL8XNuxU7t4I4x3r2Pwx4gTWNLjZyPOUYYZr5rN8G6b+sUj9n4H4ipZjh3k+Pd7bN9V2OG+I/wAO73wH4ja2cNNYTZe2uuzrngZ9R3riCo9q+tII9P8AG3hJvBniEjcy5s7k/eifGR/jjvXzX4t8Laj4R8RXGj6nDsliPDDo69mHqDXpZXmKxMOWXxI+A4w4Vnk+Icqa/dvY5yiiivXPigooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACgUUAZoAUVqaNpF7rmtW2laZbtPc3DBERe5P+etZyIxYKBya+lvhN4WtvAngr/hM9XhU6teRkWcT8NGhHB+rdfpXHjsZHC03N79D3eH8lq5tio0ILTqbVrpFl8NPBCeHNPZH1W5UPeXK9QT159B0H59a43Ub9bKzeSRsfKWY+g9fxrT1G/lnnlvryVnldtzE9z2H09q8s8b6zJJKNPichm5l56ei18nhKE8bX559T96zjH0OGMq9jRVpWsctruqSapq0ly7Egn5c9h2rNDO4AAqRULBpOSq9TirelwCWYzSgiNOfxr7NKMIpLofzxN1cZXc5vWWrK11EII0jwMkZbjpUEYzKq4qa6lae4d27mn6dF5t8vHQ5P0qua0WzL2anXUY7FjVIBCtso6+Xk/Ws3PY4rY10/wCmRAkY2Vd0r4f+Ldb0Z9W0nQru6s1JVpYlyARzUKrCEFKo7HTjMNOWIlToxvbsZGmXf2S6yWIjbhh7V1MssdxpklnP80L/ADq391vUe+K5a50rULHIu7aSHnBEg2nI+tXdMmeXZavew26g8O5JrOpFSamjbBVZU08PURnTQNBcPBKo46Ed6+4fAnxchi8CeH7VwWtYNNgiQgZ2soKsD36ivm34ceFtB1340eGtJ1fVobqCe9QSwqhIdRzt/E8fjXrHxentPD3xr1C40iDytKmKs8EK7Ut5MANtA4CnA49RXhZ5y4iCpL4t0fZ8EYGFPGT+sRvT2b7eZ2fibQvD3iLUW8Q+GtVtdJ1aXmWPPlx3BH8RIxtb1bv3zVO1+GOqarbpeeIPGNlbxEEqbST7TI30J4FcNPqLXtopXy9h+cMvf3qew8R3Njoos7eVUDAnPcGvlnOru90ftS4flSpKGGrcsX+XqeqRa94I+FWjTQeErFZtYmXbLqFx+8lb6seg/wBkcV4TrfxEfXvF5+1XzXZGTLLI24KPQen4Vz3ibWL/AFHV10PT5iGk/wBa/Xg9yafp3hXTbBd7hp5epZ+hP0r1aWFhTh7bEu8nsfN0IVI4t4fKoJuL9+cuvkv1Lmk26x3d3qCrgXTll3dcdq1wygZzxnpUB4Krt5QYqURs7KThQRyDXJWqOrLmZ9zl2FWEpezS/wCHe48Nnoc56d6qaprWj6Fbm6vQJpyMCInI/Ki6u5LRJoNMsLi9vMbikMbN5eSANx6KORXT+HdA8KeCLq21n4p3htdSv7We5tFli+T92DtjOR8pYjAPc967cLg+Z801p27nyHFXGNLAU3Qw7Tqd+kf8ziNR0jVr7wwPFniq5uNJ0OSaOGMRLln3dD9MZ968o16TTB4gu/7HLtYiXbC8h3FlHc59a1df+Ivi3X/DUfhzVtcubzTILg3EMEx3eW2COCecYPSuXgUy3AQDcSeBX1mDw7oRvJ/8Mfz9mma1syq3m7ts39F0WG506fULrIjUHaB3Namg6SsFr5kkKvJMeAVBwO2K2odFmt9DtLPYf35A4HT1ro2sIdMWOAfNIF+Y+hrycTmTV0nv+R+lZNwcnyTlG3KtfVnLX3ho3cBaKEQS/wB4fLn8K5W5t9c0W6QTKUDfdZgMGvVMg4wuSDWfrD3a6c8eoafHd2Lc74j8ye+KywmYTlLlkro9LPuEMKqPt6TcZrqlp8zl1vNaigDtYRTjH/LNv6VRn8W3ds/lyaeqMOxJpdM1e2hu3s5JGWPP7t34I9q6S2tdI1BTDfpvVjncDn/9VehVdOm7zhofJYGGKxa9nhMRyzXfY5FvGGqMdyxRRr6haqXHinWJVKG5ZV9BgV0WufD9kha70aUXUWM+WD8y1w7I1tcFZojlTyrCunD/AFaqr00eDnLznAVPZ4ucrdH0fzHS6lezH95cyt7FjUeHaZVYE5PeprqCMKtxbHMbfwnqp9DWvbWSzafbNj5sjB9s10zcYK9jwqUK2JnaUrjrTT4Yr94mXewXcpatXxbbyeTYWsKD93biUhRjr/8AqrMvbo2erWs+DtK4bjqM11FlIuu+IVnRWMe1YUDDsBz+tcVWTjNVX8KPrcBQpVsPUwUPjk0vluQ+DdbGyRIyY5vJaN1HRwVIzj8alWze18H2GqBSr28pRvcMa4w+dpniqRIGKGOUr+temztFP8Or2N2wYh5g9zkVyYqKpTjOO07Ht5HU+u4apRr/ABUU7fev8j0LwTejWvhX4i8JPvMjW7XNrgkFJUwysMdMEA15d458S2vjL4WaFfTMBq2m3L2V2h4JVhuD/iQfx+tdp8LNRWDxLpxGCtyoVv8AgQ2n+deNeJtMlt/FetQwZ2w3jqUHcBjg1hlkEq84vo7r5k8XuccLRq0/hqR1Xp1Oljmhi0iDYTHbRRggdOMcnHqT/KuA1W9a+1J5yeOijPQVbv8AV5JNIgslJGF+c+voKxjya9yhRcW5PqfnuPxntIqlHZCx/wCtX61palCsUqsFG11BBx7c1nRj96v1rb1OPdp0bf3RWk5WkkZ4ah7ShUfYxgzA/L26VMI2ktfNU8pwwqtluRV7THAufLf7knBqpaK5z0Epy5X1KPOQc1u+G9XfStSVt5WNjhvT61nXVs1rflG4XPH0qKZHinMY+oNTOMasOV9Tow1Wtga6qw+KLPfdLvvtCx3EUhWQEHcvUGuo8UeHrX4o+BvLBjj8QWS5hc8CQD+E+x6/WvGfBevv5SW0pyydc91r1LStVm069ivbZgWHOOzD0r4nEU6mAr80D+jsFXw3FeV8lTe2vqfON7ZzWd5Na3ERjliYqyMOQQehqmwOOlfQ/wAZPBVjrugr498PwjzFAF9Egyf9/wCo6Gvnt1YEivscHi44mkpR+Z/PWeZPVyvFSoVF6ehFRS4pMV1HjBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRQBk0AFPUHANJt56Vr+HdCvfEXiC00jT4t808gQA9BzyT7VM5KKcnsa0aUqs1CCu2eg/BnwLD4g199e1lSujab+8kLdJXHIX39a9S8R63LrWrtKAUgTKwx+gHf607UEsfDPh228G6IwEFsuLmXPMsh6n3rm725aC2JGAzcAV8LmOKli62my0R/SvB+QUsiwKq1fjauzF17VY7S2lmc/JCOP8AabtXj9zdTXl+9w7bpHJJ/Guj8Z6n5t2thFJlU+Z8Hqay9A05ri8M7r+6j6k9z2r6bAYeOGoc73Z+ScU5nVznMvYReiYy4tjbWsFsATNJ8zD61beFodM8hP8AWN2qYxtda9NcEYWL5V+tb2ky+HrC/N54nhnuLaNCVgh6yv2BJ6CtqteyVjkoZfFKdS9orRenc4EwTmFp/JfYpwX2nGfrWlocBknkYAliQoAGSc+lX/FvjGfxJIlvDbQ2GnW4xb2cA2qoz39T71Rsna104TBirFsgitpynKn7ys2eNgqdKGKvF3jHqdfqngF4LAan4h1ix0VNmY4Jm33En0jHI+pxWLonxF8W+FLaSw0LW7iOz3EiM4K+mcHpWHq9zPcXSPLI0jMM5Ykn9arW2l6jeRl7azuJlHUxxswH5VMKMZUuXEO68y8di5PFSlhU0+6G6hf3eo3b3d5O000rF3djkkmqnQ5H6VYns7i3IWaF4z6MMVCkcjuI0UlicAAcmuqLjy+7seNUVRy9+9zovA2uf8I98QNG1xyStneJM3sARmvo/wCIdt9r8Z38wJlguwtzE/OJI3UFW+mD+dfLt7pd7pUkdvqED20kiCQK/XaSRyPwruh8Sr24+HNno1zPtvtNHlW1yuQzwZyI2I67cnHscV4+a4CWIcalJ6o+94H4kpZPWqQxUbxkjp9Knl0qd9Kut3lMS8BPUdyKlmuzHZk7skZ59h1NVho3ia78HWuqRpDqyTxLNEUG2VPXB6NyCMdeKxLjVFuNBug58q4jUrLG3DKTx0615LwqlUvvrZn6NhuKaLw0qUJNJRbinuk9l5+RN4RtZL6+n1NwxaR22k9AvpW8dWgN29nplhcapOh+b7OhYD8e1a/hD4c+MPFGi2+k6Jpl3Z2z2yzPeNDkyEr/AAjrt68mvaP2ZPhToXjL4XXMjXsiXdpNNbTrEQCtwrEHf6joR7UsUoWlXlrbRI8VcVLK8PTwuGklJq8pPXV9l+p4Cl3r7XPkxeD7wSY3YbA4zjufcVojQPH2oadqd4NEXS7TT4ZZLq5uWyYvLQsRx0PHA9SK2/H3j7XvhD8YdKubewtL6OO3K3FjfRbklBf5lIPQ5Awa8h1z4ieMvFPjbxRrWjyXthD4ilke7sbR2MbI5+43qB05rrwmDjWpqqopJrufP4/jbNOeWHVVy9Fb8j6NspPANx+wT4m8VeFtZz4gtoUhvrcMUlgeR1BLL3zzhulfJ3iXxp4k8VwafD4h1a41D+zofs1sZ23Mkec7c9Tz61HbLrumyXWkRyT2YvY/KuISxAlQHdhh35GazrKza5vdjDaoBZifQCvaw2Hp0E3HqfB4mrisTO1W92U8EnOK6bwLoz6t4wghEZZIQZ5fQIvJ/wA+9bnwp8K+GvFHxa03RPFN7Na6bcrIWMBAZmVCyrz0yRjNe1w6LoNjoWr+JtG02CzsrqZNJ0oJ1MEWWlkPdizAZPqK5syx8aNOUUtWj2+E8lnjczowa0Ulc55o0WUTOMbRgD0H/wCqseWczzvKR97kH26Va1e7EFqyFwGAPU46d65CPxJZ2Vk9xdTZZyfKiU5baO59K+ZwuFqVoOS1Z/QOdZ3hMDVjRqSUVqdLiQITGm5scAnGa53V/EWu6SQz6KvkHgPyw/Eg1zl948v5WaOzRIYz04yfzrCudU1PUFIlnllH93JIr3MHlcoPmqo/MeIeO6FWDpYCpJP0VhNT1Bb69aVLdIN3LKnQ0W93qFuokhecA9MA4NVTbThN7RlB/ePFbthrV/Z+FprG0tydzfNPtzsU9QK9mcUlax+Xxr1ZVHV5mn5DtP8AGms6e+UkBHvTda12HXB501jFFc4+aSMbSx9xXY+GPCWn6t4Xt7xNjSEESCRckP3FdLZfB2fVcrZWMU+P4sFRXlTxuFozd1Zo+gTzPF4dUpVHKL2vqeFo7hCh+6Tkius0mMyaVAMdQB+tWfiH4Nbwl4nh0YQoLsQiSaGN/M255GcdOKi8KMZrNEOT5cn+RXZXrRlQ9pHY5cjwz+vKhNeRX8Ywi1lsUUcqn9a7bwfEss0cxwDsBxjucVyHjyRP7Ts4gQWSP5gO3Ndn4ZuEs9KfU5dqRpEHBJ44HSvOxcpPCRS3Z95ktKlDPq7duWCv9yPNPEeF8cXig4HnkZ/Guoa8YfD+/wAk7gyr+prhr6aS51Oa7c7meQtn8c1sSamT4antwpP2gqx9ivWvRq0OaME+lj43L80VKtipJ/Hzfjc674W6sW1y2gd/nilUrzzgmuc8Vag8fxL1qQHMb3cm4f8AAjVbwXffYPGFnN91c7T/ADrM1m8W81++vAR++lZx+JJqKWG5cTOXRpBjc4lWymhTb96nJ/doQX8GJBMnMbZINUejVo2UolU20xG1vu+xqncQvFcMjKcg4rvi2vdZ8zXipL2keoQ/61fqK6SZBLZlR/dBrm4gRMM+tdRAAZAj8ZSsMS9Uz18lipRnB9TlH++c1LaqWuFC4B6in38Xk6hLHjoaihbZOjHoDXRvE8Xl9nWs+jN7UYzeack0YJdACf61Xlh+1aMs6H95F8rAdcVq2karAQfmRzkA9s02wtzBrEtuyfupQTzXFGry3XY+qqYD2soyf29PR9GYOmXr6fqKTIT8p7+leyaBqMdzbIit8rjchJ6e1eO6pYmx1BomHy9QfUV03g7Uz/x6mQbkO5P61zZnhliKXPHc9TgrOamU494eq9D3bwzriafcNaXuHsbj93KrcjnjOK8X+LHgGXwd4oMlopbSrzMltIvIX1TPqM16JaSCa3SYHqOg65rqG0608e+A7rwjesq3sMfm2MzdQwGQP6fj7V89l2MeErcr+F7n6hxtw7TzfBe3pL34q6fc+T8ENgfnTeav6rp1xpWrXOn3kLQ3EDmN426qR2qiQQp+tfcJpq6P5tqQcJOEt0MooopkBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFKPakp4U44707ACqS3A5r6G+E3h9fCXgKXxjexqNR1AeXYK/VEHV8e/8ASvKfh14VbxZ44tNLJ2W4PmXMpPCRj7xr1/xv4ttre8jtbIYRALext1H3UGFDY7A4rws3xEnbDUt3ufpHAeU0ed5njPght5sSVmeZmdsszEsT6nk1y/iDUxa2008gAWJfkHqa15pJLXTykz75sDLerGvNfGmpeZImnowyDub614+WYPnq2Z+l8bZ5HCZfyx0b6focpPNJd3rStks7Gu3021/s7RArY3bd7n3PSub0Cw+2ayny7o4xuYetdjeLstijAc8/SvocdUSapRPyrhjAylTq46p1ukZtpBstQSPnYZY+5rI8Ry8RW6HpyRXXWtl5ukvLvAbd8q/3vWuZuLH7b4glcjEUR6nvjtWGGqqVRyfQ9DOsLKGDhSprWZzMULu4QA5NdDc6fcppSMIn8pWAZ8fKD6E+taXhzwnrmveIY10zR7y4iJzmKElfbnp1ro/iRbN4Q8LWvhG5kT+05ZReXkUbBhBgYSM4/i5JPp0roqYuM60aUXqz5nDYCOHwtStU6aLzNf4V/DTSvFuonUtavYDbW2Atmko3yn3/ANn/AOsK9v1jXvBHgHSAl3eWVhFGuEtIFBc8dAq5I+pr4/tHvntFNvIyHHVWxVa8t7hITNcsZGJxycmvGxuSSxuITr12oL7KPboZ0sFh+bD0Pef2mdj8Q/ipd+Mbh7Szs4LLTA3yxiNfMb3ZsZJrzyKSSOZJIjtcHIYGnpbySvhIyB71s2vhu+bRp9XNuy2cJC+c42q7noqk9T1NfRUYUcLBUqeyPj6qxONqOtPf0Eezlm0/+2daumTzSfKVvmkmIxyB2HPU/hmsNsbztHy+lXbiG8upEU7pMAKueSB2Fd94k+H1r4P+EmmanrBkGu6pLvjtyCPIhA7j1ORRKvCi4xk9ZbITw06ycorRbs9x/ZM8V6L4l8Oah8KPEIi+17Xn0uSRR67iAfYknHoTXiPxtS80X48eJdPmt1iZLgBQyjKjaMbT6fzrh9IvtU0XWbTWNLu5LW8tZFlhnjbaY2HINeh/EXxXe/GbUtL11fD8/wDwli26WuoGziLRXm3hJgB9xsdR0z0rjWEp0MTKvf3ZLX/M6FXxNSgqVndfkY8nxr+JbTafPb+KLqyuLC1+yQzWg8pjH/dbH3unBNeifsufGHWPhj8TJ7++try88M33GrGKMv5OTkT49VP6Zqh4P/Z41i5C33ioG1ixuFhGczN9T0WvZrHwMNJ0qOw03TY7aNj8tuo5b/ab/A14WacR5dQi8PSSk+tj6XJeD8Vjf3uLnyR89zR/aU8F+F/GPj7wZ4x067hv9E1a4e3+02jgo5dd6/MOnOeDjrWJb+ANJtbNLa2iWCIDhIVwG9PrWLd+HNG0K0llvdau9F0yO5S6mtUnxA0qNuBCHocjt9K8x+Jfx01DXrqbTPDEsljp2SDMPllm/wDiRXk+wxOZ+zp4KTUFe72S/wAz36NShw3TqLGRjKelrat/5Fj4rWfh3TvEGmR6bcxTXtvuNzsYNhe2cV5hp8Sw299MVHJKoT6c1X0eRp7m4yzSO6ZJJ7132mfCf4ma54GtvEOheCtT1PRZ5D/pliqyj5WwysAcqevBr7HD4d4WmqLle3U+YrY6liZfXXHlvfTz2O2+Hup+HH+D48Cad4QgfxlqurpBBrEwDnynXll7rsXf045Heuv+JUtho32DwtYKqWuiwCEY53PgZJ9+KseER4c0/wAU618R9M0e50zTtFsk0fTLO6XlrxlxM2O2Oh9DXlnijW/tEl1e3U5PzGR2bqznr/n0FeFjv9prqnHofdcDYaGDpVczq6JXtfucr4u1ZINNcbv3s3AH90V5tMWyM+9XNV1CXUdQkuJj3wvsKz25xX1GCwyoU0kfmXE2dyzXGSq9NkOhVZJVR22gnGfSrDJPZXXktI8ZyMlT1FVAOOP0rbsXttQs2s72RY51GYZnOAP9kmuqVzwaS5nZbnS6NoNi8omli87GCN5yD9K7nTtDS9C6fHahxN8gjRccH/PWvPPCuv29m/2DUZljUHCSnkDnofavf/A/iT4eeH7Q6trHizTTMFyscbF3HsAB1r5zMp16fwJv0PpsshQq25ml6nmFvb3/AMI/HL6R4ihk/se7IkjnQbwBnhh6kdCK9d1H48+GfD3guWy+HOkX2uXkMO+XUJLdkt4GPV2HJPJ74FcH4o8VaN8VvibYAwy23hTTW5lMZ8y5OeeOoB6ewr2PVdT+GsXw9u/D2gLarDewtC8ccPlnBHfPPH9K83G+zlKlLE026j3S2+Z3UYztVhhp2prbv8jwzyoZPh3feM9RuzqGr6lBJPPdOOVZgRsHpjofUV5voN/FpWjyXcmMl/kX1IqObXLvT/DeoeFWkYx/aMc+gPP5kA1zjOzKFDnaOi+lfS0cI7SUno3p6HjxzX6vVjVpL3krfPuS317Nf3zXM77nZs/St/V9c/4kUGlWrlQEDSY7nHSuXIYEEn3BrofCng/xJ401xdN0DT5LuY/fYcJGP7zMeAPrXZVp04pSlsjkwuPxN6kabbdTfuc62cD0rT0O7gttSVbpN8Eg2OD6H0r2K7/Zm1+DTX8rxJo1zqCruNkjMGJ/ugkY9a8W1DTr3SdXlsL+CS3uIGKSRuOUYVFPE0sTdU3cmtgcVl8oVa8GkybUbWfRtZZVP3W3Ic8EHoayzznnvW3c3cWp+H40kf8A0u1OxWI5eP8A+se3v7ViMOcA1vC73OXFxSlzQfuvVCxkqc5xWrdxC50qO9Xlh8sn9DWUkbNkjAxW5oBWaG409jnzUJHHRhU1dLSNMClUk6Muu3qY8QPnKD1Jz+tb7SbNSt1LYDDBrGWCWO53svyo+CRV7Un8u/hbsADWdRczOzAylQpyk9HdEGtRldSL/wB8A/0qksDPEzjJCnk+lbOvxr5cEo6nrx+NVdK8uSSSBj/rF9O9FOf7tMnGYa+NlT76/fqbWmv5mnRnuvBNW2XbPDPjlG5PtVDRo2hjlt36oela21WBU9+a86tK09D7LARdShFS3VvwKniLT/tGnm5VcvF1x6Vy2nXT2WoRzoSNjAke1eiKokj2OdyEbSDXAatZGw1aWEnjqp65Fb4GopxdOR5vFGClh6sMbS6/meueH75JYV2OGSVQykV0lney2WpQ3MMuyaNtykHGcfzryfwZqbNG1oWw0Z3Kfau9vlubnSzNZkCdBvj56kdR+NfOY7B8uI5e5+vcLZ6sVlfPJX5Vdr8x/wAbPC0Ws6TafEPRrcBJcQ6hGg+4/ZiPfBH5V4PIuM4/nX0n4A8TadrmnXehagyGz1GM29xG3SNyMA4+vf2rwfxZoF14Y8UXui3aMrwSkKT/ABL2YfUV7mUV58rw9X4o/kfkvG2U0qVVY/Ca06nbuc/RTyCaaRivZPghKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigBQM1LGMpgLnBzUQxXTeCdIi1nxVDBdyeXZRZnupD0WJeWP5fzpSfKmzSjT9pNQ7np/h+O1+G3wZOtXihdW1wbo48YYWw4GP945P0ArlfCEd14j8Tz63esWit/mwehY9AKyPH/jObxh4qe4jUwWEIEVrbjpHGowo/IV6P4b0kaD8ONOjlTbNdob2YEYPzcRg/gAf+BV4GLXsKUqs/jn+B+pcMv+0sfSwVLShRXM/Nrr95W1u6WCN5HICwJvP1A/nXjN9cPealJcSHJkYt9K7vxpqfl2C2iMd85LP/uj/wCvXC2NubvUo4VBO5gP1rryuh7Kjzvc8zjnMXj8wWGp7J/id14SsxZ6aLhh88hz+H+f51LrlyDeokYwMZNXrcRwxpGp+VBgVRWybUPE8aIu9WcDaO4rzZVFKtKrLZH1SwywmX08PT36nYeD/BOu+KNXttJ0m33kIHmlfIjiB6liPr0619A+Ffgn4Q8H2XnXNv8A2ren7810uUyfRP612fgXwtY+GPCUFtDEPOnCy3EmOWYjP6dK3NTiZ7JjEemCR9DX5NnfFlavWlQw75Y3+80hTUpRjPpseU/EbxrD4E8I+VpkEEN7ct5dsqIFCEDl8D0H64r4r8Q3dxqfiS4ubmZ5ZZHLPI7ZLE19mfE3wDJ430y1ayukhvrVy0Ql+4wI5Bx34ryjw9+zVrk3ieK78T6jZW9isoeSKBzJJIv90cADPqelfX8KZpgMDhHXrVLT1vfc8fiTLa+KUaNCOlzC+FXwg1rxtpKX1yf7O0tDtFxIp3Sf7g7/AF6V7rpfwB+Htksf26xn1OROS9zKQrf8BHFenadp0FppkVlp1sIra1iCrGg4RR0/z9alAUnqc5xXyGacX43GV37CfJC+lj1MHgKNKgqcldrc8t8Wx/CD4eaYr3/hvS1uCuYrO2gDSOPXngD3NfN3jzx3qPjrUIYxYR6bpNuSLWwtx8qZ/iPqxx1rY8dWnjKT4valeahot3fSm4IVPId43jHAUYHTFewfC/wZ4O1Qrcah4A1SwvSuSb9S0Kn/AGTx+ozX22GnSybDLFV5urJq973+5XPNqUoYmXs/gS7I8W8B2/h7w5OfEPiGCS+u4+bLS4Iy7M2eHY9FGeB1PfFa+p+Dvij8YPEratc6HJZ2qjZALwmGOJM9s8k+pA5r650/wlpFnOo03RLSKXsY4F3fniuzsfAd/fKGunS2jI6MMn/P1r5nFcfxVR1qNL3rWu3t6IWJoYanBU6k7Q7dX6nyz4V/Zn8P2YSfxJqE+qXWBmC3BiiU+mep/SvePDPw407R9PH2bTLLRbFR8zqm1iP5mu/vYfDvhOA7UFzeAfKrYLZ/pXC6zrF/q0xa7lKov3Yl+6v+NfJYziHMc2l782l/WyNcFSjNf7NDlj/M9yW+m0i2Ih0q382MfemcfNJ/gPavK/iT8VPDHw+0+TzplvNWkH7qwiYFs+rn+EVw3xZ+Pdn4eSbw/wCEJY7nU+UlvQQyQeoT+83v0rwT4e6Za/Ej43aVoPirVZoo9XnNu16zbmSR1IRjnr8+3ivuuGuCp1IrFY9tQ3t1fqedmvEUcHF4fCyvPuZHjDx/r3jbV3vdWuTtyfLgj4SMegH9etc3DC9xdxQRhRJIwRSxwMk4GT2613PxP+DnjP4T+KH0jxPZN5JY/ZtQgUtb3Sj+JGx+h5Fc7oHhLxN4l1NrTw3o99qdzEjSlLWIuVVeS30r9bw/sadNeyson53iK1evUcqrbky0+k6n4U13UdJ16xksdRtGaKW3mGGRvT3+o+tfXfhG5+IvwG+BX2JZre/t/GcVvdaSbW42TWNzIMFZInGdvQkqedp6Z49Sg8I/D/4sfA3wb4/1mxtm8R2thDI1/HErPJJCMFZQeGwV5DZyPSvCr3xDr/iHX9Z8W+LdZhu73S7p9OsI4I9iR/J/rNucAhTgY6c14OMzOnPngt47n1mQZZXzGrRw6Xu3Od8c62mlaPBoVvctLDZKS8hbcZ52OZJCe5znn8K8R8X62LkR2EJOxcM5z1PP+NdV4yvGl0m5nzghxt+ma8rmlMshkYnLdc961yfCJr20tz6TjvNXg4rK8NpCy/4P3l+2s9OkjU3WpiMn+GOIuf6Vu2WgeDpgPtfiTUYPUppu8f8AoYrB0eya5uvM2tsTHUd66I26thducdsc17VRS6Ox+YwqxWnImbUHgL4Z3q7Y/izHZyY6X2jzoufcoWx+VaUX7PWvasinwn438D+IC33ILTV1inb/ALZyhDXKfYzjOMfjTPsYVgyFdw5yv+NSlU6SJlOD+xb0JPEPwf8AiX4UZv7e8F6taov/AC2EBkjPuHXKn8DXLqrxI0MkQ3epGCD9K9r8DfG74jfDyTbp+svqensQZNM1RjPC49AScp+B/A19EeFD8B/2l7Y2p8PWWjeLAN0mkyMIZJD3aCZeHHfDDIqZVakfijdGtL2d9HY+JPC3iU6LetBdZNpI2WwPuH1FehzeK9ItdN+0m9ikyMrHGcsx9K9C+JX7GmvaRcTXXge+a9UEk6ZqAEMy+yN0f9K+Z9S0vWPDOvPY6rYXFlfWz/NDcJtII9j1FYzw1HEPmvqa08XVw6cehDfXc0+qXF1Iu15mZjuHTPNdT8OvA6eNfEkkGoX407TbWIzXV0RuMajoAO5J4Fchd3JutQe4IwXOSDXsnwq8Pa5rWm22geFrFtS1rVpwIoE4+VerM38KDqSfStcbUnSo/u9zt4ewWHxmMf1t2pxTlI6u28BfBmxYIbTWNUYHmSWQJn8FIrqB4vtNF0VtH8G6Lb6NbN1eJcOwx1Pv7kmuq8S/su/EHwn4OOtL4t0bVtQijMtxpEcLRlsckRyE4J7DIGTXicevWRsGaUtDMh2PC4wyMDgivj8T9Zqfb5vQ/b+GJcM1JOeGgoyj/MacuqT2kraibmVZUO9ZQ3zbs+tZHju00r4i6XHqtssdn4kgTbKjkIt4vbB/v/zziuQ1/wAS+ZJNHI5SIxkx471naN4hLQt9pfDIAqju1ejgcDVoJVY7nlcS8Q5bmlZ4Goly20fZnLX+kapo9+bLUbK4tbkAHy5kKsQehwe1dP4f+EXxA8T6YdQ0vw9O1qPuyzMsQf6biM/hX0fo/jjU9c8JaZLr/gnRdMsrCAQx6lf2/n3NyB0ESsAR9c4FV9S+I/iC5vN1oYba2X5UhCAjHoT3P0rfE55On7kIq/qfNZN4b1MwbqqX7vofLniHwpr/AIVvfseuadNZzHkBxww9iOD+FUdMla31WCRT/EAfxr6x8Z29p8TPg5qEYth/bFgnnxovLKVHQexAP6V8lRIY7wA/wsB+tejgMd9couUlZo+Vz/IZ5Jj40r6XVjsZtOi3XCFcK5DDArm9cATU1j7hRmu8CgopcgfKM/gOtee63cpc61LLGcrnAPtU4Kcpzd+h6PE1KlQw0XFWcjRvx5/hqKcdR6/lWRpzeVqMRyeTitu3Kz+B5gPvRtz+dYMbqlzG/oR/OuykvdlE8DHytVo1l1SOsRAl55i55GDWu0C/2dbzjPO5GPuDn+VUUUMoYdCMiuh0y2N34WvYxgtC6zD2BGDXi1p63Z9/gqKsrdSnbD93isHxbYmSyjulHzJ8hPt2Nb9r/rSMZBGRU11aLd2ctuxADrjJ7ccVlQreyqpnqY7L443ATovdHm+k3xsNShmHQN83uK9j0C7EsqMr8Ah0OMjFeJ3ML2120TDlTjBr0LwXqYeyiVmzJC2089jXdm9D2lL2kT5rw/zSeFxzwlR6Mi8UrJ4N+IrXmnkraXGLiNF6BW6r+BrpfiHFaePfhrZeNNLiDX2nBbfUF7+WeFc/Q8fjVrx7ow1v4atqEODcaVKCcDJML8H8jj864X4ceL4vDmvyWuqq0ukX8ZtbyLqNjcbseo6/hUYR+2pRrw+KOj8yuII/2fjK+WVv4NR3j5N7WOGZSD1ph5UGtzxTo/8AYnii7sFkEkSyZikHSSM8qw+oIrDboK9xS5lc/NatNwk4sbRRRTMwooooAKKKKACiiigAooooAKKKKACiiigAooooAUHtWha6hLa6VcW0Hy/aMLIwPJUc7fpnn8BWdUiAZ5zii1yoScXob/g3Q38R+NdP0pVYrNMA+0Zwvc/lXuPi66ik1K4ht/lhRhBGOwjjAUD8hXLfArTPKuNY8SugC2sBjic9nPP8gPzpvi3UfsunXE/IYfIDn+I9a+azKbxGLjSWyP2bgvDxy3Jq2YT3lf7keaeI7/7brszqdyKdq/QVa8JW26+luivCDAPuawQys7MTyRXdeHrXyNGRgOZPnPFeviWqNHlR8JkVOWY5n7aeydzScqsYOcEdq3Ph3Zq3iS31C4H7qOZBk9PvDP6Vhsu5GUrkniu402zGkeHkVl2mNC8nucV8ti6iVF01vLQ/UZ0XUqJ9Ej7RCIyKYx8hA27fSmhMZVgDkfga8x+DfxPsPF/heDSdQnjh1i1QRMjtzMg5DL6n1FcPf/FHxp4b/aFl0TWm3aZcXawrbMuFWJzhHXvnBB61+QLhjFVcTWo7ON3r19DzFOzPdJPDlzeXJOnIHbG7YDg49qSDwx4gYlBpNyT2yvA+pq/Ff3FncLcW7FJI24I7Y7e9ereGtaXXtM80qY5UO11HrXiU5z+CXQ5cyzTFYOPNFJxOd8J+D5ovDl5b6zbrDLc8cHcQMccjpXJ6n4T1TTrlo2t2miGdsiDIIr2tY9rZXr0Ip5iBUdMehq3CTZ8rQz6vSqyqvXm6Hhtt4d1O7YeTYyu3qw2/qa6rSPAFwWWTUZvLXjCR8n6E16DK8FuC8jJGPUnAqK1u4b5Ga0fzI14Mh6E+1CjOT5W7muJz3E1V7q5V3K9jo1jp0Oy2hRefvYyTXO+KvFSachsrDa9yfvN/zz/+vV3xb4mj0m0NpbMHvH4C9k46mvINW1e10zTLnWNUugkMKmWaV/QDJP1qfYc01CCu30N8ry+WI/2jE7CXkxkukaaYGeYnG5vmYgZOM+3NfKvxz+Nd5carP4O8H3DRxRMYrq7jOGlboUT0HYnvzWfN8b9U1r4oaz4mkla30610+a30+DPEZYYU/wC8Tz7Zx2rw5Hl1DWA0J2TM24ufXPJP86/ZuFuDo4Koq2LXM0k7dE/+ARm+eynRVHD+6m2vVIqXsMlvKBMwLnkjOcexrvvg/wCC/wDhLvEuqXb381kNG06TUo5YD83nJjygD2+bB/DFee3RBvJN0vm/MfnH8XPWvUfgjq2r+GfEl5rY06e58PPB9j1eVEyI4ZCBv/A4Nff4qU40JOHxWPk8DGnUxkY1V7l9T6p8U/GiDVfgxNpeu29ofEk9sLa50q+gDg3J+QyRKwOVbduBX1rz/WvH3i7wl4in8HaBNpVppluotI447cW+doHBZPmOTnr361PrnjLXdHt00azezu1iT/RrxoI5ZApOQVZh8vrgdK8+utI1C8sRqV07vPNIcPuztb3Pr35r4uFWL1krd+x+25bwaqblOpFST+FrsdH4V8e/Enw34a1Lw3DpNtd2Nzcvc24W6CfZ3c/MOnKk844rnLuW403QP7Nu7lZr26ne6uGTp5jHnH0xis6C51eGdrf7bl1GCGAJFQzQ3C7ppmkkJ4Mh5/8A1VtPld3ZXe9uvY9bK8mw+Ak6lCMuZXWtrK+5zPiW4hfw3eWyuDIrLuB69a6r4f8AwR0jxr4Ls9VbUr+G6n3/ALuFVYEg4GARmuObwre+JfEGo/ZLlI/KIJRsncD9Pevpv9lfz/CXxA07wx4oETWckjrY3YGYy7ofkJ/hbdjr617in7KlGFKXvH5Jn1aWLxtSrWh7sbxXyZmt+w14ka0tpvCXju0e6mjDta6lZtGqsRnG9S38qxNb/Zm+L/gq0J17wA2t2aZ3X3h26EzD/tk2Cfyr9L9L0u1slYwJ8x6s3X/PWtMRjvn616dLnaXMz4mpKN/d0Px5ns/BtqJGufEM1rLEdslhdWZS5Q/3dueTXT+GPgd8UfiJGlx4I+H15/Z8g+TUtXk+zREZxuAOCR9Aa+y/jr4W8LxftQ/BbXbnQ9OeS61e6tLl3gU+cPJ3Jv4+bDcjNfSMMMcUSpGoVQMBQMAD6VsS9j8/PDf7AHjnU187xr8QdK0v1t9MtnuT/wB9MUA/I16f4c/YL+HOg6jDqNx4y8W3d7A26OWCaO22EdNpVcj86+tioz/KmEc1hNsIvU8D1Lwj8W/BS50nVI/iVoqfe03XNttqMSj/AJ43Kja5x2dRn1rgPFPg74W/GbSbrTtR02e31i1U+dYX8f2bVLA44J/vqPUFlNfWrx87s15n8V/BHhzxH4eN3f272urW4P2LVbM+XdWzdirjqP8AZOQa4K1173U6qMnpE/K34l/B/WPAGrXDwS/2lpCvhL1EwUBOAJFydp+nB7V92fsufDWw+D/wJj8Y+Ikji8Razbi4eW4+X7HbEbljBP3Rj5m9z7V40fCvinxJ8fPCvwt8XRQX1lJfDUbvUYSUW7tIvmJkT+EnBBHTnjFel/F3xpB431y50hLtLTwjpTFZ2Z/LS7dT90tn/VKRzj7xGOnXgzLG1XTjRb1e7W56eHwMJ1mofD1MPx58V9d8cXc9l4anmtNCORNqRUrLdjOCsKn7qHP3zz6CvlrxzbLafE67S3yVngWZxnPzdz+n6133in4zeENKd7LR1l1N4xtUxKEiyOgBPJH0FeD6t4r1HV9bvdUmEaS3Tc7P4FHRR7VWU4GpG7lG0fPdnp4rH0MPyQhK7T6FXWJvtGoiNRvVPlwD1r1DwDp2k+GYItX1XT7W9vpATHFcZKRehwO9eU6Qpn1y3jZGkLv8qKNzO3YAe5wK+5vhR+x/B4q0uHW/ifr94GkAc6PpjiNYlI4Ekhyc9eAO3Wu7MZKEFSlPlQ8izHDYepPHYmn7SWyXRev6HjmpeIZ9c1AXV5dxSP8AdVEICoOwVe1Q44yTj27V678d/gJ8HfBnhUr4IGrWPiIK0sCm9MyuqDLFlI4GcDPqa+ZdM8VzPpCtICZOUJPqO9fOPBRrRc8PK6TP1/IPEChXj7HEUvZ6XVnfY73T/FjeHdeWe2KyZGySN/usp6g15V8SLHSovGcmp6FG8Vhdfv1gI/1Ln7ye4z0+tVJtdaHxDM1zIxjZcEeld34E1PQNct9S0DxFYXE2nX8aCOaMAzQSq2Qyeuc4Ir2cNQeA/eva2p8XxBmtHiabowVqil7p53eeKbmfShbrAI3K4dw3UVzRfKnPc5zX1Kv7OXgqa0VhrWqLI4yN2zcue22vI/in8I734dTQXMd2L7TLlisNxt2spwDtcdj9OK7sHj8LUlyUnqfGZ5k+bU4KtjdUtDlNGfdoGpw558sMPwNYPOenIq5YXJt47hB/HEQap7+TgDmvSiuVs+fr1vaU6cX00O70/wCbTIW/6ZrXZeCsNqs9vIAY5IGRh6/5zXFaM2/Rrc4/hxXY+EG2+J4wDwwI/TP9K+ZzBNRmfrGT/vIU5eSKF7ZNpurSW7g5ifAPqO1SLyvHeul8YacCItRjXAPyP9e1c0gLLxxXBSre2pxmj6WlS5W4s4PxfaGHVzMq/LKA2R61F4Vv/sutpCeEl+U/zrpvFloLjRTMBzEc8ehrz+BzDcRyISGU5r6jCyVfD8rPybPKTyrN1Vp6K6Z9K+DjDfxy6Ve8xXtu9rID7jg/h1/CvnfW9Ol0fxHd6fMCGt5mjIPXg4zXsfgrVTJDb3atzuVvx6H+tYHx00EWPjSDWoY9lvqMW/Pq4wD/AEryspqexxM6D6n2nHeHWPyvD5lDdJXPOdQ1Rr/T7SKbLS2wMSuT1j6gfhz+dZh6VLtGM5qNhivpEfjkm5O7G0UUUyQooooAKKKKACiiigAooooAKKKKACiiigAooooAUVLGMgkj6VEK0dFs21DXLTT1BJmmSPj3IFTJ2VzSjTdSagt2z6K8Iaemg/Aqzi8vZcai5mdsclT0/QV5J4/1DddR2gOVOZHHuele9eMWhsoLLS4sKlrbgEDgYA2/0NfMHiG++3eIbq5UYBkwB7V8xlT+sYqpVZ+0cZVFlmQ0MFT0crX/AFM63iM9zFEoyWIBH416fBCtvFHCBxGuBjuBXCeGoFl8RxZXKp8x/CvTtOsjdJezHJWGB3Ptniu3NqqUlF7HgcDYNeznW6t2NfT/AAtPPc2upQq8+nSHzPOA4BHVG9CD+lL421SPTNOitN+2a6fywPQZyT+HArtvhDqDadY3QvCJLC5l2mFhlc45bH6V2/iH4N+BvGl7FqjNdwsgAU2k48oAHnAIPP418TWzejhsby4q/IuqR9rj/bqg1R3Z8x2M9zZX0d5aSyQSocrJGSCCPcV694Hs/E3xR8caTqHiJvOsdGYytetHh5MEMI89+R+HNehad8DvA2n3iT3Ed7eFOQk83y/iAOa9HsrSz06xSz0+2htrdBhIok2qv4CvKzfi7DODWFjebVrtbHK8PzRs0aUMc13dLDEjPIx4ReSa9X8PQ2Hhbw+qahdwRSud8m5sYJ7e9eSQ3M9v80EjxkjBKcH86qXd9HGDPeXYRB1kmfgfUk1+d0ouT0jds83M8tnjLQlO0Eew33xC0aBttor3T9MqML+dYV58QNVuUZbeGO2B6EDcw/Hp+leQ6b4+8N6v4lGg6HdjVL8EiUWoLLEvcs3THTp613NvD503lCRYx1MjdAO9GMjicO1Ga5W+h59LKMHSTduaxrWA1fxNqqwS3U0gHLuT8qr34Heuy1jX7Pwxpiafp+yS4C4C4+57muTl8TWejaQbPQxhsfvbpx19xXCaZ4ns/EM141hK13HA5SS6zlXkHJAPfHc9qqjGqqbqU1fzMY4D63UUpx5YLaPc1rqWW6unuZ3aSR8lmY85zXzJ+0P8QTeyHwJoc25Q2b6VDkM3UR8dh1P1xXU/F/41W+gRXHh3wxdJNqhBSe5Q7hbjHQdi3v2r50mVbfwnPql0TJd3RLmRySQmfX/aPP4V+gcI8OzpSjjsUtX8K9ep6ta06cqdN6JXfojhtWlS3Y6dbMNqnMjf3j/9asyJpEjZYyQz8EjuPSmySmW4ZurE5rsfh34QfxR4miS4RxZRMGnZeuB/CPc9K/YJzjh6fNPofmNOjVzDFezpLd6eSIfCPgXVPFGv2VhBGYxcEu8r8LHGv3nJ7Aeter698TvD/hPwdd/Dr4d2VtNHLGba91WVRJ5wPDKinqOvzHPPIHSud+InjixsLa78LeFES38xvLvrmE/8s1+VbdCP4AOT6kmvK9PVjeJkkqOo9qwhzV4+0noVinTw0/ZUte7O40vxjcx6YNOvpCtxbL/o87nggD7p/AYrq/BnxBtryGSw1O3PlzHhN2FJA4IPY15/LZR6lp5jbAccocfd46V7T8MfhHL4v+EcRhsHu3zLLmLiRQGxuU152Pw2HVNuS1Z9nkfGGY0pwg53hFbPr/Xc818ctdR6ss9jK0UryjayHHXpV+10/wAbWtk8SSR6hERiRRlTn0GetbHiL4YeMrC+traFBqVvFOjYcbZ4xuHBB6+tfXPwp+FmkeM47r+1bImGKNU3g7SrHrgjqenNczkoUoU4pSZrmOdznjKmNoTlCLtpfTz9T47+H4v1+I9xa3Gn3Fr9otySsikYK89fpX3z8JfBvgbxr8PLTzbEW+r6ftinmtSY3DKcqxHRiR3Iq9N+zR4ZEjGx1bULfPQMFfH1z1r1DwJ4Sh8H+GIdMUwyTKCJLiNNpl5JGfpmuihTlUr884pKx8pmOYwq0nyybk3fsdTBHsQL6DH1qbtTB7U4H3r3YWtZHzUtXc+Z/wBru5k0m8+FPiCMYNl4rhBPs4CmvpZGDKGHQ8ivmv8AbdKRfs/aTetgSWviOxmRscjBbNfRWly+botnNnO+CN8+uUBoTui38KLTcNTD1p7EdajPWsajEhvc1xfjJmlUx8kAHiu0/irmPE1qXiaQDIrirv3dDootKSufF/jPxWvhj9ojXr2ac2yWXhnyBP3iErZZl/2gAQB6+tfIfjz4i6n4u1EwW5e00mLKW1mhwAvq394nr/hX1N+1L8NtY8ReLtC1HRpTELlWsrw5wm1TvDN64zjHtXlXjL4QaZoHwcm1PSdPknlspo3ur6QfMFZgpz2A56Cs8PGhCqqj1kz15+1nQ5Y+7Hr5nz+LG4ezkuguYkI3c8r2yfaks4EuZ/Jd9jN9wnoT6GuritF8OeJZ0vYlvkUmOeFjtWaM8EexxyD2IBrF17SE0nVYzZzGexuF862nIwXQ9N3ow6Eetexz8x4tlFptXPQvgBohvvi9Bc/YPt11Zf8AHnZ4z5t0x2RDHoCdxPbbmv0Q1rxNpPwP+Ehn1ac3ut3RBlSIkveXLdI4x2XsOwGTXzZ+yd4f0n4c+BL34ueKIXn1TUSbTR7RY90jjkExj+8x4yeAoJrZ8feIbe11afx58TNThj1B1K2FgG3CyjPRIl/ikIxuf+Qr4/NakcRieRa209fQ9/A4dzppS92K1Oc17XdVudN1rxj4tuFbULmBmdA2Y7aMA7IEz1AzjPc818rpcx2OmsWPzElwueproviT8VLvxnM1jYRtaaUsm9YsjfKfVz7dh2rzlnkkf945Yn1r3MvwDp025aX6dicVmsIT5aSvZWTLkFvc6rdl0XLE9T0H1r1rwVpU+nWiXk0gL4xGQcY+lZnw5+HPjLxtcjT/AAZoMmoyR4M8rHZDEx6bm/pXu2p/spfGPRvAt14huta8OObSEzGyidixAGSobpmsswlKuvYwkkfTcLY3A5PXWKxacpvtscWJ7hJA6Tyhgcg7zW740WXxp+zrqkdwnm3umFZ0b+Igdz+BP5VwnhLWjrOmNBcBhIhI3DqpHUe9d38PtThvvE+qaFcbfs93bGzOeRwD19zk181Rozw9e7fws/Yc8rYXOcpvRj8adj5KdyJGxxniox3rT8Q6c+keKb/S5Mb7ad4TjkfKcVmDvX6DF3SaP5XqRdObg+mh3Xh9gdCiPfJFdDpN0LHWra4Y4AkA+ueK5vw3zokeezGpdduTbaakitiTeMfhXg16Xtasqfc/VMBivquXwrvZJM90uLNNR0yW3bDLInykdj2NebNDJBO8Mg2vGSrfUV2nw71ca54SSRsb4SEY+lZ3jOwFtq63aKfLnXJx/eFfKYWUqFeeGmfd4arCvSjiIapo5i6tBc2E8LfddCv49a8luoTDcMPRiK94v7L7PcxZUbZIY5h+IGa8b8Tw/ZvEt1GqBU37gPrX1WTVua8T4PxBwS9jSxPW7R1vw3vd8cto55jO5R6g8GvTfihpo8RfAyDUQCbjS5VJI/un5T/NT+FeG+Db8WPiq3kb7rnYw9jxX034Whj1jwvrXh6cK6XEBCg+pBGf5VxZpfDY2FaJ7HDc1mvDNXCz1cNP1R8hMp79aY2cVb1C3ktNTntZV2vDIyMPQg4qoxyBX1t1LVH4nOLjJxfQbRRRQQFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFKBxnFACggCvQ/gtpSap8VbJpF3R2oNwfqo4rzwewr3b9nbTo1l1rXZFGYUWJCffJP8AIVxZlU9lhpy8j6HhXCrFZrRptaXv9xv/ABH1IQR6tdlhlF8pffjH9TXzdIzNKxY8k5r1v4o6oRYC3Vv9dMzkeozn+teSMSWJwOa4Mio8mH5nuz6rxOxyrZjHDxelOK+86vwTbl7i5nx0Tb+deqeE7SS80nxGYxnFt5f443f0rynwfqlvZyvazjaJSMN6GvbfhgPN0bxA4wd0xT8kIrhzyTpqVR7K35nr8IVqf1SlTpv3m3cv2V3D4d+FI1KXAC27XGR3ds4H5mvLfCXxb8YeE7knS9UY27ks1vPh4yT14PT8K7/4nyDTPgctorAGQQwYHcDn+lfNizyo3yuRWOSYGji6FSpVinzN79kcHGGdVcJjIUIPRL8z6q039prU3gA1Dw3ZTSjvDKyZ/A5qLV/2otYt0Uad4Z0+IkdZ3d/5Yr5qstRmF2geXCk4JNekeBPhn/wsfXbjTh4kt7CeOHzY1ljLeaAecYPQVnX4YynDydarTSS9Tz4Z9iMXQcaPxG5qf7SXxE1OJ44buysFbjFtbrn82yRU3hXQPiF8WtRjlub2/ntVIEl7dOxjjU9cZ6n2FYmteBPFXwh1B7rUfDml6xZuf3V9Pbm4jX364U+xq4v7QvxBGnLZ2l5p+nwouEW1s449g9sDArSeCpOjzZRThr9r/hiMJmFWlU5cbJ+h9b+CPBmh+AfD32HSkCsebm6lI3St7noB6Cqnin4teDPCto4utQS7u1GRbWpDsx9CRwB718Uat8SvF+szBtU8TahcAHO1piFP4LgfpWro15peuqIJ7+GwXH7ydwSFPbAHJr5efArnV+sY+o5t6ux72DzPD4nmpQ0a28z126+IPiP4q6jNatdR+GPB9qc6heBiCU67Cx5JP91fqaxvHfx0gstAj8GfDSH+ztIgTyftp/1so7kf3c85PXmvFfEniTUZJE0Zrx3020YiCJV2Ie28qOrHuTzXONdTTyCNGIHTrX12H4dw0VH3VyR2XT1fdnzOLzxwlKK+I6PTjNreti2jZmJBeV2OTgckmtjxfcrB4dFpGSEYhUHsO1bfwt8Pq+g61rMsROy3dI29CBkn+Vcz4zDu9pB3OWI/GuqNSFTF+yjtE96NCrQySeKn8U9PkzlNOsZLu6SCKMtJIwVQB1ycV9Evplv8P/ghqd9DJ5dxHEIfNHWS5k4wD/sjP5Vxvwk8LR3d5c+ILyLNvYrtiB/ilPT8hzWp8atWkOk+G/CkT5Vi19Oinkux2Ln8BkfWuXGYn61jYYVPRasxy7L3lmT1cdtOfur59TwxmbeQWye59T61f03/AFj1TuBtvJVAAAYgD8au6ZzORnkivpLn5xVjyysdJpj4mf08lzj6Div0b/ZJS3k/ZK8LzGJDIBON2PmH7w5GetfnDbzwWSvPcNhDE65HqRgfrX1R+zJ+0p4T8FfC+x8AeLTJYS280jQXMqlY5Ukfdjd2INceKi/Z7XNaW+jPs/WvBXhbxKjf2rpFvLKRjzVGxz/wIYNWPBngzTvBtvdW+m3FxNBcOJAs+CyYGCMjr+VZ/h3xx4b8SWyS6ZqlvMj4wyuCD7Ag4JrrUcEK25ST3AyPzryIcqfMlqdFSVRR5W9DSVsjnrTgxBx2qrHJ05Ofeq2qa5pmi6e17qd2kEQByW7+wHWu1VLK5xpNuyNUyYBzXHeMvij4R8C6XLf69q9rbiNSSrSAcgdCe1fL3xs/bFWwvJvC3w7ia+1Jsxs0ZyIyfUj+Q/OvnfT/AAj4y+Kvi8XnjXU5tTmT98dPifZDarnlpG6IMdT1Nb03VqK+yL9nCPxbnpXx++Pt7+0HoUHgb4feFrybTba9F3NqL5UTFB8qoPxJyevpXv3we/ar8JeJIrPwd4otZfDPiC1iS2NtfNhZiihcoxwDnHTrXhkfxO8H/CmzbSvAtnb6nqyKY5L6NNlvAeBiMdT/AL1cJqvi3Q/incSWfxC0OCG9cl4ta06PZJGfVwPvY67uvPetrsVo2sfp9b3UN3brNBKsqMMhkPFSE1+cnw/+Pvj/AOBl3BYavqH/AAm3g5uIrmOTfPboDjG7qcAcqeRX3L8O/il4Q+J/heLWvCmrxXiMB5kQPzxN6MvUVlJyjuZuOuh2pIFVbm3iuYWjkOMjg1IX454NQNLg9a55TvsOMTyvxh8Npdd1u2luJQtnCC7lfvNnsPQ+5rgvjf4ZtE/Zo8X6TptmkSLpcrxoo/iGGz7njqa+iZZRhx2PUV5j8W0sl+E3idpyiA6XcAhiB/yzbFc0FGFRM73WnKnyPZH5Y+KH86exv0JP2myjkPp93aa56a7DPbWt6XNkJg52/fQE/OFz3I/XFbOrS+Z4a0E44FkEJ+hrnpGwCMZJNe/G2x5rdtT2nWf2kNSt9Mt9O8E6TDpotbYWdveXA86aCIdBED8sfTkgE+9eN6xrOteI7yXVdY1G7v7pj88s8hdufc1mzwywAeau0ugce4NaHh8LNqRtXOElQqc9M44rKGGpYe8oI7KdWripxoze+xlpG8gKr25xU2n2r3uqQWcX+smkWNc9Mk4FSXkE1jdyQMMMD1rV8D6Tqmt/EDS9O0S3+0ahLcxiFCMru3Dlvb1ronJcjmtjn9i4VfZy3TPt/wCA3glptTstB015YtN0sLLqEsbEB3YZ2n/aYg/gvuK9W+JnjmTxF4zh+H3hicxWOnbZ9dvIuQi4/d2ox/E33m9ABmsHT7yXwP4NX4ZfD2Rb3xNKTLrGsld8NlI4+dnI4aQdFj/hAFeX/FLxt4a+CPw4n8KaTe/bPE16jswZ/MlDyffnmbqGOeAcdscCvgoVJ1a7UVeUtj6ecYTXtKukYqx82aVqUWm6vr/2NCUN3MsHt8xqbQNa1X+0ZdM0GAy6rO52sDwpx1+tcKmtyIrW9pGzSucmTuSepr0D4aOuh69Z3z7WuVmWVyecgHOP0r6PE0I0VKrJXPpsjzCvjVSwOGlZRT17X6I8k1BrhtSnN3vM/mHzC/XdnnP41WAxXqXxy8J3GifFXUdVigB0zVXN7ayquFIfkjjpgkivLzwelexQqxq01OJ+aY/C1MNiJ0qm6b+Z2/h1caHGfqazfFVwGnit1/hGSPQmtjSClr4ciklA2qhZs8fSuNv7uS7v5JnJbc1cOHp81eU+iPrM2xPscspYfq0vuPQPg94hOn+LRpUz4hvh5Y3HgP8Awn+lexeNLE3HhlpwuDA6yfgflP8AOvl/Srp7PVILqMkPHIrj8DmvrXUs6h4JnnChjLa+YMdOVz/PFfNcSUFRxVLEx66M+p8P8dKthamHk78v5HNeJLbbp+jTMpG+0VOnoP8A69eL/EO18vWoZgvMsYP1xxX0N4zt1j8J6cWXmNlXjsNn+NfO3jzWLa/1OKG2bd9nypk7Mfaq4blKpPmWyv8Amevx26Kynlm/eurfqclC7wXayAkMrZzX098NNV8+5sboEATw4bB6HH/1q+YgVYjIGcGvY/hJqx+xRQsxJtrlW/An/wCsa9jiCjz4fnW6PlfDLHcmOqYOXw1Iv70cd8XNJ/sn4rarCqgJJJ5ykdwwz/PNcIRgCvcf2itLWDxRp2sBSVurfyz9UP8Ag1eJSFCwKrj2r0cure1w0JeR8ZxFhfq2Y1aa7siopTSV2niBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABTg2BTaVaAHqCa+lPg3Zf2f8ABK9v+Q1zNKw+gAXH6Gvm5eNv0r6i8IqbD9nLTd3y70Z/qC5NeJn7bw6gurR+g+HNNf2n7V/Zi2eGfEO+Nx4oa3ViywIEA9+p/nXHHlhlSau6xcfaddurgtkvITn8azyTnrXqYakqdKMV2PlM7xssZjqteXWTJAzq+5dwxX0X8CJDc+CdR80ln+05YnqcrXzhk+te9fs9Xga21jTs/OQso+nSvF4npueAm+1j3OBa6pZrBSejTRd+PUnkeDNMtY+Ee4bj6DP9a+d+c19A/tBsyaToyZyPMkx+QrwHDZJIp8Lpf2dDzv8AmTxzK+bT9F+Q1Sd1b2neINT0q6s7/TriS3vbVw8U0ZwQRVKy02S8tp3iYF4l3bQOWHeqm1+Qxwa9yUYVPdep81T9rh0px0TPrrwn+0V4K1nwo0HjmNrS9Eflzx+T5sVxkYJAHT6V85fEgeED43muPA9w8ukTgSIjoVaNjnKYPocfnXJN8q/Kc+tT2NlLeXghTOTXlYHJcNl1WdahdKXS+n3HoV80xGYQhh5K8uj6lXLcnmrVjez2VyJYyeOo9R6V2EHh2yjhCNGXOOWJwaztQ8NssZksmJI6oev4V2LG0pvkk9Dtnw3j8LH20VqtdCxqUdrrmgC/tOZoOZE6kD/Cuf0+APKWPrUcRuLRzGjvGw+8M4zWnpMRypccs1N/uoNX0CEvr+KhOULS2fmfRvgLRxZ/B7UMoN5sSwwOpc7v5AV434ltXl1yM5yFiAx9a+nPCmmbvhpNbIvzPEYseuEAxXhcujSXHjexgdOHcBx/utz/ACr4DKcffFV6jeqbP2fH5fGvgY4dLZxPXfA/hlNE+D8e9cSNhmJ/56Py35LtH4GvG9ftT4h+O1xEG3RWpWJSBkBUUV9Na4keneBbKzQBcDziAO+M18y/Da8i1X4kalIT+9lErjPfL5/lWORYidZYnHddTzsbClOWFwVTSDl+C0PMfEOmzaT4jvLOddrRyHj26j9Kg05gLoMT/Dlvauu+LQhX4m3McPVUjD49do/piuh+B/w0HjjxYlzq8TLodm4a5PQTsOkQPvjn0Gfavv6eIX1WNael0j8hzPBqOPq0KWybPYv2bvgDbeL7i38feP7AyaFGVbTdMnGFvCOksg7x+3Qn2r7d1Hw54K8T6MukeJfB+g6rZKnlpBPZR4jXpheOOOmMYrz7SdViggiggCRRxqFREGFQDgADoBiuqstWDBRu4x0NeO8xnKV09DOeDUVqeW69+yN4eivjqfwd8bax4HvmO/7G8zT2jnrjaST+prEbxH+1L8HoyfFfg4eLtIQ4OoaF+8IUd2jHT8hX0Zb3gl4zgY5rVttRngUCKZ+vQtwfat4YuFRfvUcsqcofCz560f8AbZ+Gk2jXb6w9xpmoWsZZrW4iZXLD+EL3b2r5O+Lv7RHiz4s6zdJYXs2jeHwxVpGfa7J6Z7ZH8I69819Lft0eDPD158ALXxtZaHYW2q2+qwxXF5BbqkrpIGUhmAyecda/PnRNOt7uZrjVJ2t9NgOZXByxPZUHdj+nJ7V6eHw1KymjGdaS0Wh6F4L0+TVY5v7EVdL0W151DXLpcyc87Uz/ABHsvXvXT638R93hkeFfCrnT/DySZMURzNqEneSV+sjH06DNed3uu3esW1vptvD9j0e3/wCPXS4DtB9ZJD/Nj9BV6xMUIEvmK023aZVGNo/uoOy810tXdzHmL9vM0MRa6JD5JKg52+3FTz6/LFB5enwrCSMFyMk1mTSIrquNpPAReT+FVzJHuKgh2HUDt9aLIV2Ptr69tZ3lhnJLnLK3Ksfp9OK3fC3jTxF8PPGSeLvAd8+m3pffPZFv3M6n+Er07HjrXMPcDJAPNZWrXcf2No2OZD93B5WiUVLR7DUmj9QfgZ+0p4Z+MGjGymA0rxLbp/pOmyHk8csnqufxFd14w+KXgnwTZPceJNfsbHYCcSzBSfoDz+lfkR4Ou9ev/iBollpWo3FpqlxdxWkF7bMUljLsFGGHJ69K/RrQf2UvhD4VvUv/ABl/aXjvXkbc9xrE7NGT1xszjAPrXm18NCOspWRvCaeyMa+/aru/GF8+lfB7wRrniy5J2GW3t2SFD/tSEcVz2sfB74+fEqxmi+JPjfTPB2mT5DabYH7RM6/3WYHp7Zx7V9GwX1tpGnf2b4f0yy0azUcQWMCxKB6nbXNanqojDu8jMeu9jk/XmuOWIpwadNanVGnOSsfmv8UvAXiP4YeLj4P11luLeH95YXyDCTwnoVP8x1BzXD29lPqF9DZ2yNJNMwjRAMkknFfd3xx8N6R8Qvh9LZ3TxQ6rbMX0yZyM+d1EXuG6EduvavIvhV8LY/C1kPEfiKMf2js8yOJxkWygZJP+1wfwrTE55QoUXOfxbW6s78v4erY2sope6tW+h82apDKlnDHMT5lszW7568HI/LkfhVfSpTDq9u+ON4z+da19JDqFxrjREbROJkPtvI/9mFdL4t8MWOleGfDWtWiCM3MaiRQc5OM7q9SWJUYxhPeX+VzmoYKXtpVqT0g1+dij4u06Nnhv0XIf5GGOp7V6/wDC7TPAnw18OnxJ4x8b2em6rfKF+y6YftF9HCRnYhX/AFRbjL9e3HNcXqOjSazoj2luhebAdFHfj/65rzHWtIu9F1BIbiPyyedv0NefQksVB0JStbdeR9NxTl8sJiVi4R92ST+Z9CeN/wBqu5g8Onwt8I9CXwzpwBRtRlIa7lz1YHojE5JbljnrXzXeXt5e30l5e3MtzcykvJNMxZnJ6kk8k1e1W0NqYpQQRKMnjpwKzsZOccdOlelg8LRox/dK1z4vGqt7RwqsvaPZ3NxdiWE7dnVjzXoOhaXNZXKXV1eHJ5Azn6GtP4R+ArfxtdxpqOqS6TokREdzeQReZIzn+FR9MEntmvr3Rf2V/gfrvw6vdQ0rUvEEksUbqupPesB5oHXZ044ry8fjKc5+xlKzZ9bkuJo5TyV5U3J3vvpc8W0260Txb4Mj8I+LYVubJ38u0vc/PbyH7oz2/wAivm/4heCrvwH48u/D11Ks3l7ZIpVGBIjDKtjtn0r1PwVPNcRz6fKGlmFwYAQOrrJhWFZX7Ttzaz/HWVbaSNzDZQRTBDnbIF5B96wyhzpV5Ydu6Pb47hhcTh6WY0Y2c0meb6tqY/si10+3OcRKZD746Vz5yOT1FMdiWyT+tNzX0cIKCsj8yxWLniZqU3sTJkMuOvWvr/wKV1T4V6Q0pyXtQrZ7joa+Plznqa+vvhAfN+D2lHAJAdef9418jxqrYOM1umfd+HNRrHTh0cSj8ZNSTTPhg7o2JXlWOI55B7/pXynJIZG3E57k19BftE36R6RpWlL1eR5yfYfKP5188E9q6+E6Hs8BGTWsrs4+PMbKtmHsr+7BaCjIOQa7r4Yai1t4olt2PySxEge4IP8Aj+dcCSc1seGLo2nimymDFcSgH6dK93GUlVoyg+qPA4dxjweZUKy0tJfc9z6F+PGnnUPhRpOsKBm3mG4+zrj+Yr5lb7+a+rPiLGb39medg2fKaJvycj+or5Tf73FebkE3LDOL6Ox9B4g0oxzNzj9pXGHrSUd6K9s+FCiiigAooooAKKKKACiiigAooooAKKKKACnAdKbTl6igCbGHAFfTGvznS/2cNMVSVzZRgEe6/wD16+Zx1Br6K+JNx5H7O+gJnHm20K59fkHFeLm8OedGP94+64Nr+wp4yr2gz5zlO6QnnJNRnnNPB4I9TRjA+te0j4iTu2yPnpXpHwY1caT8TLWKWQrFeqbdsnAyfu/rivPU3csAas2V3PZ3kVzFJtkjcOpz0INc+Lw/1ijOl3VjtyzFfU8VTrv7LTPdv2iIz/YuiyZ586QH64FfPuTuNfQnxVvYfFfwL0XxLAVOJ1Mu052MVwwPpyK+eMjJryeHIOnglTlvFtfie1xlUVXMHWjtJJr7jY0PVf7M1RJ2XcmcOPUd63vEGlafc6X/AGvpjL0y6qc4+oriV+9U8dxNGrBHIDDBAPUV68qXvKUXY83DZpyYaWFrQUovbun5CAHbk13nhjRnt9FTUnjOLklY29QpGf51wAJLivdtOhjb4TeGJoxwyTK3+8HB/lXFm1Z06at1Z73A2Dp4rMLS6K6MOVY4beSaZ9qIuSa5CfxRKbphbwr5ZOBu5zXZ61ps19bR2ULbfMkAc+i81wHiSCwstZ+y6ehURAK5znLY5NceWwp1Frqz6XjCti8G1Kk+WC+9t9ieWW21RfOiUJcL95f7w9q1dOswUhdTkBgT+dctYI32tSOuciuz0fcY8HH3s8V1Y5ezjZHj8O2xlZVJLVn2D4KgYeDPOCZjVvmPoTivOZNFSP4qraumC1yGU46K1eu/CbydQ8AvZOQTMVA57lARWLe6Of8AhPdK1Ix/NHKYpuOeM4z9DmvxOjjfZYvEQl1ufqtHGKNarTfTb7iT4lx/Z9KhhUYzbSYx2wMV8Y+GhrfhTxNpniqbTrkae02ROEJR1zhufzr7R+KYf7LbtggG2bH4gGvA/hje+Xp7WzFXjjmkDxsNw65zg8fjX1vBuJjRwM7q6bV/xPj+IsI8TDCzhK0lez+Z49pmnal43+IYtostcXdwXeRudik5LH2Ar7A8Kadp/hXw5a6JpKBbeAY39Gkb+J29yeR6Yr5+8Eyx2PxK0ueKBUF3BLbuVH3m3Nj+le5wXRJX5/f8K+gzjEylKFKOkbHzGCy3khUq1dZXep6Jp2rYx8/6112kalJM2/cBGv3nPQf415XpbbysrylId2Cw5LH+6vqfau+0m7e1MccEUTXONyROcpbj++/q1edGdtDnr0j1G0uhEqRkMZmG5YScnH95/StKLUCWOGLgdwOM155Y34kjYm6dbbdma6Y/NOfRfaugi1FcQlgY0fHkQA4Yn1PtXRCqeZKlqVPjhpSeLP2XfHGkFRI8entdxcZw8RD5/IGvyiDy+XGjk+WuWjTsCepr9gbIQXvnadfbZLa9iktJgejB0KkV+TXjTR38O+MdV0aVDG9jey2xQ9grHH6V9HlddThY8vEUXuipFeeVbeUhXLkNIepJ9W9h/dqzHqTRKRGPMl6rnoPdv8KwBJil84iPaeFPXHevVRw2Z0IviC7pcnzWH726cfMB3CDsPelF3EkCqHMcfXaTyfcmue84nGWxjgChpsndmhDSbNO5vuqxfnWbMd8TNnLdyaFZpG2rkk9hzXSf8IF4lHg5/FU+myw6UpA8+XCbixwNoPLfhUzqRp253Zs6aGEq178i2O9/ZR8Kf8JP+1R4ZSdA1vp8ralN7LENwP54r9JdQv8A7Rdz3TuArEsXbpzXyV+yBY2fh7wL4s+IuswrEX2aTZEJglQN0hU+5OD9K9C8R+P77U18m1YwwdAq8Zr5TPc1jSkodT6jJOG62NfNTXuLdnoNx4mtrq5lsrMNIsQ/eMDwPq1cX4i16fmG2BkZuF46t/hUEN1HpXhyOyZgbmX95IM8uzep9MVi3WpQQzAM+XB+c57+9eFVxlXkXJ1PcwuV0Pbyha6jt5nO3Cate/EGKK8hZLLTozIrscq8jDBb69R+deffGDxZqMFkPCvhyN2udQc28sin5sH+Ff5Zrr9b1+6ncxWG+WdyRGqnG4+vsB6msCXw4+mKmvanIsl9NlYyekSdyv8AjUqpRjiI16rvJbLzPqsNlNath/q0PcUt31sfPmv+Gv8AhGpb2wM4lnFohmC9FcspK/hVG41rUddtdLsrpyYrRBFCnYDPX61240W88Xf8JPr80n2ewiQqrEZ3uvKoPyGfw9a5nwnpf2/xnp9lGu7EwZuP4VIJ/QGvuIYhOk5VdZRX3aHwc8taxvs6CtTk7Lz1PSdPMlq4dQVITb+hB/nXmfiH7Rr+svdyff3hVUdAOle16gRAbkMFwm7t7GvJtDtnvvEMEK5wZCx/DmvEyyvfnrdT9F4nwEaqoYVnS6b8O7TxIUfUtUtdM0+z2tPczOFOCPuqD1PFcz8Q9V8IQQJ4X8F2sbWUTh5r8gl7lwMfeP8ACOenXNdzrHh7UdW8MX+nafZT3Vy6o8cMKFmJDdgPYmvJNM8I+IdW8eJ4TsdMupNVebyfswjIdT3znpjvmvQymoq7dSpPSPT9T4jjjDrBVvZ0oL3krv8AQ+jvhVayL8G/DGn6HaifVtWmmht4FGDJIZSCxP8AdVQCT6ADvX1Z4y13S/hZ8AJbD7SjRaVZlbifGPtFwR90D1LnmvE/CupfD39nvQTeeOPEto/iKK1FrDpVjILi4toupiQDITcxLM5wSa+efi5+0ZrnxM1y3hi062sfDtkSbXS2JYM3TfJj7zY4x0rihhK2MrudNWje931Pm62NhCMKdSXw20RvfCySPw14e1Tx/rZWG1s4pZYnk/5bXEmdqLnq3f2r5/1jU7vWdaudTvpTJc3UrTSuTnLMcmtDXfFmteIzEmp37yQwLtigB2xoP9lRwKwWJZvQdq+nwmE9k5VJbs485zf64oUafwQVkMIO40FCKmSMuRw2fYU+S3li2eZE6Z5G5SM11vQ8RQdr2IUHrX2B8HI8fBzSsZyd5/NjXyGRhlGa+r9O1mLwL+zVZavMFE62amGNzjdK+dox+tfJ8XUpV8PToQ3lJI+34GxEcLiKuIn8MY6nivxt14618T7qGNs29mPsyY6ZX7365rzRhxVy4uJLu5e4kctI7F2JPJJ6mrlj4fv7/SdQ1GBM21jEJZpD0wWCj8ckV9JhKUcLQjS7JI+Wx1WeNxU6qV73fyMXHvUsDslwjqcMDkVGRzxTlyHBroepwRbUk0fVcrnUf2Ub92O5ja7yfcFP/r18qyDGD619NeE5/tP7J2rSE58u3lj/ACI/xr5mnO5gfwrxMlhyOrD+8fbcaVlXeGqrrBEJooPWivbPhwooooAKKKKACiiigAooooAKKKKACiiigApV60lKtAInUgkY9a9s+JupC4+Avg+JHHzRpx67Ux/M14jGDgkHmvSfF0/2j4G+DH35Ie5jI9NrD/EVxYqlz1KcuzPoMoxCpYbFQ/mj+qPOOPLB7gmowfm60v8ACR702u5I8C7PRfhr4Yt/F9rrehqU+2ta+daseMMp7+xBrjtY0PU9C1SSw1S0ltrlDho5FwfarXhPxNe+E/E1rrVg/wC9gbOCcBh3U/WvUvij4t8GfEHwFb6xYlbLXLRgJLWRcM6Ec4boQD+OBXlzq16OKS5b05dezPepUsLicDfmtVh+KOT8Ka+bz4c694HupPknj+12YJ4WVPmI/FQa87Kc9KswyGGZZI2ZXXkEVAMlgDXdCgqbk47N/ieVVxDrQhGW8dPkIEOMhTQFaup8L+F5destWnj+5ZWL3Gf9odB+ODXMHcrHIxTjUU5OK3RM8POnThWktJXt8hADkjFe+/DqCTW/gXcQxjdLpN4ZCOvyOOR+leB55r2D4C+KYdH8bTaLesfsmqwNB14En8J/HkfjXl57SnPCN091r9259JwfjY4TMoTfXT7zoIIw8i8cZGOOtcXYeFNN8QfFq/8AD9/dPayXKsbaRenm9QpHcHmvW5dD/szxPc6ZKpEdxGTbOe7Agj9OPxryr4k21xpfiex8Qae7RS8DenG2Rf8A638q+fyjEc9RwpuzktGfq/HeHVXBQxDXMoSV/RmDp+g3ejfEqHQr6NfPiuhC3dWycA/Tmtu20250zWbrT51xJBK0bZ9iRWXLr2o+IfG6eI71Qsy+VuKjAYoAM/XivfPGfg4a1ZReMNFg3zzQpJcQIMlwR94D2rtzTH+wnCFZ6y0v5ny3CuCjKTqU9Ip6eh3Pwc1d4vD0To3+r2kj3U4/livSPFmnrZa6t6qFba6UTRt2yeWFeJfB3UI4rm80qVwrnEig9+xH6CvpwaZ/wlfwuMEfzXtjnZjrkDp+Ir8X4gj9Wx8pdH+p9NnVT6piYV3s9Gee/E+w83wvo92q5WS3TJx2K7TXyl4OkOl+Ndc0mY7GG/GeCeCCf5V9oalZvrPwas55EbdZyNC4xyoBPB+nFfH/AMWNHm8KfFK11u3yLbUE2yEDjd0cH69fxr6TgrExqRqYOT11/B3POdVSwsL705tP0ZXs9MGj/CQ+KpYd1zDfo9u390A/N+ma9F0qdbuOOcNmJ8OCD97IyAK1vDnheHxL+z4+lbFbzIWfd/dYsQK888C3lza6TLo1+GS602VrZ429B0P0xXvPGLEwqu/vQlr6M0xVKMa6pfZa/E9bspZFmjARPOIxHz8sK+p966nS7i2W3Es8si2Y+bd0e6b/AOJ9+9efafeRumZFLxA7nVTjzD0wfaupXUGtYY7mRPtF9LgW9uB8qD++fQY7VyrE8zsjx8dlU6DvLY7kalJ9qjP2ZZrtgBaWPRYx/ecdh9auQXciF7i7vDK54lugOXbP3Ix6ds15+2tvpsIkbzbhnfF5Ov3v90egroNM1SLUAt62xiq4ijX7sY9MetaQxKb5Vujhq5TUVNVbe6+p3MGrXMLx3LZiIIMMI7Y9a+F/2stG/sn9oLULyKEx2uswxajGccMxG1z7/MDX2AL2RnJLlnbv3/EV83/tUy2PiK98NaVpgkvvENuJFNlaxmV/JYBhnGSDkEgehJr38ixN8Ry7png5nhnCjfY+WQ2OlBYn8Ks3WnX9jMYr2zntZBwVnjMZ/IgVWMMuR8jc9CO9fZqzPmrPsAY54qaG3kmPQ1LBp8x+d42x9Otdb4a8Hahrdtd6hs+zaVYp5t3eyDCxr6D1Y9AB61lUrQgtWehh8vnU96UdDf8Agl4TsfEvxLjttTjV7S0ia6ljY4DbcAA+3P6V1vxm8f23iDWrTwb4XaOaztpQrSQj928vQKuOqjP514qt5LYXU8lldXEKuGjJ3kEoexx+Feg/BHQm8QfEiO68pWSxHnqHzt39AxxxxXh5hhYQqPMK8rqC0Xn3Pfy/EzklgaKs5PX0PpKw02TQPBmi/D/TVkdrWIS3Jzy9w/zOW/E/pTzaLpusCC9ZCsWGYjocc4FdfZaaunWLandtsmlJYyN1fHU+y1x8ek6r4m1ie/P+jWTyfLJJwSo6YWvyermH1uvOrN6I/XMBKlRoexpNKCVr+ZHqXid5J38mHdIT8igZOf8APaorDwh4g1tfOumktYXJJd/vt+Feo+Fvh5PLsOmaSXOebmYfL9cnr+Ga7i803RfBdmsmpSR32oMP3cX8K/h/jXHjM9na1BHizznDYKXssHFSqM8s0jwNa6LaLcTxoiAB2MnDOB1LZ6DrXjnxI8S/2lqF9c2oCwBDFApGPlA649+v416R8QvG09/JNZxSjfIP3pHAC9lHt6141qssIhMTIJJZJBkHnYgOfxJNepkFCrKf1nEas+hwlKvGi8RX+OSsl6mP4mki8PfBwaTb/IzxqJcfxyMwZv0BqD4U+FJ2L6xOhSWfMcJI5Vf4n+mK17fwlceJJrY6oJfswk8wQc75fT6CvTbqyTwt4SZZERLy7URRqoH7tMc4/Cvp8XmkKVF4em7zm7s87CZRbGKvNaKyivPq/keV+JbpYdJvHD53ZUH1ycD+VQ/D7w15VrLrNymA37uEN/F6mr11ok2savbwzHZp8f7xyMZdum3+X517Z4R8GoLKK81aAW1rCuYrfGBgc8j0rlxuZU8HhVTvrI9rH8kMV7estI6Jd2eIXnjfX/hxq1zrunxwNKy/Zo47lMgEjJfHqMV4RqvibW73xNe66dRuEvr1maeaJyjPu6gkdvavUPjZqsN74xa3STIjZ5H29AWPA/ICvFpvL8zIJPHX3r7fh/DwVCNZwtKS19D8b47xsq2N5b6fkyWK1vb8tJFG8uOGPXFKtg50+W4PWNgGHpWt4XWRb2VG+60e79a1LnTyDqMIUASRBwPQ9a9epieWfIeHhslVXCrE63d7nEAE5PUV0nhHwdqvi7VxZWMWEXBklbhUHqTWGYuSAOSeK+ovhJ4Tl8P/AA/hnvIRFdXzec2T8wU8KD+Az+NcWd5qsBhnUXxPY04YyL+08aqNT4FqzmNU8M+Hvhr4Jk1KLT01G/HyJPcJkKx/iweAK8Mv9UvNTv2uryQzSEk7m/l7V738edTitfC9no+5RNPL5jLnkIBxx9a+dhngA9ax4enUrYVYirrKR18ZujQxawmGVoQRYsLd73VLe1jBeSWRY1VepLHH9a9T+Nvi2K/1Cw8IaZNGNP0aIQv5ZyrzAYYj6civJ7S6ls7xLm3kKSocqw7H1pJHlnlMkjl3dtzFjySa9erh41Ksakvs7fM+Zo4yVKjOlH7W5veDfC974v8AGdjoVkAGuJArPjhF6s30AzXrPxV1Xwv4O+H/APwrnwx5UtxK6NfTKQSCpBwxH8RIHFeQaF4k1fwzNcT6RcG3uJ4Wt/OUfOqnqAe2emazpILy5hnvZFkfYQ0kjc8k+tc1fCOtXjUnL3Y7Lu/+AduGx6w2GnRpRvOW77LyKWeaVAWbA603mnI21816NzxT37wTeFP2SfFEZb/Vu6fixSvAZOteseHb5rf9l3xQhbHmajbxgeuQSf8A0EV5Mwx1rgwVPknVfdnv51iPa0cNHtAaaSg9aK7j58KKKKACiiigAooooAKKKKACiiigAooooABTgQBTaKAJQy5Pua6ee9e8+F1rZl8raX8jDPYSIuMf98GuUzViO7dLJ7UE7HYMR7jI/rUSjez7G9Ct7PmXdWI+FBBphIoJNN5NaXMWKDgdTU/3gC2MAdjUGK0ItPuX0xb5I8wb/L39QGxnB9OKUpJLUqEW3oisVCn73NNZMDNKVyCM55pNuBye9PyFqz6H+COj2w8C3l3Mgf7ZKY2U91Axg/ma8j8a+Eb7QPGdzpqQNIhYtCyAnch5FelfAvxRbLa3Hhm5nWOUt5tsD/F/eUe9exz2NrJOtzNaxyTRgqjsmSo9PavgMTm9bKsxqyqRvGR+w4PIcNnuTUIUpWlH+mfFYgZSQ2ARxj3qxYXEttdJPDIUljYMrDqCOc16T8WfBo0PxHHrdlFiwunywAwEfrj6H/GuZ8UeEbnSLK016wUzaRfJviuF5CnujY6EGvscPjqOJpQkn8X59j87xeUYnL8RUg1rTf4dGfQ/hDxFZ/EjwfDNK6x6rZFVmx1Vh0Yex7+5rn/iP4Xe80q5SOP96w8+MDoXXg4/CvD/AAf4u1Hwf4jh1ewY5XiWJvuyLnlT6/419V6JrmgfErwkJ9MkCTL/AKyIn95A3bPr9RXw2aYKtlGJWJpa07/d/wAA/VOG+IKGb4N5fin7zVvXsz5n0S/toJlt72LIU8gDn8a+tfhtrOhah4esLWyvFngjjFvMp6xnkrn+VfNfxB8IT6Nr73UcYQM/71QMbT6j2NXfh14ll8L+I4ZZZWWzuCEnA5288N+BrpznBwzXCe1ovW10Y5fGrl1eWDrLTZPy6M+nr3wFDH4hj1zRcWt5FLlgOBKO4I9a9h+HmofZdeNjMQsdyoBGfusO364ritC1GHU9NguWbcAFV9p68dR9RzXR3vh++t7ZNb0d3uYBhx5f30I7EV+M4vE1Kk1SxH2dDfNqsa8HQruza0fmely+E4Eg1a0gTFtffvCg6JIR8xH14NfLHxU8ASeIfD17oky7NQtHMkBPdwOmfQ19Y+EfEcPiTw5FdKcTJ+7nizgo445HauU+J/hJru1/t2wiImiGJkXqy/3vqK68FOeBxCr031ufJ5Lj/q9eWExO0tPmeG/s2vDq2iJ4fv12SGGS1lQ9VcEnp2I5rj/i34NPhTxDd+IxAUaI+XfhBnzEz8sgHcjv6j6V2WhW0nhH4gr4hsMLFcSrLNHjgSdCfxGfxr1X4vaFZa1ocGqpEJrW6h8mcDkbGXg/rXtwxsaeMliab92e68uv3H0uNk6WOjGT92a09UfKfhjVIb62m1CzmSWKEZwD2z3rYj1Qx75XnKM/LSHnA9Pr6VwHg7TpfA3xyk8J6rIPsGohrZZmGFdSPkf86TVvE0vhbxhd6B4itTBJE5Mdwg3o65+VsfSvrnl6lW/cappNeaHiMZzUkqujjoz1ex1OG4QWk64Qr80ZOPLH95z6+gqfT7mbS79jbnMTcMD79/rXnNpr9nd24lsr2KZfvKqSDdn+85Pp79Ky774iX1/J/wAIp4XIvdSuW2y3mf3duvQhT3/3vyrmeUV6k7wVrbtm2HzWlhqMqFb3lLZHoXjH4qXlpfJ4U8EWy6l4juRt+X5o7TPG5j0z/L9K6b4c6JpXwpB1m426343vvnudSm+f7PnqqZ6fzNcLoHhfTvC2nbtGkEl7OP8ATLpjuZ27hfbNaEuoS2lyEuXZHbnzM5Z/Zf6k11Sx9OlH2GF0XV9W/wDI8WeSVai9vVV4vbyPYdT8dQeILcw+JfD+h6xEgO97q1VtvsDg1wGu+E/gvqVm11c/DqCxunHyvYzGLj1xnj8q55tcAZFO11IykKnCr/tN6/jWc2rz6nqcVrbN5sjsEQ92YnHTtWTx+JirKTO/LeGqVepeS0WpoaP8GPA3iPUzaaNBrSqp+ZmuAVX1GSOtavjPwx4YHgZPAsF7caZp6SB5TbRqzTbcjDEkZyQPyFewaDosfhD4XXGoABZ3Uwo/95j95v6D6V4Lfpe6/wCP7iwgztV9pPZVxyTXz+HznEY3EOo5e5T1XqexgMDh8dOrGMbU46f5nDw/Abw3rFyiaZqmpAIcyvMi7cd+h4r6Q+E/wt0nStP8jTbFLXTYRvubpvvSn3P4fSrfgjwUdQuotMsUKQJgzTYwfqfc+le9Hw1aHw9HotqTb2oAWTZwWHfn3/rXmZxxJi8avYubcT5zOK2AyuTp4SCUnu+qR48ul6j408QSppNpmyDGMSMMRqg4/H1/GvTdB+Hui6THHNfEXcyj+IYRfoP8a6Ty9L8PaH8qQ2tpCvUDAGK8e8X/ABDvdZle00qSS3sum4cNJ7+wryXTUUm9jzKNbG5s1Qw75aa3f+Z2Xin4jWGig6fowjmuVG3I/wBXH9SP5CvAfFvi+c3Epa5NxfTD5nJyEH+e1LrUuqJYFdLgWSdzhnYgBR6+5rmrbwbqMshlvLqJWY7mPLkn3ruwtKlpVqNW6I++yHIcHgV7Sbu+/cwJIJLh/MeUjccknk571d0nw0lxd/6LaGWQ8mSQfKPxrtbDw1ptoA0oMzD+/wBPyrq9J059Rm+y2MQREG6RyMJEvqTXRWzflXLSR72PzqFOF0tF17HM2ekaf4dtn1G+kDSQruMp6L7D3rh7lNZ8beITcW1uwhztSSTKxov49a9M1fQ7fVdSSBnkurWNspEFO129cdTzXUaX4RngtftetKmnWKDKqeJD7Ko71xwzKNCLqP3pv8Dxf7cp4Ve1k7ze3l6I4vw34FsdLUXNyovLhP8AloR+7U+gFT+O/EdtoHg67uZpNiJGS2T1HTH1J4A/wrqtT1SwgtHkVo7TTrcFi0jAAAfxMe/pXxn8a/ij/wAJhrrafpbOukWzfKSMGZuhYj09K7OH8txGdYxTqX5Vq2eJjM1kovEYh69EcTBYaj8Q/H5tomPm3UhklYjIiQd/wHFReLvDOkp8TLTwv4ckWVVWOGWTPBfqx/L+Vc5Y+KNS0aO7TSpzbvcqEkmQfPtH8IPYHv8ASt/4ZQm48Xz6tdEutpC0zO3djwP5mv3CVOeGi6l/ditF5n59CrTzKvHCqN5TkrvyHaZpq22pXOz7sTGFfcA8mtKWIHcJCQWAGf0/xrW07Tvtlw5T5Yk3SzP/AHF6n+lWL2xS38J6p4lu0CW8S+TbKf45DwMDuAO9eRLFc1VX62P0n+zoYLBvm2Wpxfwy8PWniP4r2NhqE8cVjFK007yMFUInzYJPAzivoPxj8ZvA3hyKaDTbxdWvVJAhtAfKB/2nPGPYV8pWdre3NzKlmkkmAWfy/wC6OST7VQk5chjgg4r08fklHH14zryuo7L/ADPyvBZ/Xy2nKGHjZye5s+KPE+oeK/EcuralLmSQ8Iv3UXsorFIAOVHXpSJC8swjiG5mOAAOa9N0P4O67d6ONT1G2aPzMCC1X78hPQt/dX3rvq4jD4Kmozaiuh5+HweLzSs3Ti5Se7PMkhd3CoNxz0HNbmt+Fr/w/ptjcamBFNdp5yW5+8sfYn0ye1e++F/hd4b8AaPJ4j8VyR3c9uvmsW/1cfcBc/eY9q8F8a+J5/Ffi+81iYsBI+I4+yIPuj8BXJhMzWOqtUF7i69/Q7cwyV5Zh1LE/wASWy7epgb0DcEj8K0b7WGuNJh0yECK2jO7aB99u7N6msg9OtGcdK9XlTtfoeBGrKKaXUD97IqSMqH+ao+KVSM5NNmaOyk1AwfBtNNVwDdao0zAd1SLaP1Y1xrHNTSXUj20VuT8kWdo+vWoDURjY3rVnUt5CUUUVZgFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUd6KKACvQPhjrGlwa1LoevxLJpmop5Th+iP/C/1968/qdZGXDKSCPes61L2sHC9jqwWJeGrRqpXt0PW/FPwU1G2vJLnw7cLe25O5YWO1wOwHY/hXl19p17p121vf20sEqnlJFwRXqfgb4vnTbSLSvEkck9snEdynMkY9CO4/Wuz8T6Z4X+IXh55NM1Gzk1CNC8DBgrn/YYGvnqWOxeEqqli43jspI+5xGTZXmmHlisvqctTdwf4nzrbXktndJcW0jxyowZXU4IPrXrmifHXU7XTlttasY76RFws6Haxx0z6815DPbvBdSQSKUeMlWDdiO1NVJBFvwducZ/pXs4zA4fGRXt4pnymXZtjMtm3h5Wf4H0zFrHh74reALzSoGEN+0e7yHbBjkHIYeq59Oxrm/hXrNi8N78NfFMaFGc+Sk443A/Mvse4P19a8W0/Ur3S75L2wuHgnjOVdGwQauaz4ku9Z1wazMqxXjAF5Izt3P/AHuOh4rylkShCdCD9x6rvFn0FTiv206eLrRvVjpLtKP+Z6745+CcMNlLqPheWQtGCzWknzbgOu0+o968o8PeIta8J6+t/pd09rcRNtZRnDc8qR3Fdj4e+NvibTLRLbUYodTjQBVaY7ZMD3HX8a4XxFqtrrHiS61Szs/skc77zEG3BCeoBwOM1tgKGLUJUMZaUejOfOcXls5wxeWtxn1XY+h9N8Z+FvidoYsNT8rTdcC4RZD+7lPs3ofQ9K8z8ReHdS8M6xJb3ELqgb5Sew+vce9ecQXTR5ZWO7OQR1rsLbx9qU2mLp+rEX0CLtUy8ug9m64+tcyymWFk3h/gfR9PQ93CcT08ZTVPGP3ltL/M9r+D/wAUV0potB1ibML4EUpP3R2B/Wvqfw14ql0m5WYMLiylwZEz94eo96/Nz+0I45yYGJjJyG7ivVfBHxu1jQbJdLvgl3ajG2Vslo/1r43iTg94tuvh173VHrUsww2Mj9Xrv5n6XaE+h3sS6npHkqZRhzGNpPsw9a15FSRdpKspBBUivhbw58d9W0ub7Zpc1o8b/eQBip/DPWu/tP2ldXu49rJYoT/sN/jXxLyHG03yyR5OL4TxKqc1GSlHvc9I8b+BpbO8fU9Ij3WmS0kS8mP3A9K2PAd9Zar4Xm8OX6K/lKVVHOcoew9cf4V5Z/wvvW5IiqmwYEYIMRP5c1x918TtUsdXGs6W1nDcK25kRCF9+9EcpxMXa6PZhlWMxOH+rV2k4/C7lz40/CGdLhdQtyd9s/m2l6oyUwcgN7VxvjfwUvxL+Hi6za26p4h06L50XGZBjLIfyyp/CuzuPj9rd9ZPbXUenSQuMFXhJ4/OvOpPHWqeH9YbVdIa3EDgrNbhMgKenGeRX0eAWPpKMU1eG3p1R6uHw06tCUMWlzrr39T5xv7KW3MkGZrWYZR1OV57giu08Hr/AGHpySQWckbzr88x5Mhz0B7D2rX8dJB4vmfVbeK2tr8rk+Su1ZPqM9a4XQ/E+reHJGtZAGhDZeGReM/0r9AjVnjMNaO/VHg/VMPhMbGWITUXtJao9bsPEUkMw3z4dRhhjqPTHb+tamr6tb6r4bku4JIY7u0wSCeoJx+PWvLdV8U6frNqs8EbW12B94LlT9ec/jWE+sXyxBGn+XB2rggdK8hZNztVGrM9Opm1PDydKM+aDO0bXJ5HKbhtP8PQtz1P616p8G9Dm1PW01KRGZi/l2/qzH7z/gK+ftMme4uUj8wYbks3+ele/eBfiRN4TSOS20+xbyo/LhEgbj1PWuLPsNUjh5UqC95noYLMVLCT9luz6Y+JGyy8H6bpcJBUNjGfRf8A69eaeHfDf2vXTBptvuubt9zuf1z6AVwniP436tr+pwhrG03RqUVELAc9+TXXeD/i23hu1Mh0uylupOXcsw2j+6Oa/P6eS47C4ZxUdWc+H9rgsA4Q1nJvT1Pp7wzoNl4e0dLWIBpCMvJj77d/wrXvNRtNPs2u7yYRQxjczn0r52H7Rl6Of7Ksj7B24rN1P44Sa1Og1DSreW1T5hbrMyh29WOOR7Vz08lxULOa1PjZZBjKtT2ldeuqOw8TeINc8c6t5Gj20zacj7URVJD47t2/Cq0fw68TunmSQ21sp5Jkm6flXL3n7TVp4e07YPD1mpA+SOOYgn/x2vOfEP7UfiDXd0badHb2+P8AVQzlT+J211LIcyrP3aenm0fQYX65SUaFGKpwXV6v5nq97o1ppjNHqGtW8sg5MVshc/QnpWQZMMQgLY7Z5H1ryfTPipe6nNiDw4zgnlvtHyj8StehaF498NaeFuvEOntcOv8AywjmDKv19aqrkmLoq0o3fyPoPa+whzc3PLtoju/DHhHVfEs6PDG0FpnDXDjA/wCAjvXrQ8GaVaaAulW8zW1uTuuSpAeYDsT2FeL3H7UHh6ztvI0zQbkgDADFFUfkTXnvib9omTUlP2+/ns7fJPkwgICPTOcms8PlOOk7KmfNYrBZlmM+eu1TprufRWp+I/CHhOA2+jW0VzegY+U5/wC+mPSvKvGXxDitIm1fxTqMcEIBMcI4z7Ivc14a3xt0+5lMWk21wke0l7mcj5eOy5+Y/U/yrxfxp4tk17xBJPLdTz5OIxK+4/lwB+FfRZbwbWr1f9qVojksHlsPaQnzz7v9DrPid8YdV8XTvZWjvY6OD8sKt80nu57/AE7V5FdzPNEWRSFPGexNekeHfAUV3pp1LxJI6KyFlhU7dg9WP8q8+1mWGXUDb2C4tYiVjH97nqfev0vK4Yainh8MtI7ngZ3SxMacatfRT2XX7jFjt3wc/ePQfjXs3g3w7c2Pg9bSOFvtuoOGdSMbYx0z/OsPwJ4GuL7UItRv7Z3Td+5gC8yH1PoK+hNP0ax8OaW+o6vPAkzDMkjNhY1x0HvXnZ/nMYJUKesvI93gvh+OE/4UMV7uml9/XyOSt/DZisV0q3Bjik/eXdwBgsAfuj15BrhPHF5J428T2HgXwoVe1szh3XhSw+8xP91R+uad8SfjAl2JdE8KSOkDZWa8AwX7YT2xjnqa8m03X9U0y3uYrC5e2NwNsskY+dx/dz1A+lVk+V4iyxFbSXRPp5s5uK+LMPiJLCUNYL4rdfJHpHjW68O+CfCZ8H+G5o7zUZ1H2++Xkn1QH+leREZ5PXpVnyLqZGkCMepZz3qsCFlw3IB5Ar6bC0VRhZu76s/O8wxM8RUTceSOyR7l8CfAC6hNL4r1O1WW3gbZahxw7jq2O4Fe0+IPFPhzwnZ/aNb1KKAgcRKQ0r+mFH9eK+Z5/jJ4si8PwaDo8kOk2EMSxIlsnzYA6ljzuPc1w15qV5qF6bi9uJLiZvvPI5JNfM4vh2rmWJdfFTtBbJH1uC4ro5Tg1h8FG8nvJnb/ABG+KWp+OLwW0StZ6VE2YrZTyT/eYjqf5V5+IXdtoUlj0AFJGGklC5HJ4rsrAaHotj9oupEubxlJVF52mvo6VKnhKap0Y2R83CNbN68q2JqWXVt/kcfcWk1s6rMpQsMgHrUBGO4q/qN/Jfag9xIAWft6VSJ4IxXXHbU8mtGCm1DVEdFLmkpmIdqKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigA608NxyoNMooAk3YOcYqZLyeI5jco2cgqcVVoo3KjOUdYuxM0zSyM75dm5JJyT710OgR2t9BcabMeXG+NjwQwrmkxvGelWoJ3t7pZ4WAZTkVnUi2rI68DiI0aynUV11Omg0GOezuLKaMJdIcpJ/fFc1d201pcNDLwVOPau80nV7LVURnKx3SDBz34rI8V6dKZ1vUQGPbtJHPNcVHETVTkmfW5rk+HlgI4rCa27dvNeRyqNncCcqea3ofCt7e6cLywkiuVxlkU/MvsRWBg4H8quWOq6hplwJLSeSIjn/9ddlRSa9x6nyeDqYdSaxMW490VpUeFzE6FXU4I6EU1Z23c5P0q1f6hNqc/wBouQPOY/MwGM/lX0B+zr+z34B+NunSw6l8R59K1+KRidHhtlZ2hGP3isx6c+lFSsqUOaoYTtzv2b0PnpLkgjJOM9KvQXmwex7Gvv8Ab9gj4P6VbC51vxzr8cIODJJPBbqT6ZZDjpWt/wAMNfAnVtD8zRNa8QNkEJeQX8UoJ98RkHHpxXlzzbCuPNd29DsoVasNj8/7XVGtpQ1tPLCccgHg1u2vie4HWcbuuV/wra+PHwV1T4I/ENNBuLwX+n3cfn2F6V2GVM4IZc8MuOfrXpn7KP7OVt8U7ibxl4zW4XwxaS+TFbIxQ30g6jcOiLxnGCT3FTiIYeVL20tj38Ln9agrRPLYfF91nCSO365qc+MJflErsp5IycZx7d6+9fHHxA/Z4/Z+mtfDt34e063vZYw62Wn2CTSKnQNITz27nJ61tXfw++B/x9+GUOt2Wj6fPZ3qH7PqdhEILiF+h5A6g9mBHtXjSjRSU5U3y9zd8TV5O1j85p/FDs24SEE9cd6hfxFesPuSkdMBDV74ufDnWPgx8W5fD1/KLmOFlubK5ZcLcRbsqSPXjkV+hn7O/i+y+KnwRs/FOr+GdEtr7z5LaRLW1UI2w43YOSD+NdFenQw9JVrXj3CrntbRxZ+bc+r3MKGRo5YVY4G5SM+vJ9qw9VuotRQuWImHO4Hr9a+j/wBt/wAcX83xVj+Ho03TbXS9LVLuGWCAJM7OhB3MOCOemK+UzcnPtXp4OgpQVWK3OarnE69N06j0Oi8OXdhbeINOl1a1kurGO5ja5giOGkiDjco9yMj8a+xLz4p/Cr4jM/hzXf2dtdh8NRhRZ6lpdmVuYsDGTtUfoT718WeH5dTk8UabHo2/+0GuoltdoBPmlhs4PH3sV+xdrq1p4Y8J+H7fxLdxpf3bQ2HmFFQzXTrkjAwMkg/lXNmdeOGcW1ds83EYhzsovY+GPjP46+F2lfDXSfh98O/AmpaWsc4uX1LVrIwTlF64ZvmbJIBPTjpXhi+IZemSCeijua+7f20fAg8SfAX/AISazt42vtAuRcM4ADGFvkfp77TivzhinkllSCEF3dgiqP4iTgD86zw0aeMh7SJ6+AzH2NPludrY61MLgC3R555DgCNSzMc9AK7u38M/FCazF3H4H8QvFjIP2KQcflX2h+z18CPDXwy+H1jquq6ZbXnii8hW4vL24QMYCwz5SZHyhR3rhvFX7c/hHw58T5fDth4butS0i1nMFxqkdyEJIJDGOPB3KDk5JFcjpwrSapRvbcc+Iq97RR8iXniS/sLx7S+t7m1njJDxzoUZfYg85zVSXxxMsWImO7HUnpX6P+P/AIafDz46/DGK7ks7dnvrVbjTtVhQRywll3KdwGSOeVOe4r8rfFOlah4U8b6r4a1RNl5p11JbSgcAsrEZHseo+tXhMPh8RdJaroa0s+nJe9ozUm1qa4mMs8rs56k1NBqcSOkkibwDnBBrjhec/ewK/QL9inUNC8e/CC/8O674P0S4GgSrFHdyWyvJOJSz/OWzyM4Htiu2vh40abm1ogqZ7Omvd1PkGTxzOFEAl8tB/Ai7Rj6VUfxg78q7ucetfof8TdU/Zl+Gut2Ok+PPCOgWk+oRmWFl0cSKVDbSWKjjnvXP+Jv2YPgR8VvAya38PxBpMlyrSWup6TJvhY+jRscEA9QMEV56+rK0pwaT6mdLiSrF81rHwBceKtSlG2OVIRjGV5NZE14jkyXUrTt1yzVpfEfwL4g+GfxBvvCHiSER3ls/yyJkpMh5V0J6gjmum+DfwE8dfG3Wpo/D6R2ml2zAXWqXYIihz/CMfefH8I/GvbhRo04e0vaJjic9q1r3dzzafVZOiNhegA4ApdH1RNL1EXz2kNzMh3J52Sqn6d6+87X9gD4dWenoNb8e67LckYMkfkwKW9ApDZ/OvN/ir+wr4g8MaLNrvw911vENvBGZJdPuYxHc4HP7sr8r8Z9DSjjsLN8l9zxfrVTnU102PnHUfHniHXozYNIqxOcMkK7dw9CfSl0aHQ9Lk+16nJHPODlYi37tT745b6Vxzie0uXicPFIh2MrDDA9wRV+w0/7YvnXNzHbxA/Mznn8q6XhoRhyx0Xkehhs2rV6ynP35ra+yPU4/jFZ6Enm6Rp5udQIKi6uRtSEY6IgP8ya888R+OfEPiaZm1XUpp0LE+Xnag/AVmai2lxoIbIPMwzmRuM/QVlopaQKB19azw+XYem/aRjr3Znm2d4zEy9lOd12Wxq6Lp51fVFhwdij5j6Cu5OgWbLHbpbqsEfzOR95z06+lZvhaxj0m0lvtQnjiMgAUMRjHrSa94sh+ytaac4JYYaXtj2rLEyrVaqhT2Ppcoo5fgMv9vjLc71tu/JGN4j1BGuDYWQVIIxtynAasOKB5WCIjFj/CBSEq0hZ3Lc9jXVp4n07S/CwsNE0tUvphi41KY7nwf4UXoo9+teiv3UVCOrPjK1VY2tKrWlyrovLscfKXSYqwIK8Ypm8ntRMxaZmbqTzTK3u+p5beug/cQ+QMU9ZWBJ9RioaKlpBzPYeTzwMU0mkopiDBooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKcBx0zTantbeS6nS3gjaSV2Cqi8kk9hR6gRY9qMCup/4Vx45IyPCerfjbN/hTl+GvjxxlfCerEf9e5qPb0v5kX7KfY5TAowK6z/AIVn4+HP/CJ6pj/rgaT/AIVt47J48K6p/wB+DS9vS/mX3j9jPscpj2pNprqj8O/HAbb/AMIvqef+uJprfDvxwvDeFtTH/bE01Vpv7Qeykt0cwOPWl3cY4/Kul/4V742/6FjUh/2xNRN4F8XR/f8AD9+v1jp88O4uSXYwklaPJRiD6irset6ilq1v57NG/UNzV0+DPEw+9o1yPqB/jUTeFNfTOdLmGOvT/Gk+R7msKtWmrRk0jLjJLY25P0q5NYahAgkmtZo1dflLoQGHqKrFHt5GjkTa46g9q9X8A/GU+H9LGheJtKj1nSSMKsgDPEPQbgQR7GssXUq0qXPRhzPtezN8DToVp8tefL8rnkzF9g6ED2r3/wDYv1UaX+1po+9sC5tri36+qg/+y1598RtQ+HmtyR6r4NtbnTZ2OJ7J48If9pcHA78Va+AOrjw/+0h4T1Bn2qL0RsfZwV/rXNiakquCqTUWnyvR+gqmGVHEKlzJruj9Ff2mfAmtfFb4J/8ACNeG0t5dRS9jnTzpNigDOTnv1rG/Zh+FXij4N+CNWsPFOuQXc19cLPHaW7s8dvtTBIJ/iPfA7Vd+MHijXvD/AMFvEOteGr42epWduZYZwivtw3OAwIJx7V4b+y78d/id49+I154c8W3w1ew+zNcfantkjaBl6LlAAQc9DzxX5bhMVmGKyqpUg4qnB633+R7FbDQpVYwle7PPf2zvidY+Ofi5Y6PptldQ2mhQNB5tzEY2ndmBZgpAIUYAGfQ19lfs7RWOi/sweCrKzK+XJpqzOVAAaR2LMfrmvFv2zvDWiaj8GovFc1vGusWF1HFFc9HkRzhkY9+ee+Oat/sr/EKz1/4D2fh77Rtv9CBt5YieTFklGHrwcfUV6GYZjLGZDTxGFTtF2Zlh8JbEulN7ny5+1LqE9z+1r4weaR8LcRoozjCiJAAPbAr6Q/YE8Wyt4K8U+GJnJhtbmO7jDHgbxtOPTkV5j+1L8JPE1/8AFOTx14f0u61G11GOMXIt4yzQzKoXkDsQoINet/skfDXWvh/4J1XWvEVnLY6hq0ibLaXhlhXoSOxJJP5V62Z5zh55DGdOa5mlZdb9dDCngaqxPJJaIxv2/rSyk0rwfr6BRdLJLab1PJTG4fqK7b9iHU9v7NksZflNTlH58/1rwb9tbxza67450jwhYXCzDSI3kudvOJX6L7EDqPevVP2Lxd2/wJ1FZopI0bVC0W4YDDYM49ea83NKtalwzCdTSbt+ZpQpqeLdNPQ8S/bay/7T0kyjHm6bAc+vWvm75u5Nfcf7RnwB8c/E/wCK9t4k8MLZPa/YY4H8+4EZDLnjB+tcrN+yNo/hb4Ka94m8Za7czavZWUtzFBYOFiRlUlVYkEtzjpXvZLxLgI4KhCpVTm0lZb3OXE4Cuqkmlojgv2RfBUfi79pjSZ71Gax0VW1KfjILIMRqfq5H5V9R/tbX/wARNR1jwRY+CND1O+jsL7+17iazhaQCRCAgJHHTf+dc/wDsaeBL7wr8P9V8TatZta3OrzokKTJhvJQHsexYg/hXM/ED9srxr4S+I2reHbXwhp629pctHE115iyOgOA3UcH8ua8jGZhi8wzmUMFBTjTXV2No0FRoKVR2ufYurQQ+Mfhfd6RqcDRjVdNMUsUg5jZ4+hHqGII+lflD4T0ZNM/aH0jw/rkbRx22tR29wknynCyYwfyH51+inwU+KN98UfhPbeK7/T4rC7a4lhaKHOz5SCCM89/0r4+/ap8B6t4T+PU/jrTrGVtNv2jvftKqdiTgjcCe2SM/jXFwnj61PGYjLcVaMne2vXsaYuhalGpB6H6K+INSEXgrVvKyrrYzbCD38s4/pX4z3s7NqU5OWJlYkn/eOa/UT4Z/E7Rfif8ADK01iyuY2uGhEN/ahvngk24YEdgeSp6H8K+Tdf8A2Q/F1x8U500e7sW8PXNwZUvJJQHhRmJ2snUsM9uDWvCebRwFXEUMxfI1362uPEYOdSMamHV0z7C/Zr1O4P7KXgj7UWDrYFRu7qJHwfyr4W/bE+xp+1v4iazABkitpJQv98wJn8eBX3Wmr+GfhJ8HrZdQvlt9J0SxWBXkOC5UZ4HdmJPHuK/L34h+Lrzx38Tdb8WXpfzNQummCsc7E6Iv4KAK04OnXxuY4nGcrVJ7eepjjo+wpxg/iOd80g8Gv0A/YElWz+Fvie8dcCbUUUHsdqf0zX5+gEjIr9BP2MLd7H9nq6mkQr5+qysCR94BVAI/Wvd43xUsLlcp097pGGXQdesoPY86/b31iK7+Mnhu0Q/8e+kkuuem6RmH6GvTP2CNauZvhZ4n0+4mka2ttQjaFS3Cl0O7Hp0FeN/tXeDfGXin9oRbjR/D2o6hbGyghhlghLKx28gH2NfQP7Nnw/1D4XfCc2OsDydV1Cb7VdQg5MWeEQ++K8HMM1hR4epcsk6kktOp20sHUlXcLWijzX9vvRrS513wXrtsg+23YlsWI6uAQVz+LV9YfBvwdp/w4+DuheE7KJEeK2V7l1GDLMwBdifXd/LFfCX7XfxFs9e+NWjaNY3SXFv4eA88ocjzi4LDPfAAGO1fcOg+MbPWvDmnatYXAaC8hjmjZeeGAI/EVxZxjcXhsrwfOrXvf9PwDD4VVq04w6H53/tH/GDxN45+PmtbdavI9K026e1sLa3mZI40Q43AKR8xIyT1r7n/AGTfHereM/2Y9J1DXbqS7vbKeSxa4lO53RMFST3OD19q/MbxdZXdn8QtaguY3WVL6YMG6/fNfo5+zBod14N/Zo0SyvMx3F20l+ydCokI25/AD8697i3FU8FldOUPi0t56anHg8PUnWcGtj5F/bH8IWHhP9pi/l0q2S2tdWt01Dy4/u7ySHIHbJGcV4Cm5wFBOT+NfQv7Z3iS31/9oprW2mjmXTLCO1ZkOcMSXIPuN2K+e7Wee0u47m3IEiMGXKhgCPY8Gvp8kq1amX0Z1l7zijkqpQquN9LnYeH/AIXeL/EMaTQaa8Fs3P2icbV/xNUfFPhZfCupLYyatBdXajLrCDiP2z61o3fxY+IV5p32SbxFKIcbcRxpGQPQFVBFcY80ksjSSyu7k5LMckn1Nb0IYpzbrySXRL/Nno4qpgVRUcPBufd/5DZJ5CNplZh15NRiQqc4B+oq3Y6Xe6nOYrK3edwMkLjP61pjwT4nblNGuW/3dp/rXa3GJ5Tc5amE0rO27aAfpije+MZroV8BeMGPyeHdQYf7MeaVvh/41Xk+F9UA/wCuDUvaR7i5JLoc0eTk0mBXRt4E8YoMt4b1ID3hNKPAfjFhkeGtRI9RCaPbQ/mQ/ZSfQ5zHtSYFdGvgXxg/3PDepH/tg1OX4f8AjVjhfC+qH6W7VPtqf8y+8PZT7HN4FGBXU/8ACt/HeM/8Ipq3/gO1Ifhz45HXwpq//gM3+FL6xS/mX3h7GfY5fA9KQrgZrq/+Fb+Otu8+E9W2jqfs7DFczNC8LtE6lWQ4Knse9XGcJ/C7kyi47ohoooqiQooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACp4JZIZFkico6nIZTggj0qCnDIFAXsfXXwR/aAOr2lt4R8Z3hF8oEVpqErH98OyOf73+13GBVL4r/ABU+Mnw/8SPb+fpbaXMS1pdCwQ7l9Dnow6frXyvHIyMGQlWByCDjFfQXgb4jab488ID4ffEArLIU2Wt3KcFyOBk9nHY9+leLiMBCjV+sRjddV+p6VHEOceRvU5G5/aJ+K1wpB12KIE/8srVFx+lQL8SfjRq8az2us67NG3Ia1hO336Dmud8d+B9Q8F669rNultHJMFxjh19D6H1Fex/s1ftDXPw31FfCfiW6lk8M3TjY8h3GxkJ++v8AsHuPxrbExhToOthqak107mdNTlU9nUla55//AGz8db1dpm8YSAdQsMn9BVR9M+Nt6cvp3jSX/tjP/hX3B4o+LXjzRb1Z7KbS7vSrr95ZXcMRZJUPQ5B5NYf/AAvfx6RxLY/9+T/jXy3+s84/8uEv69D73B+HWYYykq1GpFxfmfHSeCPjXd9PDXjWTPrbz1Zj+EPxvuRu/wCEJ8XOD/egm5/Ovrv/AIXt8QF6Xlmv0h/+vUUnxx+Ibj/kJwr7rCBj86f+tVbpSX3nV/xCzM3vNff/AMA+TV+AvxuuSP8AigvEJz/fib+prlfEPgDxv4WkMfiPwzq+nEHG65t3VT9DjB/OvtNvjP8AESQ/8htcf9cl/wAKs2vxp8TOjWmuxWerWcg2TQ3EQw6nsR0I/CrhxVWveVJW9SavhbmUYtqSfzPz8PHT9etNyw5Br7T8f/AzwN8U/Dt54j+F9hDoviO3jMtxpCALFceu1Bwp9CvBx0r40vLWayu5bW4iaKaNyjowwVYHkGvq8vzKjjoc1Ldbo/PMxyzEZfUdKurNEG47ea9F+CsXg9vinY3/AI48RHRdOsGF2swQuZJEYFUGAep6+wrzgg4pylu3H0rrrUvbQdO9rnFTnySUl0P0Y1T9o74Hz2lxbXXiWK9t51Kyw/ZmdXHoQR0rmo/2pvgl4TspI/DOlXJZ+THY2KQB/TJ4Jr4MYkEdqA2Dj+dfJQ4FwEbxcpNPdX0+6x6088ryWqVz2n44/tAa58XrmGxjt/7M0G2YPFYhtxd8Y3ue5649q888F+N/EfgPxTFrnhq/ks7pODt5WRT1Vl6EGuZJyxI/Sk5z3r6ahl+Hw9D6rTglDseZLEVJT9pfU+utB/bUkhsgNf8ABiS3XeawuPKVv+AkHn8awfGv7YfjDXbCew8KaXb6DFKu03TSGW4A9Qx4B9wK+ZQT/eoJJ7ivLp8LZZTq+1jSVzrnmuKkrcxNc3l1eXslzeTyTzSMWeSRtzMT1JJ5r3jw/wDtafEbw34SsdA02y0MW9lCIUZrUFmA7se5rwFEeR9qIWJ7Ada0F0PW3UFdHv3Dcgi2c5/SvTxeDwuKgqeJiml0ZyU61SDvHc92k/bJ+LjtlRoSH2sVNY/iT9qX4oeKvCd54e1SfSRZXaeXKIbJUbAIOAe3QV5RF4U8TzjMPhvVnz/dspG/9lqyvgXxs4BXwfrpHYiwl/8Aia4aeSZXSalCjFNbbGzxmIas5M9Qj/ax+NEECQxa5YqqKEUfYIuABj0rzLxp438Q+PvFU3iPxLei51GZQjOqBBtHQYHAoX4f+O26eDtfI/68Jf8A4mqOseGfEWgwRza1oeo6dHISqNdWzxBiOoG4CuvDYPB0J89GEVJ9krmNSrUmrSZ1ngf43/Er4d6K+keFvEcttYO5k+zOiyRhj1IDDgnA6VZ8afHn4mfEDw0+g+J9eF1YNIsrQrCsYLL0PyjtXmXtSZPbNW8vwrq+29mube9lf7wVepy8l9DovCvjPxP4K1ldV8M6zd6dc9GaF8Bx6MOjD617Cn7XvxZjsxD52jvIBxM9ghY/Wvn7JI70DI7fnU4nLMJipKVemm13RdLFVaUeWDdjr/GvxN8bfEC+E/irX7m+CnKQk7Yo/wDdQcCuQZmY5JyaOaTB9K7KVKnRh7Omkl2RjOpKo+aTJI324Poc4r6d0H9szxDouj2ukjwPoBtbaJY1W33xE4AGSAcZPU8V8vc+9PG7aM4rix2XYbHQUMTDmRpQxFShLmpuzPsCP9t1GTFz4EOf+mV4QP1FcP4y/a38d+INOm03QrS00GGZShmt8vPtxzhz90+pAr53x7CvRvhP/wAKom8Wf2f8V7TU00ychVv9OuNhtz6suDuX6dK8qnwxleFftoUbter/AAOuWZ4ma5XLQ8+knkuLl5ppWkkclmZzkknuT3r6H+Cf7Qh8JaLH4T8VmWTTI8m0uhkm3B6qfVOpHpXut/8Asq/szwaBZ66fFGtQ6ZfYa3vY79ZInBHZthH+cVlf8Mvfs1XWfsnxR1KP3a4jP8xWeY47LcfReGxKdvTVHbl+Fx9GSxFCDa9G0cdruvfB3X/FieK7yDRL27VhI0jSbRKfV1yNx+ta3ir9rLTNJ8NzWvhtxfaoyFICibYLc4xu98DtWsn7J37O8b75/i5esndfMiGf0q7F8KP2SPBMgmc6j4rnTnZcTtIhYeyBR+Brwngssk4e2nKoo7RfQ+glVzLFL2eHwnLJ7tJnxQYfEPjPxLPPDaXurajeSmRxDG0ruzHrgDPJr1Kz/Zj+Itl4OuPGPjaG08IaBbx+ZJdapJtkPoqxD5ix7A4r6z8N/F7QdOtLyLwH4R0Twd4c08edqeqCBE8tBwAQvVyTgAkmvkv9oT4+6z8Y/FMdtDPNbeGrFytnZlseYe80gHVj2z0HSvqcHmFXFVOSjDlgup81meU1culbEv3n0vf7zxi5WNXYQNuQMQGxgkZ4OM1Bkjjjn3oY8YBzXe/CP4WeIfiz47j8P6JGscSL5t3eSj93bR5wWPv6Dua9mpNU4uU3ojyIqUnaKuzh0jLgYVnJ445/AVrWvhzxTOglstE1aRDyGigfH6CvuvRvD/wV+CaLp2heGoPFHiCP/XajfhZdsg67cghPoOR61qTftCeMXc/ZLbTreMfdj8snaPTOa+VxXFNOErUoXPtss4AzbHQVSMOVPufArWnjKxX5rfW7fHtKmKZ/bfjC1PGrazH9Z5B/Wvv+L9oXxgGxdWGnzgdthAqw3xzS+UjVvBOk3eevmIrZ/MVjHimD+KmdlTw4ziGyv6M/P6Px34ztj8nijVkPvcN/Wr0XxV+IcQxH4v1QD3kzX3BL42+EWpsf7Y+DGgykn53Szhz9c7QaozWH7MGov5l98IoYG9Ig6D/xxxW8OJMJL4qf5HBV4Hzykr+zZ8g2fxv+JtoPk8TTOf8ApqitWxa/tKfFO2YbtSsJSP8AnrZIf6V9jeEvhp+zF4oupksfhlCEhUvLPOZljQDk5Yv6V8o/tEeJfhDc+Jv+EY+E/g/TbGys3P2jV7cMWumAxhMk4Qeveu3BY3CY2bhTpadT5/GYTFYGXJX0kNg/ap+KERAZdGcZ72SivYPg78UPiv8AEnWhc39tpVpoFu+Li7FuQZD12Jzyf5V85/C74ZXHjfV1uL1nttHhOZphwZMclEJ7+/au8+J/xhtdM8Oj4ffDsrZafAnkT3Vvxle8aH0/vN1PTpRi8Jh6kvY0IK/V9iKNWcV7Sb0Oo/aB/aFmmW48EeBL9hAQY7/UYnyXPeKM9h6nv2r5Sd2bJYkknJJ70rMxOSSfrTMnGO1ethcLDDU1CBxV6zqy5mJRRRXQYhRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABU0TtG6OCQQcgjqKhp6nj6U0B7l4S8Qr8QfBNz4b8RQm4ntkBW4PUr2OezD9a8QlGy5dAxIViAfoa9e+C9rjRvEOpNyqRKv5AmvIJSZLh2Hdif1rjwyUas4x2Oqs3KMW9z65+ETzy/skM97O8q/2iyW4kO4RAEZC+nf86dnH8Jp3gOH7B+yX4di24+03ks598saar8V+ZZo08XVttdn9NeHtOUMopt63HLG7jCIT9BUgsbxxlbac45+VGNdLousP4b+Gvi3xJDsFxY2LSQF1yBIFO0kfXFfPsn7TvxYkzjWraL/AHLVB/Sry7KsRj4ylRasnbU4eIeP4ZNiXhp07nrj2d5DGJZLWeNe5ZCBUS8kjFeVaR+0n8R/7bgbW9Ri1SwZws9pNAgV0JwQMDivYtU+yjUzNYrttpVWWND1UMucUY/K6+B5fbWs+x6XCvGdLPnOnCNpIteHdau/D3iK31K0kKtG3zrk4dSRkH8vzAryL9qbw7Y6R8Z49Z01Qtvrlml8w7eZ0fGPwP1zXoznKH1wa5D9pz97ovgW5k/1v2OVDn0BWu3hus6eOUU9GmfLeKmW05YSGLS95OxhfDL4H+HfG3w3PizX/G39hobx7RIfsrSliqg5yPrXWr+z18KFIE/xO1Bz38uwI/mKn+GBCfs4aXED/rNTnkI9wAK2ckk5atcyzvGU8TOnTnZJ+X+RxcK+H+XZjl1PE173l5/8Azbf4BfBBQDc+PPEc3/XO2C/zWtGD4Gfs7R4M3iPxdL7BEH/ALLVy10rU72LzbSyuLhc43RxkjP1q0vhfxC3I0W9z7wkVwf25jpf8vGe1Pw9yCD5ZTafqUm+C37NTRtHHqHi0O3AmLDC/hisDUf2W/CGtwSN8PfiPFLdAExWOrR+Wzn0DAD+VdDfaVqFgVS/sZ7Zm4HmJtB79fxqvGGjxsbnO4c4I9wfWtIZ7jYO/Pf1IqeGWU4ilfDzevU+ZfGXgbxN4C8TyaF4n0qWyvF5AYZWRf7yt0YH1Fc1hgce9fZXxLhj+IP7OmpnUlWTV/DKi7trth+8MPRkJ7jH9K+NTyTX3mT5l9eoe0atLZn4ln+TVMoxbw1TobnhTxRqng/xjYeJdHlSO8s5RLGXQOpx1BBBBB6V+h138cNe1P4b+HvGmgafp9ta6nFhoZrQAxyjhtvHK56GvzdsrOe+1C3s7cbpZ5FijUHqzHA/WvuTxlEdB0Tw94FtZMxaHp8cLD1kwN349RXi8VSjGFOz96/4H0PAGWxx+YKFSClDrc6VPj58QkGI57CP2W3ApW/aC+JJyF1C1X28kV5UzHccDODTpBJDI0ci4IO1j744r4n29To2fvH+quTp8vsI39D3DwX8YPiJ4g8SGO+1yOGxtYmurtkgDHy0GSAPfFfF37QXxp134x/Eqa/vbiYaVZM0Gn2ZJCxpk5Yj+8epP4V9FfD3WDonj2ymcKIpm8iRc9m4zXyh8XfDzeE/jL4h0QoVSO8d4/dGO5T+Rr6rhapGpWnzb20PxnxIymlgMTH6vTUYNdO5wvf0roPBnhDX/HPi618MeHLJru/u3CpGOAB3Zj2UDkmsBck8nk+tfVX7M0tp4R+FPijxnCq/21dzrpltIR/q0Chzj6lgT/uivqczxv1LDyrWu0fBZVls8xxMcNT3bOt0j9nL4L/Dmwib4j6xP4n17aHksLJykMXHT5eTz3JwfSuki8RfCXTwINL+CPhtYU+VWlgQs3uTjr9a4GSWe6vJLmeZpJJGLMzclj6/nWrpOhXGqw3Nz9otrSytF3T3V1IEjjHuTX5ziM1xVeWs3r0R++4Pw/yfLsPz433u7eiOuHi/4ZMcP8E/Cxz/ANO0f/xNKPE/wrzub4IeFv8AwHT/AArj/K8IgZX4h+GT9Lqjy/C3fx/4Zx/19Csva45bc34mDyzhF6q33nYjxR8JmJ3fAzwuT/1wj/wrlvj1pvw/1H9k658S+HPh9onh6+XUo4fMtIFVwu4DG4DoajTSYryBptD1nStYRfvLY3Kuw99vX9Kq/FV3/wCGLdRtZEYOmqxbgRgj5x2rty3F4lYynCo3q1ueFxVkOS08rlisuirrzufGpxyQe9C/eByaCCG96Mdq/T0t0fi2x9Nfsq6r4j1zWNW+H97cm48Imxlvbu0mJIgZfutEf4GyR+VS3+iaguqXH9na3J9lEjCESplgmeMn6Vo/s2WR8O/Abxj4wPy3WouunQFv7o+9j8T+lWerYC9icmvzjO8Xy42ap9PLqfvfhjltSeClUqt8t9Dmf7C1xsg64ceyYqJvCl1PL/pes3DqR0XP+NdWq7lLgYxTR7Yry/r9Var8j9K/svDzTV395z37QGiv4d+BvguLw7PNHoN08jXkSHiW7ABDyH+I4LAA9MGvmjoc9eK+1/Femnxl+yN4i0ZVDXOjTJqcIz0VT83/AI6z18VSLtOMdOK+74cxX1jC67p6n8xcZYGeDzSrB7XBDwSK+5/hzbf8Kl/ZV0yCyj+za/4nJvLuYr+8EfRF9ht6f7xr4h0yJZtUtoGOBJKifmwr7m+Jc4/tTSdPU/JZ6dDEn0Cj/AVx8VYqVOnClHq/yPV8PMpp5hmSdVXjHU5AkkliSc/Nzz1pAN2COR0pm4kcdua2tU8VeHfhf8M4vFWsaRFq2pX0xhsbOU/IAAMs3tzXw1GjOrUVKCu2f0FnGbUcmwjxFRaIy+FHJxQQpGd3FczD+1bpUqBdT+FulPx8zQy7cn8RXUeDfi78PfiX4qt/C0Hg2fRL68DCK4WUMgYKTjGe+PSvQq5Lj6MXOdPReaPjcH4l5diKkYOLTY36VJaxC4voIJZGRJZApPoCcUy6ha0vJrV/vROYzj1BxTI5mjkSRThgc15DfY/Q6jc6PNDqij+0x4/1XwXYW3wn8Np/Z+nXFolzeXMTkS3YYn5GP93jn1z6V82+DdGg8R+NbPSrqcxQysS5UckAZIH1xivcf2wYA/jrw1qXBE+mBdw77W/+vXivw+fy/iRpGD9+cJ+YIr9OySnGOWxnSVm1+J/JGdVKk8wmqzvqd/8AEXx6dEsG8DeGIvsFvCoiuHQYJHXYvf0ye9eLyMSxJPPrXd/F6za1+J10zf8ALeNJc+uRj+lcGe9enhKcY0k1uzzMRJubQyiiiuk5wooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKUdKTvT8fLwKaA9u+GCNbfA3xXf5258wA/SPFeJg8g+1e7+F4vsX7IutXnQztLjPf5gteEKh34riwrvOpLzOyutILyPsm0xa/s++A7PIGbTzG/FayEmHcitXxXGNN8I+ENLB4i0qJgB7qK5QT4PINfmlen7SrOb6t/mf1bwhTjRyqjHyOn8S3Qt/2WfGU/G6Ty4frl1/xr45PU19Y/ECUW37IGov0+1alHEPfnP/stfJx719jwrTUMLN95P9D8D8RqvPm8rdCeyXzNQgT1kUfrX1i9xhlUn7kaJ+S18weEbZbvx1o9qwyst5Eh+hYV9H6xOqeJL2NOFSUoMe3Fc3FEeeVOPr+h9X4Q017avPyRaecbTn0rmP2oJFW18D2g6rpzyHPuy1ppKXkVQSckD8zisD9qSUL4x8OWWeYdJj49Mn/61eRkNK2Ph6M+j8U6v/CdGPmaXw2uXX4O6VbbsBbidx+JX/CulWbnr9a4XwJPs+HGnID0Zz/Kuh+0kA/N1rlzGhzYqo+7Z9RwUlDJaH+E0Piv4n1nw38B9Ak0HVbvTbi51SbfLayGNmVVHykjqMmvnufx941nOJvFmrvnnm6fn9a9k+OTEfA3wQueZbu8k/IqK+d85PbFfYcP4WmsJFyir69D+fuM8XU/tarySaV+57p8IvGGuajpWs6Pq+oz31oFSaPz3LmOTdjKk9MjrXfeeOOeSK8i+ElpdLpGtaiEYQI0UZftkknH5CvRBOcDk+lfN57Qj9bkoeR+zeGc5VMoTqO7uzprqfb8GfHz+uksv5mvjw19WXtz5fwK8cyM3DWaRjnuzdK+VGU56V73C0OWhNef6I/L/E9p5tbyR6l+z74eh13486M97CJbLT2a/uAR8u2JS38wK901vVn1nxJeapI+TcSM+fbtXnnwJsG0b4ceKfFjsI3uNmm25zyckF8foK2hclRkN04zXjcQTdfFNdIqx934V5XClg5YuW8tDtPC8ds+qTXd8AbWwtZr6bPTEcZYfrgVnS6hBrPgfw34htcBL2xEcntJGcEH396wfFOrSaB+z34lvUJjl1WSPS4Gzyylt0n6Csv4T6l/a37P9/pzjMuh6iJkOekU42kfTcoNccctf1F4jrf8DqxPEPJxXDC83uWtbzOrjufLmSVHwykFTnocgj+Vcf8AtU6RBca34b8c2aHZq9h5c7f9NY8dfwI/KtYXIXufTmtDx3AfFf7KOp26qHufDt9HeKO/lPlGx7fNn8KrKJvC4yEuj0+86PEvK44rLfbRWsGfKJ4bNfSfwmk2fs8sM4B1t/8A0StfN20g88mvoH4ZXIT9nxot4LjW2YrnnHkjH6ivr+Io82Da8z8h8P7LOKV0das2O4NM+JV48f7KeprFIU87V4o22nG5doOD7VkNcnB5IpnxGulP7LskJPzSa4oHviIV8Tl1G2LpN90fuXiDNPJKtvI+bmB34AyPak6Hn8q6DwboeneI/F9ro2qaymkW9y3l/a5Iy6o38IIHOM16LcfAzTI76S3HxJ0lGRijebazrgjr/DX6NXx1DDvlquzP5rwOU4zH3eGp81ux5JZX95YXK3FldyW8q9HjcqR+IrudR+MHi3WvhpdeCtYukvLWaRJVnkH71Chz97uDXR/8KEtW+58TPDT/AFWYf+y08fs93UkZNr8QfCcp4AUzOhP5rXHLMMvqyUpSXMttD0f7DzijTcfZyUXueKkjfmnLkNkVJe2r2eozWjOjmKRoyydCQSMj24rd8C+Hp/FXxI0Xw/AmTeXccTZ/u7st+ma9SdSMYOfTc+ehCUpqn1bPqm1g/wCEX/Z/8HeFWTybmSD7fcx4wdz88/nWM83IAPt1rR+IupRz/EC5trdybazC2sXsqjH+FczGzzOkS8szBR+PFflVeDqzlUfV3P644ZwUMvyylTfa7O2mjsbV/CejySKLzV4L+YDoTtQMn6qa5hZ8jKkbetcj8ZfEo0n9onRbewnOzQILaAsDwGwC4/Uiuhv82+qTRqflLFlx0wcEfzrrxWXulRpVO6PnOC88+u43GUpvaVz0L4b3UFxrl74euzutdVs5LV1J6nHH6E18YeINNk0fxTf6TN9+1uZIT/wFiP6V9K6JqzaZ4jsdQBIEE6ucegPNeb/tKaAmk/HC41C1i22uq28d7GwGFJYYYD8R+tevwvP2deVJ/aV/uPjvFrLlGrDFxW55PYOV1a1b+7Mp/wDHhX2f8QrhzrthMzAGWwhf/wAdr4rgJS6jYno4/nX2P8SJF+1eHpR/y00iAjH+4K6OKqfNKl8/0PN8J5JZhP0MNJ8t96sL47k3HwR8K3PJMV7cRZ/BasLLz1xVb4s4uP2a9OkJy0GruPpuX/61eBlNPkxtOS7n6b4jwU8mm0fNx7/Wu++Cl39h+PXhibcBm9VMk4+9x/WuBwSK6TwBObb4n+HrjdgR6hAxP0kFfouLXNQnHyf5H8yYR2rQfmvzPqXxQxi8aapHnpcvx+NZHnEDtxWr8Rh9n+JmqL91WkD8e6g1yhn/ANo1+Swo3SP7Ky6pGpg4PukRftUj7ToPgXUcZ32LqW9T8pr598MXP2TxppNznHl3cTf+Pivoz4+x/b/2bvB+p4y8N0YSfQFSP6CvmS3Pl30L9Nrqf1r9D4ed8ujHtdfifynxXR9hm1WPmep/H62EXjTT5wMeZZqB/wABJ/xryM17v+0PZ5Xw7qKjKyQumfxBH6V4QRXq4N/uUjwMT/EYlFFFdJzhRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQADrUi5yMVHUsY4z2poaPftRYaX+xhYxj5TeMo+u6Qn/2WvCtPi+0avbQdTJKqfmQP617z8ToG0v9lzwfYOMM6xn/AMdLf+zV4r4VtXuvHOkW6Dl7yJR/30K8vBy/c1J+bPQqRvWhD0Pq/wCKcgg8TadZrwINPhjA9MKP8K4Tzju5NdT8VbgyfEu6jzxEkcf5LzXFK5L5r4SlC8Ls/qXKaipYKnDskbfxZuvs/wCybpNrnBudW8wj1wGr5gJ4r6L+PDNbfBDwNZA4EpknYepIH+Jr50xzivs+H4cuEXm3+Z/OnGlX2mbVWb3grd/wn2ksOq3KMPwOa9xnuGkvpnZssXY59cmvHvhlbi5+KOkROMr5pY/gpP8ASvUnlBmYgdWJrgz73qsY+R994Vv2dOrPuzRtZS1/CP70ij9RWB+1JNv+M1rB2h0u3XHp941taSpuNdsoVGS86L+bCuS/aOma6+PupRk58iGKEfgv/wBeuLJaf+3J9ov9Dq8Tq7lhacfM0vCG+HwVYDsVLD862zNzyfwxWPpS/Z/CekJ/ett3/jxq1vPXI9M1zYmHNWm+7Ps+Gqyp5ZQgt+VG/wCJtC0rx54W8PafqnjK20e10uKUCFbWSeRnkkJLcYGMBe+etc4nwp+F9qc3fjTWr72ttOEXb1Z+auxWOpzxBrbT7qVCMhooWYH9KLrTNXs4VmvNOvII24DywsoJ+pFaUsZiKUVTp1LLtoeFieEMoxWIlWq6ybu9TZn1Hw9pvhK18J+EtNms9KglNxJNcsGnu5TxvcjgYGAAKzPPLLuB4+tZgf5evFdt4F0jRr3SNZ8SazBc6jFo8QuP7LtSFkuABn7x7CuetFzlzyd2z6GFTC5LhOSlG0Y62OD+JclxpXwwthNdPE+rzZjtum+FP+WhHpu4H0rxDb8wJ6Gup8eeNtT8eeL59b1ILEvEVtaxjEdtEvCxqPQD8zk1X8F6A/if4gaPoMPP2y7SI+yluT+Wa+zwNBYLDWnutWfzrnuZyzjMHW/mdke8QacPC/wj8L6DyJ7mD+1Lpe4aT7o/75x9KzROQcZrY8d6rHqXxB1GaEr5ET/ZoQv3VRBtAHtxXMtLkEg9vSvi5t1pOo+up/ROQ0fqGBp0I9jf+Jfgjx14o+H3hXRPCfhPV9Ut4o5L+5uLW3Lx+ZJwqg9OFHP1qr8HPhx8SPDGt63aeIvBms2Ol6jpc0LyzQERpIo8yNm9PmUDPqahi8U6/bQrDBrWoJEg2oiTuFAHQYzTX8U69KpD63qBDcMpnY5HvzXfHGVFhvq3KrHxVXhCrVzH+0XW969/+ASNNtUDv0wPzro/Bwi1e9v/AAtczGO21iyltGPbftLKfrkfrXErLztyemMf1rR0TUm0vxFY6ih+a3nWQfmM/pXmuly69UfoeYWxeFnQl1VjwDULWWw1a5sphiSCRoj9Qcf0r1n4b4j+Gt2+772oqNv0jP8AjWT8dtATRvjTqT28YW1vwt7D6ESDJ/XNaXgAGP4WzyE/e1Ef+i6+szCsq2AU11sfgnB9J4bPlTfS50rTZBqH4iAN+zpFLk5/tzAH/bEVAJMjA69ag8f3Ej/Aa2tgp2HWWbd2z5Ir53BU7Ymn6n6xxviOfJ6sb9jxWKQxsCDhgSQR619JaRpupeJfAWk+I4ZLSaeWExXEf2qMSl0JG4qWySyhe3Y180MCOOORmum8ATvF8RdF+Y7RdKcelfW5pgvrNO97NH4nwrntbKcYp0tVLT72eubtrlGPQ44FWdNbdrNqOWPmA471mzSFruZs9XY889zWh4eBk8V6cgb706r+tfFOnbU/o+viPaYaT8v0PA9XYPr16yjANw5H/fRr1j9m/TYX+J914ju3VYdEsJbwZ/v7dqfqc15Xr0fk+JdRj/u3Mg/JzXs/wytTo3wN1rWSuJNVuUsoj6ovLf59q+xzOpyYJpbysvvP5v4fwX1rNoweyd/xNO5vGur2W5lYl5XLMT3yf8iug8EWSat48060ndhAshnlIHIjjBdj+S1xgkwR9Oa3fC/idvC+svqENjb3ZeF4HinBAKuMMM+4yPxr472Vlc/pDF1aksHKlRXvWsjwnxdrM3iD4iavrMrZa7u5JQfYscfpivbIZZLnwV4e1kvlLqy2Ej+/GxVs/mtbkevfDCc41P4QaJIpOSbeV4yareIdd8ITeGrLSPCmgXekQW87z+XLOJVXeMEL3A4Br1cdjIYmlGmoNWPzbhPI8xyjMXWq2cZ72McT5U5NWvjzbnxB8FPCHixfnls5JNNnI/hGAVJ+uKx1k3DGa660tU8T/ADxn4ckO6a1RNStl64ZCc4rz8NP6vXhV7P8HofTccYdY7LZ9XHU+WR/rQTX1145nWTQfBs4YndosWT64Cj+lfIzLhgK+otbme6+FfgG9J+/prJn/dcj+le5xGrqk33f5H5t4Z1PZZjJeRjrN3Jqp8Q5ml+AMkJf5U1RSF/4BzTBJ9aqeMpHufhDf2y42w3aTn3yu3+leJgYcuJpvzP1XjOftcnqryPDQcAirek3Bs9cs7kHmKZJM/RgaqO3zH1pUcB1bJ619/KN4tPqfzFSlyyTPsD4qSofiA88ZBWa3ilBHfIrifNrQ8Q6g+pWeh38jcy6XAxP4YrDD8cgE1+Zqly6eZ/WuSYq+Botfyo634nRrffsb202dxtNQT8CXI/rXyoxOc+lfWt/ANX/AGPfFVsfvWU32nn2YGvko45A7nFfWcNv/Zpw7SZ/PvHtPlzWUu59A/GfF58CPB+ojkkx/N7GH/EV89N92vo/xvb/AG/9i7w9qQ+YwPDk+nJSvnBuFxXp5b/Ca7N/mfJ4v416DKKKK7jlCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigA71YgTzHjjB5Zgv61XrU0CA3XiXTbdQSXuY1x6/MKmcuWLZUFeSPoT9pZVsfAPgvTBwVhDFR7QoP55ryL4RWf2/43eGLXGd9+mfoDmvUv2tHaLxr4e07kLDYn5ffzCP5AVxP7PFot1+0LoGekTtKePRTXkUny5dKXk/1PVprmx0Eu6PSviLdeb8UdabdnFyQPoABXNiT5Sc9BVrxZdm58datNn711J7/wARH9KyVYsdo6txXy1Onamj+jqFXlpKPkaf7R8vl6B4G04cCPTPMI+vevn0djXvP7TbBfGPh6wJwbfSIlPtnmvC1hYng598V9dkUOXBQ+f5n88cST9pmVVrueg/Be1Wf4krcMOLW0nnPtiMj+ZFdZ5uST3JzUfwj8L3ekeEvEHjnVC1tZtZPYWm9SGuJZCB8g7gAHNVzJlsqDXkZlJVcQ3HWysfqHANOWHwTlNWu/8AI6zwYhufiBo0I/ivIwfzrzf423X2v4/+IXBzi4CD8FAr1L4UWz3vxY0s4JS3ZriQgdAqnn88V4j4yvV1v4sateq+5bi/cq2O2/ANRk8bYqbfSP6nm+IOJ9oqVNPW56jqVsNPtNKtOm2wiYj0yM1SEoyMgGtnxyY4vFKW8bArFZ26/wDkMGuaLkkDPcVx251zdz7nL58mFhFdkdD8WfiT4x8KXfh3RPDutS2Fq2iW8zpCqgl2LgnOM9AB+FUPhj4+1rxjqOo+EPFer3WoHUYM2b3MpYxzpkrjPr0rC/aCQwfEHSIT/Botqv6GvN9E1W40bX7XVLNyk9tKsqH0INe5hcDSrYCNorma3trc/Gcbm2Iw2cSnzuykeuSF4pmilBSRCVZT2IPI/MV1Pw98Sr4c8b288zAWU+ba6Vuhjbg5Ht1qv46gtLy4sPFelY+wa5ardAJyI5cYkX8GB/OuSDnd3zjt614fs1OLT0/zP2enioYzDJvVSRzHxY8HHwV8VdV0dFK2pkM9qSOGhc7lx+Bx+FdN8BbJLbxJq/i+ZCyaJp8ksZ7CZxsT9TXT/Em0Hjr4Hab4rTc+q6AwsbxiMl4D9x/wNZ3hGOTw/wDs+4K7JdcvjIxxy0MfGPpnkV688a6uX8r+K/K/1+9H5LhMl9nnns2vdTv8iubgsxZicnr710Hhi202eXUdS1uOSbTdNspbqZFfaX2j5VB7EnArlkiuJX2xQSuf9lCa0/E92/h34Fagjho7rWbpLYKwwfJjyxPPvivKhQ9pONNdT9TzrNfqmDnUT1S0Ix8YfhrGuB8MblyP4m1I8/8AjtJ/wuvwADti+FQIP/PTUm/+JrwsmnJywFfSrJcL2/Fn4rLi3M3vVZ9B6pdabqWj6Z4j0qxWwttQjcG1WQyCJ0bBGT7EVlKxJ6jpVv4XaZqHjH4RXuiaZB9ov9MvVuIo9wBMcgIfGT6gVtj4XePxIB/wj8w758xMfzr5nExp0asqbdrH7FkOdQr4GEqslzepifGm1k1v4UeEPGCt5jwCTTLgjtt5TP4ZrG+Hubv4SapHENzWd/HNIB1VGVl3fTOB+NeqXfgXXx8AfFeg67pbWzRBNRtGeRT86cMBg/3STXz78P8AxjJ4I8TG6ktlvdPuU8m9s2OBLGTyPYjqK9DAJ4vBSpU9XF6fmfn+YYmnlWeLFrWLO38wjjPbFdDouo+Hrrw5e+FvF0E82lXbiRJrfBltZQMB1z1BHBHsKnXQPDHi1De+AvE1m+75m0vUX8ieLPYE8P8AhVO98AeMtPfbPoV04POYAJAf++Sa85ySlaT5X9zP0WWOwWYUHFyTTM1/g/8ADOb54vilcJ6CTSH4/JqsaN8LvBOi+IbTVYPiZDc/Z5RKYn06VC2O2cnFQt4a8TpkPoOogD/p3f8AwqBtI1mPcJNLvVx1zC39RXU8bXcWnUueFDhPK4zVSG613HyyqbuVkOVLkj6Zrc8EEP8AEnRI35VryMfrXNPa3sQ3PazqvYmMj+lbvgQP/wALO0Ispx9tj6jHeuGrFcknfofXSxCjSav/AFY8b8aweV8RtbhGBtvphj/gZr3bW7Q+Hvhr4S8Ln5Xjs/tkydw0nI/QmvMb3w+3iP8AaRuNFHH2rWGR1xnC+Zkn8ga9E+Impi/+IuotE+YYH+zRdwFjG3t9DXq5jV540aS7Xf6fqfmnBeFUcZWxEls2kYG89utdNpPgfX9Z0eLUbSXTxFKSEW4ukhZwOpAYjIrkVl3MAAck4HvWb8YdQntdc0rQd7R/2bYohReNrN8xz71yUMK69RUoOx9rxHxBLKqCrQVz0af4aeOYeV0KS4HXNs6TD/x01kXHhrxHaZF1oN/Cw/vQGvFbLxZ4k04D7FrmoQAdFjuHUflmu58EfFvxvb+N9Jh1DxPqE9i10iSwyS5VlLYIOfrXZUyjFQhJqSaXqfK4XxH55qM6e5uF2VtueR1HpXbfCzUYIPiHBYXZ/wBH1GKSyk46714z+X61y3ia2Fh4s1G1x8qTsY/90nI/nVLTdQk0/Wba/hJ3wSq4x14Oa8mcPaQ06o/QatVYjDNvaSPMPGWiTeHfiBquizpsa1uXjx7ZOP0xXvc8nm/s8eAZgfuJNET/AMDJ/rXHftJaOLf4n2niOHHka3YxXQKjjcBtYfyP410lhIbn9lvwvKpz5F9cRk/l/jXrZhUdfB0ar/rSx+UcJ03g86qUn5mKJcZ57mtG6t0vPg14yYqC8EMEqk9R8+DisIyDk5rrfCdo+seEfF+g2+17u+0w+RGTjeUO44/CvMUeScZdmvzP03PpOrl9Wmt7M+aX+8eaQY4qaa3kilaN1KspIIIwRTBGc4r7ta6o/m2UXF2Z9HXUSr8LPBl4vJm08q3/AAE1jeZ71qmUS/s/+CJhyUWeJvXhzWB5nNfBVKdpyXm/zP6T4dxNsupeh6f4aP2z9nf4h2nUC0LAf8BJ/pXyN06+tfW/wrdbzwx4z0lhlZ9Jlfb7hDXyTIoU49K9jh33XWj5r8j8s8Qov67GfdH01ap/a/7ANyo5aybJ9tkoP8jXzC/X8a+n/hgJNS/Ym8b2KfM0YnIX67T/ACU18xOByc969TL371aP94+JxW0X5EVFFFeicYUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAL3rufg9p6ap8c/C9lIMo+oRlh7A5/pXDDr0r1/wDZq08X/wC0VoRZSwt/MuDx/dUmufFy5aM35M1oR5qiR0n7XNzHL8cbezQnMGmxZz23Zb+tUP2WbLz/AI0tesoK2djNLn04xWf+01em6/aS1xCTm2SG2/75jH+NdN+yrGV8UeKLrj93pDc+mW/+tXk4p+zyltfyr8T2csip5nBPuYmqTmXW7yXOS88jfmxptnPEuo27TNiMSoWPoNwz+lU5JS8zP/eJamZOMCvJVNW5Wfu3tLw5eh6p8RLz4P8Ai/xi+v6r/bupypBHBHb2pWCIBRjljkn8AK5m28QeC9FUp4d+HOkxtjHnahI10x/A4A/CuQ3D7xY/4UgDO/A3egHr+FEaTjBQ5nZdLs8WOUYFTdXkTkzode8X6z4hCLqE0a28QxDa26BIovoorGVtzBc988+ta2jeD/E2vzRrpWj3U6u20SlSqD/gR4rrjo/gT4Yw/wBq/EHVbfU9TTJi0OyfeS2ON59M/wCTU88I+5TV30SOmvjqGBpXm0kugWFyvww+DOq+ML7MOr6vCbHS42PzbTyz46gf/W9a+ctCVr/xjYROSTPdxqxPu4rd+I/xG1n4h+Jzqeo7YraLKWlnHxHbx+gH8zXJ2d9PYalBfW5VZoZFlRuuGU5H8q+hy7L3QpTc/jnv5dkfj+eZz/aGLVS3uI+kvHfhjWLn4jX0OmaRe3EaCNFZIiQcIOhqrZfC/wAbXGJJdFazj6l7x1iAH4mvMtQ+OHxN1JSk3iu7jU9RDiPPHsK5W88W+JtRJ+3a/qNwG6iS4Yg/hmvOpZNiuRQlJL7z6iXHcYQUKdPpY779oe6guPi+EguIZ1gsLeHfC4dcqnIBHHXNeTq2COBTpWZ33MxY+pOaaB9RivoMNQ+r0o0ux+fY3EvFV5V3pzM9j8A/E3wppvw3bwp440jUdRt4Ln7RZGykVDHuzuUlugJycCtK5+KPwmiH+h/D3Upz/wBPGoFP/QQa8M5xjOaQyHgAVxVcnw9WbqO935s9WhxJj8PSVKEtEew6h8Z9HGiX2m6D4DttPjvYTBMHvZJdyn2IHNVtN+PXinSPDNjotnonh/ybKIQwvLaGRwv1Lda8uitrm4/1VvJIT/cUnFaEPhjxFOcQaLfP7CE0/wCzsFBcjStvq7/mZVM1zCtP2vM7+h2t98efiJdxGOLULWzjP8Npaon9DXG654s17xLtOt6lNd7Mld+OCetTp4G8WSHCaFeD6pj+dSt8P/Fqxuz6RKoUZOSM/lmtKMMHRl+7UU/kYVa+NrxtUlJo5XNOBIOaV4yjFWGCDjB7UIhdgqjJPQV3p9UebZ3t1LllquoafuNhez2xbhjC5XP1xV3/AISvxIVx/b+o4H/Tw3+NUhpV6P8Ali35VHPZT2yZmQqPWsuWjN6pNnXyYmnG+qRek8TeIJo2SXWr6RSCpVpmIIP41mLIQCdx/Km8AjBNB+YY5rSnGEPhVjmnOdT4ncfHcSIQUcqR0wcYrYtvGHimxUJaa/qMCDoI7hgP51h7T0qRFBIA3Y74pThGW8blQq1IfC2vmdNH8S/H0eNni3Vhj/p4atC1+MPxFtXV08VXrFenm4f+YrjBEXTKB2IJ4A6CoGyGxzWEsLQnpKCfyR0xx2KhqqjXzZ6tB+0R8TIcebqlncgdprKM/wAgK1rP9pbxnBIjzaL4cmZDuWRrQhs/UNxXiscbSyKiAszHAGOprcPg3xOVyujXTD1Vc1zTy/BRVpwSX3HTTzXMH8NRs6Dwz8SJ9B+LT+PLnS7e9unkkm8guURWbPI6+tdvP8afAOp3Ly6l8MBGzncz22oPkk9T0FeRTeF/EcK5k0O+Uephas6S0u4nxJbSp/vIRU1suweIkptapW0b2+TNMJm+Pwafs5NXd9j3Kz+Ifwhkukll0HX7bawIUTI44PfvXl3xB8RxeKviBqetwmTyriTMYfqFHTNc0VZTyMEdaZ17HJrbC5bRw0vaU7/N3DMc+xeYU1TxDvYN1SQSMk6SI211YMD6YqPbxn0pAcHoK7+ljxouzTPqDxX4f1XWrXSPE2labcXltfadE7vAu7a4GCDjv3riJrS7tJdl1bTQEcFZEKkfnXn+ifEbxt4diSHRvEuoWkaDAjjlO0fgciuxtP2h/iCm0am+l6so4P22yRyR/vYzXyzyrFU9INNfcz9Oy/jmhTpwpVoNW0udx8VYYvEn7Mfh3XFAkutGujZyN3WNhxn24SqvwVng8V/CfxB4BLf8TG2f+0rBCfv4GHUe/wD9asLXfjxF4j+H+o+Gbjwdp9il4AS9jIVAcEHdtOfSvMvDHibUvCfiq013SLgw3Vs4YEdG9QfUGtMPl9aeDlQqqzTuvzPDxOdUaeZxxmGej3PSJUkilaKVCjodrA9QR2NT6XqV5pOqRX9hcNDcwtuSRDyD6fSvQUtvDXxm01tf8JTW+n+JFXdfaPIwUSt3aP8Az69K8/1XRNU0W+az1WwmtZU42ypjPuD0x9Ca81T1dOpo+qP1XCZlRx1NSi736HT3U3wl8VSNeeKvCN3aanNzPd6VPsSRu7bG4X6AGsWX4VfCrVLwnSPHV/p6dRFqFoGOP98EfyrCLELwTzz1pNzE4OB61UHXh/DqNfj+dzzsRw3l1Z3dPVnbeKLvwxYeGdG8I+Frma6s9MVjLeSDHnSNySB2Ga5AN61Bk5HA4pdx74qVTaWruz28LGOHgqUFoj1L4Kvv8YalZjpcafLH9eD/AI18uapD9n1i6tx0jmdPyYivqT4HQyf8JfqOpFCtvaWTu7EdB/kV8vaxMs+vXs8f3XuHcfQsTXoZGrYisvQ/NOP5KU6b6n0/+y+Y9R+C/jzRpF3MY3YL7G3kH8wK+UpRsdkbgg4NfU/7GqSXWpeLbMqfKltEB+rNt/kxr5l1y3+y+JNRtiMGK5kT8mIr0sHZYutBeTPg66vSgzNooxRXpnGFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFOAB6igBQMjOK+tv2YfDlp4Q+GOvfFzXIzGgjeO2dhx5SfeYfVvl/A18veHdEu/EXiWx0PTozJdXs6QRKPUnGfpX1p+0trNj8PPgb4e+EuikxNLCgm2HGYU6n/gb5PvzXmZlJzcMNHeW/ojrw0eVOo+h8p+KvEN74u8bal4kv3MlzfXDTMT2BPA/AYH4V7p8N9Nm+HvwKvvFtwHj1TxIv2Oxjx92Afek9eea8F0IaU/iKyTWZpIrAyqbh4l3sFzzgfSvpLxB+1F4Qt1tYPDPw9iuvsUQhtZNTI2xxjgAIvTjHeufOIVp044bDwvFvX0Wx7GQV8PQxH1nEvbb1OM0zwh4m1tz/ZeiXtx/tLGQPzNdhB8GtXt7cXPibXdJ0K3A3M1xMGZR9PWvNvEX7RnxQ19mjttWi0e1PCwabEsQA9M9f1rzC91XVdSmL6hqF1duTndPKzn9Sa5aeVYuol7SSj6an02K45S0pU7+p9IzP8AATwtLnVPFF/4lnUf6mwTZGT7kf41i33x98IaKHj8D/DOwhx9y61NvOfPrj/69eBRQXU7qkMckjHoEUmumsPhv401IKYtCuYkP8c/7sH866P7GwsNa0nL1f6Hz9fibMcTpB2XkdBr/wAePiTr9u9q+u/YLV+sGnoIQB6bh82Pxrzqa6uLud5riZ5XbktISSfxr0e2+DGt5B1DUbS3HUhfmI/lVqTwF4L0Vx/auv73HJRpFXP4DmuylUwtBctGP3I8erLE13++k36s8nwxzk8VZstMvdQuVgtLeSR2OAAua9El1X4b6VJttbEXbDoyRlx+JY1G/wATrG2/5B3h+IY4BdtoP4DB/Wtniakl7kPvMlQpxfvSI9K+E91fbFuNRETN1CR7gta1x+z94waJpNHls9RUchA2xz9Aaw7j4veJx/yD4LGxX1SLefzbNZ138VviDeQGGXxTfpGRgrCwjGP+AgVzqGOcr8ySNHLCJWs2yj4g8EeKfDLZ17QruwXpukj4/MVladcW9rqCTXVlHdwqcNFISAw+o5FNutY1S+GL3Ury4HpLMzj9TVPecivRXM1725xcyUrxR794Ms/hp4ktPIstLtYbpl2ta3BLP9VJPP1rN8VfAjUlWS+8KbrlB8xs3/1g/wB0/wAVeMw3U0EiSRSMjpyrKcEH2Ney/D34/av4fljsfFEB1fT+FEvSeIex6N9DXkYjDYqhJ1cNLm8me3h8ThcRFUsRHl80cBouva94J1tomgaIo2JrW5j6n09RX0L4B8deGfF3lWb3KafqbYH2Sd8Bz0+RuM/Q8138mifC344eGvOhkt7mUJxcQkR3NuT0BzyfxyK+ffiD+zz4w8EySano6yaxpKEsJ7dT5sQHd0HT6ivNniMNmP7uv+7qHdTpV8B+8ovnpnv3iHwz4yttLNx4U0vS9RnVTutb7cHPHVSCAfoa+dfEHxN+IGiavJZ6z4bsdMuEPMU1o6EfTLVrfDH9pfxl4AuIrDXrdfEWkJhPs92xWaJc9Ek6/g2a+t/DnjT4CftEaIuj6lb2ct6w40/UQIrqPg58uQEE4/2T+FctPD1ctlfEUlOP8y3Jr42OKV6c3GXY/N3Ur1tR1Ke9MEMTTOXKQrtVSfQdhVWNikgYdQc17/8AHz4B6V8PPG32bwhqk97ZSp5ggugN8OT90MPvexrwSeCS1maGWNkkQ4YN2NfWYXFUsRBSpvQ+frUatKXNNHX6bere2IIOXHDc81LcWkdzA0Ei9e57VyemXz2V4HXBHcHvXbxGK7txNGchua4cRTdKXNE++yXGQzCh7Kpbm2+RxM+nTR3hgxyPuj1rS0LwprWuagbOyspG2nMrkYEY9Sa3r3TEu4CQu2VRlWFem+APPt/g1qcknyzG8KF+5GF4pYjMnToucdzLLOEIYnMFRqNqD10/I5CTwHoNtbLauGmlA+aZWwSe4HtVMfD7T3bbbNcmQ8Km7cWP5cV2MVrLczrDCjPIxwFAycmtTxPf2Xw58LCWeSObXbtf3MI5EI6bq8SljsVOajCTuz9Nzbh/I8DhnVr0YpRW/Vnl/iS207wdpp0e2CSalIMTydSn+yK88mA8xtmSPerF9fXV5qMlzcSs8rkszNyTmmW1rPe3KQQRs8j9AO9fWYem6ULzevVn4Pm2Ojjq/wC5hywWkUiTSr46bqkN8IUlaFg4WQEqT2zXrfhz4p+KNQvYdO0zwjb6jcMRiO2V97flnFdp8Bv2WP8AhZdpca34l1qSx062kCfZbVMyTnqfnbhR26Gvc9e8ZfAf9nvTJdD0aC1l1CMkNZaewmuXIH/LWY5/U/hXiZjj6FWXsqVP2k/wQ8HRqUdak+VHK6Bo3iaXTxL4l0i106V1DLbRTGVh/v5GAcdq4rx5498FeFQ9s4ttU1EZH2aFVIU5x8zgYH0rzb4kftCeMPHt1JZ6bGNC0uTKizsmJdwf779W+gwParvgH9m7xl4uih1TXg2iabJh904Pnyqe6r7+p/KuCnl6w69vj58q/lX9anqyzGda1HCxv5s811zWdR8aa8n2bSoImJxDbWVuB+GQMmvQPCXwOu5Cl74sZrdOGFkh+c/7x7fQc173JoHw0+C3hjzp5Le0kK4M8uJLm5I6gdx+GBXz74++OWq69JJZeGo20vTxlTJnM0o9Sf4foK7qWOr433MJHlh3ZzVMHh8KvaYmXNLsiTxz4V+GPh+2lT7TeR35U7LW1mD/ADdtwYcD8c142+wsSgIHoeadLcSySNJJIzs33mY5J/GoixzXuYejKlG0pcz8zw8TWjVleMbLyNPTfD+tavKsem6Xd3Tt0EMJb9a7PTvgl8Qb+IyS6QLFAOt24TP0FYPh/wCIvjTwxCINC8Q3lnEP+WaMCv5EV22nftEeO4B5epDT9UjxyJ4AjH/gSYNZYl4q16KXzKorDv47nLa58MvFfh+ze5u7WF4l+88MobH4VxoG08rx617jD8dtLvxs1zwooDcMbaXK4/3WBz+dEd/8EPEMjNd2h02VuMlWhyeuflyKxpYqvFfvofcXUw9KT/dyPGbLUr7TL2O7068mtZ4zuSSJyrKfYivYNC/aO8TRWS6f4w0nTfFFmqhQbyMLKoHo4/njPvV6L4MeCPEUbyeG/GB34yELpMB+HBrK1D9nDxpBE0+m3VhqKgZCq5Rz+B4/Ws8RUwOJ0rr79H950YeWMwrvQl9x1dv4++AviO3C6hoWseGbpjy9rMZYwfoc8fgK2rb4c+CfEcQbwV8S9MvJz0tr0CJ68B1r4c+N/D0Rm1Tw1fwQLx53lbk/76HFc2DNFJjLI6++CK5P7Hpz97D1X99z3cPxfjqDtVV/U+jdV+EHjzTJM/2N9sizxJZuJRVKw+GXjfUbtLeHw9dozHG+ZdoH1JryXRPid4+8NHbo/ivU7ZB/B5xZfybNbV38ePixfW7QS+Mr9Y3GGERVCfxAzWMsqxqdoyjbvrc9mnx1Bx96nqe6eNtU0j4K/BHUPDMGoQXfivWlKSiBuYFIwT64AJHPr6V8jfec5qa6vry/u2uby5luJnOWklYuzH6mus+G/wAN9f8AiP4xh0bR4WEW4Nc3bD93bx55Zj+eB3r1sBg6eX0pSnK7erZ8VmeZVczr88j6u/Y18NSaZ8M9W8T3MTKL+8AjZhjMcQOSPbJ/SvjLxVOl14z1e5j+5JeSsv03mv0W8fa1ofwS/ZmubbT9sK2tidO0+JuDJM6lc+55ZjX5rTNvZnY5YnJ9648olKvUq4h7N6HPi7QhGHVEHeiiivdOAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKePu0ztVm1he4lSGJS0jsFVQMkk8AUbIa3Ppj9jjwDHq3jzUPHmqQp/Z+iRlYpJeAJ2XOf+Arz+NeSfGnxxL8QfjVrevrI7WfnfZ7NCfuwp8q/ngn6mv0C8DfC7SfBf7Klr4F1DV00abULMy6hfBljdXl+aQAt3AIXnpXiMuk/safDGNzc3cfizUIuPLaVr0vj/AGRiMGvnKOPi8VUqcjk1orI9CVO1NQvY+O9P0TVtWuBDpOnXd7Kf4LeJnP5CvTdD/Zp+LetvEZPDh0yF8ETX7iIY9hXr+p/ti6DoWkrpnw3+G9pp8acRvNtjRB/uRgHP/Aq8n8T/ALT/AMW/EcrGLxB/ZEbceXpiCI/i/U/nXeq2Nq/DBRXmZKNGPxO53Vn+ybb6TCbrxv46tbNAM7LdQv4FnqpNpn7N/gu3ZZLv+3rtTjmR5yGHb5dqgfnXzzqWva1rNy82rate30jHLNcTNJk/iazt7f3jVrCVpO9Wq/RaDWJpx+GH3nvt98dfDGmW5t/CHg6KE54dwsS/+OjP51xes/Grxpqe5bea10+M9raIZP1LZrzXcfWjcx71tDA0IO/LdmcsVUl1Ne+8Sa7qbF7/AFi9uCe0krEflnFZbOWbLMT9aZuPrSZrqjGMdkYSnKW7HlsCkzzxxTaKq5IpNJRknrRSAKKKKAHCnhivTIqPJxjNG4+tO/UDX0TxBrPh3V4tT0TUbmxuozlZoHKke3uPY8V9QfDL9qyAvBpvxGtcE4T+1bZP1kQfzWvkjJ9aUO46MRXn4/LMPjo8taOvfqduEzCvhX7j07dD9DvFfwR+Ffxl0Fdf0O4tbe6nBZNU0sjDn/bQcN+hr5R+InwC+InwyuH1CS0e+0yJspqdgCVTvlgOUNch4I+JHjL4eat9v8K61PZFsebCDuilA7Oh4NfYXww/a28I+Jkg0rx7BDod+w2G5C7rWTPHOfufjxXgOjmOVfwn7Wl2e56ftcLjV73uyPkq3+KPid44rTX72fWIEAVWvHLyovoHPJ/EmoNbfRvEtsbvTXEV8v3oZPlLj29TX294+/Zc+GfxK07+3/Czw6NfXC+ZHeabh7WcnnLIOOfUEGvkP4l/AH4ifDC5ebVNJku9NDYj1OyUyREe/dT7GuzAZlgcVP8Advkn1T0OevTxFKPLL3o9zyp1MZKkYYGtHStYmsZ8H5o24INZ8pdnJkJY+pNMB4zX0M6akrTODD4iph6inTdmj0qyuoryDzIGDKR+I+tet+DNMn1H4T3VraxB5HvM7SccYXvXzRp2p3OnyBopG2Z5XsRXq+jfGZfD3gBtN0qy/wCJi8rP5kgyiZAAIHc/Wvncfl1WXu0VufqWQcYYaK9riXaUV9/oeheIdZ0T4X6K1xOY7zXJVIihznafU/3QOPrXzdr+v6p4h12XVdUunnuJTuy3QDsB6AVDq+r6lq2qy6hqV3LcXMrFnd2yc1QZiVH0r0svy+GEj3l3Pj+JuKsRnVXV2gtkSwQTXlwkMMbSSucKqjJNd3pi6H4Ph36jKLnUT9+KE5KDrgnoK4KCSaKTfBIyN03IcHFesfDb9nz4kfFCZLmw0mSw0st8+qX4McQ/3c8sfp61tjZU4QvWlyxPn8M5J/u1qRa18e/H2oeGk8MaFqT+HtEUbPsemkxGT3kk+8xPfkCrHw6/Z7+IfxJljvobF9N0uU5bUr8FVb1Kg8sa+ufh/wDsv/DT4aWaa94mMes6jbgO97qZC20DAZyqH5QB6tk1zXxM/a+8KeHEm0rwDAmu3yLsF267bWP6Afe/DAr5xZvKq/Y5TTv/AHraHorCpfvMXL5G34T+Cnwu+C2iP4g1qe0nuoBuk1XVip2H/pmnQHPYZPvXlHxQ/axUrNpXw3tQeCp1a6TJ69Y06dO5r528cfEfxj8Q9abU/Fet3F8wP7uInbFF7Ig4UVx5kc/xHmurC8PqU1Wx8vaT7dF8iaub8sfZ4aPKvxNXWfEGs+INWk1PW9Sub+7kOWlncsfw9B7CswsT1JpmT60ZPrX0qtFcsdEePKTk+aWrFOMU2lycYzSUNkijrSg85FNoyfWkA7J9aUMQMU3J9aTJp3AnjlljO6Nyh9VOP5V02kfEXxxoeF03xPqMaD/lm8nmoP8AgL5Fcnk0bj61E6cJq01cuNSUdme66L+094306BYdUsNM1RB1eSMxuw9CQcY/CupHxm+C/jAJF4z8BLbSNw80cQcZ9dybW/GvmHcfWjcfWuCeV4d6xXK/J2OmONqLSWp9UW3wb+Bfj2Zn8HeNnsZ2+Y2/nK230AWTB/U1XuP2PtUWUm08YWpi6hpbdskeuAa+YUlkjcPG7Kw6MpwR+NdZpfxS+ImjWyW2meNNatoV+6iXTYH0zWc8Jioq1Gt96uV9Yoy+On9x9MeG/wBknwxbTxy+ItdvtSIOWgtgIUP1bkmvY5te+FnwV8J+UX03R7ZBuSzt+Z5mA+u5m7ZNfBl78XfidqMJivPHWuyxkYKm6YDH4Vx9xeXd3cNPdXMs8rfeklcux/E81yyynEYh/wC01rrskX9chBfuo2PUfjT8ZNV+LPiVZ5Y/sej2mVsrHdnaP77erkdT+FeUsT09aC7E9abXt0aUKMFTgrJHDObm+Z7hRRRWhAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAv4Vc0+/utNvYL6yk8q5hkEkcm0Eqw6EZ4qlRRp1A6HxJ408V+Lb37V4m8Sanq0o+6by5eUL/ugnA/CsHd3zTKKcbR2QXb3H7vzpDn1ptFDd9QF79aSiikAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAPyQeCRSofnGTx9ajop3A9M+Gnxr8e/C29EvhzWJDZlt0unXP723k9cqehPqMGvs74Yftb+APHoi0Xxei+HNRnxEy3B32lwTxgMegPo1fnNn60+NuQMn/GvIx+S4XGPmnG0u63OqhjKtHRO6P0o+I/7IHw28fQPq/hrb4d1CZd6TacA1tMT3MY4wfVa+PviX+zH8Uvhmkt7e6K2q6QrYGo6cplQcZywHK8DvxVf4VftHfEr4TTJbaPq5vtIB+fSr8mWHGf4c/cPuK+4/hZ+198LPiKYdK1uceFtamwnkXxH2eVu4WX7uPZsV58Y5hlqtF+0gvvNZSo1tWrM/L51KEjkU0ZxnsK/V34k/sp/CX4nwSapHpsejanMhZNS0rbGrk8hnQfK/17jvXzlb/wDBPnxe/jJrafxjpa6GAGF2iN5z+o2dj75xXo4fOsPUTcnyvsc8qEk/dPjNEaQgKCzE4AHJNe2fDL9lr4o/Enyb2PSW0XSHbB1DUkMakcfdQ/M3X0r9APhv+y/8I/hZbLfW2iQ3+oxKGk1XVsSshHJYA/LGPpXKfFf9sD4WfDx59N0W5HinW4vlNvYvmCNscBpenHoM/hXJWzatWfJgo38y40oLWbKHw0/ZI+GXw6jTVddiTxFqcK7mu9SUCCAjqVjPA+rZrM+KX7W/w88BpLpXhUp4m1SEGJI7VtttARxguOCB6LXx/wDFb9pP4l/FmR7XV9Xew0gn5dKsGMUJGeN+Dlz7mvHZGJbGeKzp5FLES9rjpcz7dDV4z2a5aSsek/Ez43eP/ipeM3iPVnWyDZj061/d2yY6fIPvH3Oa81c/Mabn3NJX0FGlToxUKasl2OKc5Td5O49TjkjNM70UVoK4UUUUCCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAClBGOaSigBaep+g9zUdFAHtfwq/ad+KPwo8mz0rWzqWjIw3aVqGZYgPRO6fhxX1M3/BQnwevgMXkfgrUT4iPyGxMoFuDj7/AJnp7YzX535o3e1cdTL6FSXM4otVJLZnsvxU/aX+KnxXaS11nXXsdIcnbpdgTFDtz0YDl/xzXjrHnHH4Uwmkrqp04U1ywVkS23uLmk7UUVQgooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAK3fCfgzxX4619dE8H+HdS1vUGGfIsYGlKj+82OFX3OBWbpmn3eraxa6XYRGa7u5kt4Yx/E7sFUfiSK/av4JfB/w58F/hPYeFdDtYvtflrJqV+EAkvbjHzux64BJCr0UYHqSAfmVD+xT+0fNY/af+EA8s4z5UmoWwf8ALf8A1ry7x18LfiF8M79LPx14Q1TQ3k4ikuov3Up7hJFyjH2BNfuUZYUmSFpEWRwSqEgFsdcDvjIrD8Z+DPDnj/wTfeFPFemQ6jpd7GY5YZVBx6Op/hcdQw5BoA/CGlFdj8V/Ad38MfjP4j8B3khlfSbxoY5SMGWI4aN8f7SMh/GuNoA9k0b9lT4/eIPDmn69o/w4v7rTtQto7u1uFubYCWKRQ6MAZQQCpB5APNc/8QPgZ8VPhbo9pqvj3wdd6LZ3c32eCaaaF1eTaW2/I7YOATz6V+vfwNA/4Zf+HHA/5FfTf/SWOvIv28PDQ1v9kS/1GOBXl0bULa/Dd1Ut5TfpJQB+fHhf9mT45eM/CNj4n8M/D6+1DSb+Pzba6S4t1WRckZAaQHqD1FYnxC+CfxP+FenWV94+8I3Wi297I0VvJNNE4kZRkgbHbHHrX6qfslAf8MZeAOB/yDj/AOjpK8F/4KTAD4deBcD/AJiV1/6JWgD85aKKKACgdaKKAOz+H3wo+IHxU1G8sfAHhu41u4solmuI4ZI0MaMcAneyjkjtXc3P7I37RFlYzXl18MtQjghjaSR/tVsdqqMk8S+gr3T/AIJt8/E3xvnn/iV2/wD6PNfoH4xA/wCFe67wP+Qdcf8AopqAPwdIwcUlK33qSgCW3t5bq7itoELyyuERR3JOAPzNe2j9j39o8jP/AAq7Uf8AwKtf/jteQeHP+Ru0v/r7h/8ARi1+88Kr9nTgfdH8qAPwq8deAPF3w28WHw1410WbSNUEKTm2mdHOxs7WyjEc4PeubAyK+oP2/AB+2FPj/oD2f8mr5fXr+B/lQB7VZ/skftD6hp0F/Z/DLUJbe4jWaJxdWw3KwBB5lzyCK5D4h/Br4lfCmLT5fiB4UutETUDItq00sT+aU27gPLdsY3r1x1r9ofAoH/CsPDvA/wCQZa/+iUr5l/4KH+GBqv7M2meIYY8y6NrUTO2OkUyNG3/j/lUAfD2h/sr/AB78S+GNP8Q6J8Ob+703UbdLu1uFuLdRLE6hkYBpQQCCDyAa5X4ifCD4jfCh9OX4geF7jRDqIkNp50sUnm+Xt348t2xjevXHWv19/Z8A/wCGUPhvwP8AkWrD/wBJ0r5C/wCCmAA1H4a4H/LPUv521AHwPXpHgD4C/Fr4oeGZvEHgTwZd6zpsNy1pJcQzQoFlVVcrh3U5Cup6Y5rzev1A/wCCcwB/ZZ1zIH/Iz3H/AKS2tAHxh/wx7+0h/wBEu1H/AMCrX/47S/8ADHv7SH/RLtR/8CrX/wCO1+xeF9BQQuOgoA/BbxH4d1nwl4qv/DfiGwex1Swma3urZ2VjE46qSpIP4E1l16z+03/yd58Q/wDsOXH8xXk1ABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQB6L8BLaG7/AGnfANvOgeNtetCVPfEoI/UCv24HSvxM/Z7/AOTp/h//ANh21/8ARgr9s+1AH5nfHrxX4htv+CrekmDVrqNdP1bR7W2RZWCxxOIS6AejGSTI77jX6Zdq/LT9oH/lKzD/ANh7RP8A0G2r9S6APyY/byt4of20dakjQK01hZSOR3Pkhc/ko/Kvmivpz9vf/k8zU/8AsG2X/ouvmOgD9wPgb/ya/wDDj/sV9N/9JY6d8avDS+L/ANnjxp4c8oyPd6PcrEg7yLGXT/x9VpvwN/5Nf+HH/Yr6b/6Sx13hAIIIBB4IPegDxj9kv/kzLwB/2Dj/AOjpK8F/4KT/APJOvAv/AGErr/0StfTnwK8OP4Q+BGi+F2QoumvdWiA90S7mCH8V2n8a+Y/+Ck//ACTrwL/2Err/ANErQB+clFFFABRRRQB9wf8ABNr/AJKb43/7Bdv/AOjzX6B+Mf8Aknuu/wDYOuP/AEU1fn5/wTa/5Kb43/7Bdv8A+jzX6B+Mf+Se67/2Drj/ANFNQB+DrfeNJSt940lAGn4c/wCRv0v/AK/If/Ri1+9EP/HvH/uj+Vfgv4c/5G/S/wDr8h/9GLX70Q/8e8f+6P5UAflL+35/yeFP/wBgez/k1fL69fwP8q+oP2/P+Twp/wDsD2f8mr5fXr+B/lQB+7vgX/kmHh3/ALBdr/6JSuE/ad8Nf8JZ+yT470lYTLKumPdxKOu+AiZf1Su78C/8kw8O/wDYLtf/AESlamq2EOraHeaXcgmG7ge3k/3XUqf0NAHB/s+/8mp/Df8A7FqwP/kulfIP/BTH/kI/DX/rnqX87avs34MaZcaJ+z14K0a6RkmsdFtbV1bqCkYX+lfGX/BTH/kI/DX/AK56l/O2oA+B6/UH/gnL/wAms65/2M9x/wCktrX5fV+oP/BOX/k1nXP+xnuP/SW1oA9i/ab1nV/D37JvjfWdB1S80vUbWxDwXllM0MsTeYgyrqQQcHHHrX5RH4+/HLcQPjF47/8AB7c//F1+wvxX8AL8UPg1r/gF9VOljV7cQG8WHzjF84bOzcu77vTI618cn/gmfa5z/wALlm/8J8f/ACTQB8D6tq2qa7rVzq+tajdajqF1IZZ7u7laWWZz1ZmYksfc1Src8Z+Hx4T+IuveF1uzdjStQnsRcFPLMvlSFN23J25xnGTj1rDoAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAPSv2e/+Tp/h/8A9h21/wDRgr9s+1fiZ+z3gftTfD/P/Qdtf/Rgr9s+xoA/LX9oH/lKzD/2HtE/9Btq/Uuvy0/aB/5Ssw/9h7RP/Qbav1L7UAfk7+3v/wAnman/ANg2y/8ARdfMdfTn7e+P+GzNT/7Btl/6Lr5joA/cD4G/8mv/AA4/7FfTf/SWOuhn8Qww/Eay8Kso82606fUFY+kUsUZH/kYVz3wN/wCTX/hx/wBivpv/AKSx1wHxR8Sjw9+278FoHJEWr2etaa/OBl1t3XP/AAKMfnQB72iIi7UUKOTgD15r4e/4KT/8k68C/wDYSuv/AEStfcY6V8Of8FJ/+SdeBf8AsJXX/olaAPzkooooAKKKKAPuD/gm1/yU3xv/ANgu3/8AR5r9A/GP/JPdd/7B1x/6Kavz8/4Jtf8AJTfG/wD2C7f/ANHmv0D8Y/8AJPdd/wCwdcf+imoA/B1vvGkpW+8aSgDT8Of8jfpf/X5D/wCjFr96If8Aj3j/AN0fyr8F/Dn/ACN+l/8AX5D/AOjFr96If+PeP/dH8qAPyl/b8/5PCn/7A9n/ACavl9ev4H+VfUH7fn/J4U//AGB7P+TV8vr1/A/yoA/d3wL/AMkw8O/9gu1/9EpTovEcEnxJufCRAE8OmxaiD3ZXlkjP5GMfnTfAv/JMPDv/AGC7X/0SleQeIPEn9if8FHfB2ku+I9c8HXlmFJ43pcGdT9cROP8AgVAHvqIsaBEUKoGAAMAV+ff/AAUx/wCQj8Nf+uepfztq/Qavz5/4KY/8hH4a/wDXPUv521AHwPX6g/8ABOX/AJNZ1z/sZ7j/ANJbWvy+r9Qf+Ccv/JrOuf8AYz3H/pLa0AfVeu6/o3hjw9da94h1S10zTLRd9xeXcgjjiXIGWY8DkgfjXn5/aQ+A3/RXfB//AIM4/wDGsr9rLj9jHx+Rx/xLx/6NSvxrZ33n5j19aAOr+Kl/Zap8cfGOpabdxXdnda3eTwXELbklRpmKsp7gggg1yNBJPWigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA6X4eeIU8J/Fjw14mlYrHpmp215IQMnYkqs3/joNfunaXNve2EN5ayrLBOgljkQ5DqwyCD6EEV+BAxX2z+zJ+25beAfB9l8Pvipb3t1pFioh07WLVfNltoh0ilTq6L0Vl5A4wcCgD6K8e/skWvjb9sjSfjW3in7NZW81peXmlm33PLNbBRHsfOAreXHuyM8Hrnj6Z6CvFIP2u/2cbiwF2nxT0xUxnbJBOj/APfBjDfpXgPx2/b78NJ4WvPDvwWN5fanco0X9vzwtBFaqRgtEjgO7+hYKAeeaAPlv9rzxZa+Mf2xfGWoWEyy2lpPHpsbqcgmCJYnwe43q9eH0+WV5pWlldnkZizOxyWJ6knuaZQB+4HwN/5Nf+HH/Yr6b/6Sx18t/t2eJW8HfHH4IeKldlGl31zeMQeqpNaMw/FQR+Ndt8Kf2vP2d/DfwG8E+Hda+Ii2upaboNjZ3cH9l3r+VLHbojruWEg4ZSMgkHsa+Z/25fjP8NPi/qPgeX4deJRrSaZFerdkWk9v5RkMGz/Wouc7G6Z6c0AfqFG6SRrIjBlYBlIOQQe9fD3/AAUn/wCSdeBf+wldf+iVru/hl+2f8Bbb4NeFrTxZ4+NjrlvpdvBf276beSlZkjCP8yQlTkqTwT1r5+/bf+O3wp+LvgvwnY/DzxWNZuLC+nmuUFlcW/lq0aqpzLGoOSD0zQB8VUUUUAFFFFAH3B/wTa/5Kb43/wCwXb/+jzX6G69YS6r4X1HTIHRJbq1lgRn+6CyFQTjtk1+Xf7EXxe+Hfwj8deKdQ+IfiIaNbX1hDDbubWefzHWUsRiJGI49cV9sf8Nrfsyf9FNT/wAFF/8A/GKAPkU/8E4fjCTn/hMfA/8A3/u//kevB/jf8DvE3wG8bWHhfxTqekahdXtiL9JNMeRkVDI6YJkRTnKHoMciv0y/4bW/Zk/6Kan/AIKL/wD+MV8Lfts/FTwF8WvjToWu/D3XhrGn2uiJaTTC2mg2yieVyuJUUn5XU5AxzQB89eHP+Rv0v/r8h/8ARi1+9EP/AB7x/wC6P5V+Cei3ENp4jsLq4fZFFcxyO2CcKHBJ49hX63xftqfsyrCin4mrkKAf+JRf+n/XCgD4i/b8/wCTwp/+wPZ/yavl9ev4H+Ve8/tf/ETwd8T/ANpObxT4F1garpLabbW4uRBLD86Btw2yKrcZHOMV4MpwfwNAH7u+Bf8AkmHh3/sF2v8A6JSvjr9qzxKfB/7fXwX8RF2WK2SMSkHH7t7tkf8A8dY16h4T/bI/Zu03wJounXvxIWK5trCCGWP+yb47XWJVYZEGDgg9K+O/21fi/wCAfip8VPDGt/DjxH/a1vYaa0Ms6201uYpfPZwMSopPBByBigD9V16Y9OK/Pv8A4KY/8hH4a/8AXPUv521e6eGf22P2d38GaS+t/EL7JqTWcJu7dtLvXMUuwb13LCQcNkZBIr5O/bm+NHw0+MF74Hk+HXiYa0umJei7ItJ7fyjIYNn+tRc52N0z05oA+RK/UH/gnL/yazrn/Yz3H/pLa1+X1feX7FX7Q3we+E3wB1Xw58QPGC6Pqc+vTXkdubG5n3RNBAgbdFGyj5o3GM546dKAPuH4keBdO+Jnwt1nwJq93d2llqsIgmntCvmoAwb5dwIz8vcGvl8/8E4fhPyf+E18Z/8Afdr/APGa9O/4bW/Zk/6Kan/gov8A/wCMUH9tb9mTH/JTV/8ABRf/APxigD8z/wBoX4aaP8I/2gda8BaDfX17Y2CwGOe92GVt8Suc7FA6se1eXV7J+1L448L/ABF/ai8Q+LfBuqDU9Hu1txBdCGSHfthRW+WRVYYII5FeN0AFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAuaSiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD//Z";
const MAX_JOGOS = 38;
const MAX_JOGOS_FASES = 60; // limite de jogos de fases extras (play-off, quartas, semi, final...), que usam rodadas 39 em diante
const delay = (ms) => new Promise((r) => setTimeout(r, ms));

// ============================================================
// "BACKEND" SIMULADO — mesmas regras e formato de resposta do
// server.js real (status HTTP, JSON, hash de senha, token),
// rodando dentro do próprio navegador só pra testarmos o
// fluxo completo aqui no chat. Quando o backend real estiver
// no ar, essas 3 funções viram chamadas fetch() de verdade.
// ============================================================
async function hashSenha(senha) {
  const salt = crypto.getRandomValues(new Uint8Array(8)).reduce((s, b) => s + b.toString(16).padStart(2, "0"), "");
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + senha));
  const hash = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
  return `${salt}:${hash}`;
}
async function conferirSenha(senha, senhaHash) {
  const [salt, hash] = senhaHash.split(":");
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + senha));
  const novoHash = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
  return novoHash === hash;
}
function gerarToken(payload) {
  return btoa(JSON.stringify({ ...payload, criadoEm: Date.now() }));
}
function lerToken(token) {
  try { return JSON.parse(atob(token)); } catch { return null; }
}
// máscara (xx) xxxxx-xxxx aplicada enquanto o usuário digita
function formatarCelular(valor) {
  const d = (valor || "").replace(/\D/g, "").slice(0, 11);
  if (d.length === 0) return "";
  if (d.length < 3) return `(${d}`;
  if (d.length < 8) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}
// no login aceitamos celular OU e-mail: só aplica a máscara se não parecer e-mail
function formatarContatoLogin(valor) {
  if (/[a-zA-Z@]/.test(valor)) return valor;
  return formatarCelular(valor);
}
// combina data + hora cadastradas do jogo e verifica se já passou (bloqueia palpite).
// uma vez true, fica true pra sempre — cobre o jogo em andamento E depois de encerrado, sem reabrir.
function jogoJaComecou(jogo) {
  if (!jogo || !jogo.data || !jogo.hora) return false;
  const inicio = new Date(`${jogo.data}T${jogo.hora}:00`);
  return new Date() >= inicio;
}

// Descobre qual é a "rodada atual" pra abrir por padrão nas telas de Postar Palpites / Palpites de Todos / Palpites da Rodada:
// 1) a rodada que o Admin liberou pra palpite agora, se houver uma;
// 2) senão, a rodada do próximo jogo que ainda vai começar (o mais próximo no tempo);
// 3) senão (todos os jogos já aconteceram, ou nenhum jogo cadastrado), a última rodada cadastrada.
function rodadaAtualNumero(lista) {
  if (!lista || lista.length === 0) return null;
  const liberado = lista.find((j) => j.liberado);
  if (liberado) return liberado.rodada;
  const futuros = [...lista]
    .filter((j) => !jogoJaComecou(j))
    .sort((a, b) => new Date(`${a.data}T${a.hora}:00`) - new Date(`${b.data}T${b.hora}:00`));
  if (futuros.length > 0) return futuros[0].rodada;
  return Math.max(...lista.map((j) => j.rodada));
}

// pontuação de um palpite comparado ao resultado final do jogo:
// 6 = cravada (placar exato) | 4 = vencedor certo + gols certos de um time
// 3 = vencedor/empate certo, sem acertar os gols | 1 = só acertou os gols de um time | 0 = nada
function classificarPalpite(pm, pv, rm, rv) {
  if (pm === rm && pv === rv) return 6;
  const real = rm > rv ? "M" : rm < rv ? "V" : "E";
  const apostado = pm > pv ? "M" : pm < pv ? "V" : "E";
  const acertouUmGol = pm === rm || pv === rv;
  if (apostado === real) return acertouUmGol ? 4 : 3;
  return acertouUmGol ? 1 : 0;
}

// selo de posição no ranking: coroa (1º), medalhas prata/bronze (2º/3º),
// número em destaque (4º/5º) e número em vermelho pros 4 últimos colocados
function RankBadge({ posicao, total }) {
  if (posicao === 1) return <Icone3D tipo="hall" size={28} />;
  if (posicao === 2) return <div className="rank-medalha rank-prata">2</div>;
  if (posicao === 3) return <div className="rank-medalha rank-bronze">3</div>;
  if (posicao === 4 || posicao === 5) return <span className="rank-destaque">{posicao}</span>;
  if (total > 4 && posicao > total - 4) return <span className="rank-destaque rank-vermelho">{posicao}</span>;
  return <span className="rank-normal">{posicao}</span>;
}

export default function PalpitaoApp() {
  const bancoRef = useRef([]); // simula a tabela "participantes" no servidor
  const jogosRef = useRef([]); // simula a tabela "jogos" (rodadas da Série B) no servidor
  const jogosFetchIdRef = useRef(0); // contador pra ignorar respostas de busca desatualizadas (evita race condition)
  const palpitesRef = useRef([]); // simula a tabela "palpites" no servidor
  const clubesRef = useRef([]); // simula a tabela "clubes" (times cadastrados com escudo) no servidor
  const competicoesRef = useRef([]); // lista de competições (cada uma com seus membros)
  const compAtivaRef = useRef(null); // id da competição em que o usuário está dentro agora

  const [screen, setScreen] = useState("splash");
  const [jogos, setJogos] = useState([]);
  const [rodadaForm, setRodadaForm] = useState("");
  const [mandanteClubeIdForm, setMandanteClubeIdForm] = useState("");
  const [visitanteClubeIdForm, setVisitanteClubeIdForm] = useState("");
  const [dataForm, setDataForm] = useState("");
  const [horaForm, setHoraForm] = useState("");
  const [jogoErro, setJogoErro] = useState("");
  const [loadingJogo, setLoadingJogo] = useState(false);
  const [loadingJogosLista, setLoadingJogosLista] = useState(false);
  const [indiceJogoCarrossel, setIndiceJogoCarrossel] = useState(0);
  const [indicePalpiteCarrossel, setIndicePalpiteCarrossel] = useState(0);
  const [participanteDestacadoId, setParticipanteDestacadoId] = useState(null); // linha em destaque no gráfico de Desempenho

  // ---------------- Times (clubes com escudo, reutilizados nos jogos) ----------------
  const [clubes, setClubes] = useState([]);
  const [nomeClubeForm, setNomeClubeForm] = useState("");
  const [escudoClubeForm, setEscudoClubeForm] = useState(null);
  const [clubeErro, setClubeErro] = useState("");
  const [loadingClube, setLoadingClube] = useState(false);
  const [loadingClubesLista, setLoadingClubesLista] = useState(false);
  const [confirmarExclusaoClubeId, setConfirmarExclusaoClubeId] = useState(null);
  const [excluindoClubeId, setExcluindoClubeId] = useState(null);
  const fileInputClubeRef = useRef(null);

  const [resultadosForm, setResultadosForm] = useState({}); // { [jogoId]: { mandante, visitante } }
  const [salvandoResultadoId, setSalvandoResultadoId] = useState(null);
  const [resultadoErro, setResultadoErro] = useState("");

  const [participanteAlvoId, setParticipanteAlvoId] = useState(""); // "" = o próprio usuário logado

  const [rodadaSelecionadaId, setRodadaSelecionadaId] = useState("");
  const [rodadasVisualizacao, setRodadasVisualizacao] = useState([]);
  const [rodadaVisualizarId, setRodadaVisualizarId] = useState("");
  const [loadingVisualizacao, setLoadingVisualizacao] = useState(false);
  const [rodadaRegistrados, setRodadaRegistrados] = useState([]);
  const [rodadaNaoRegistrados, setRodadaNaoRegistrados] = useState([]);
  const [rodadaTodos, setRodadaTodos] = useState([]);
  const [loadingRodada, setLoadingRodada] = useState(false);
  const [loadingLiberar, setLoadingLiberar] = useState(false);
  const [liberarErro, setLiberarErro] = useState("");

  const [naoRegistradosPorJogo, setNaoRegistradosPorJogo] = useState({}); // { [jogoId]: [{nome}, ...] }
  const [gerandoWhatsAppId, setGerandoWhatsAppId] = useState(null);
  const [textoWhatsAppId, setTextoWhatsAppId] = useState(null);
  const [textoWhatsApp, setTextoWhatsApp] = useState("");
  const [copiadoWhatsApp, setCopiadoWhatsApp] = useState(false);

  const [textoExportado, setTextoExportado] = useState("");
  const [loadingExport, setLoadingExport] = useState(false);
  const [copiadoExport, setCopiadoExport] = useState(false);
  const [telaCheiaTipo, setTelaCheiaTipo] = useState(null); // null | "palpites" | "classificacao"
  const [textoImportar, setTextoImportar] = useState("");
  const [loadingImport, setLoadingImport] = useState(false);
  const [importErro, setImportErro] = useState("");
  const [importSucesso, setImportSucesso] = useState("");

  const [classificacao, setClassificacao] = useState([]);
  const [loadingPontuacao, setLoadingPontuacao] = useState(false);

  const [evolucaoRodadas, setEvolucaoRodadas] = useState([]);
  const [evolucaoSeries, setEvolucaoSeries] = useState([]);
  const [loadingDesempenho, setLoadingDesempenho] = useState(false);

  const [hallGeral, setHallGeral] = useState([]);
  const [hallPorRodada, setHallPorRodada] = useState([]);
  const [loadingHall, setLoadingHall] = useState(false);
  const [indiceHallRodada, setIndiceHallRodada] = useState(0);

  const [promovendoId, setPromovendoId] = useState(null);
  const [confirmarExclusaoId, setConfirmarExclusaoId] = useState(null);
  const [excluindoId, setExcluindoId] = useState(null);
  const [aprovandoId, setAprovandoId] = useState(null);
  const [confirmarRecusaId, setConfirmarRecusaId] = useState(null);
  const [recusandoId, setRecusandoId] = useState(null);
  const [confirmarExclusaoJogoId, setConfirmarExclusaoJogoId] = useState(null);
  const [excluindoJogoId, setExcluindoJogoId] = useState(null);
  const [excluirErro, setExcluirErro] = useState("");

  const [confirmarReset, setConfirmarReset] = useState(false);
  const [resetTexto, setResetTexto] = useState("");
  const [confirmarExcluirCad, setConfirmarExcluirCad] = useState(false);
  const [excluirCadTexto, setExcluirCadTexto] = useState("");
  const [excluindoCad, setExcluindoCad] = useState(false);
  const [loadingReset, setLoadingReset] = useState(false);
  const [resetErro, setResetErro] = useState("");
  const [promoverMsg, setPromoverMsg] = useState("");
  const [senhaResetId, setSenhaResetId] = useState(null);
  const [senhaResetValor, setSenhaResetValor] = useState("");
  const [senhaResetOcupado, setSenhaResetOcupado] = useState(false);
  const [novaSenhaObrig, setNovaSenhaObrig] = useState("");
  const [novaSenhaObrigConf, setNovaSenhaObrigConf] = useState("");
  const [novaSenhaObrigErro, setNovaSenhaObrigErro] = useState("");
  const [novaSenhaObrigOcupado, setNovaSenhaObrigOcupado] = useState(false);
  const [promoverErro, setPromoverErro] = useState("");

  const [celularEdit, setCelularEdit] = useState("");
  const [emailEdit, setEmailEdit] = useState("");
  const [novaSenhaEdit, setNovaSenhaEdit] = useState("");
  const [confirmarNovaSenhaEdit, setConfirmarNovaSenhaEdit] = useState("");
  const [mostrarSenhaPerfil, setMostrarSenhaPerfil] = useState(false);
  const [mostrarConfirmarSenhaPerfil, setMostrarConfirmarSenhaPerfil] = useState(false);
  const [fotoEdit, setFotoEdit] = useState(null);
  const [perfilErro, setPerfilErro] = useState("");
  const [perfilSucesso, setPerfilSucesso] = useState("");
  const [loadingPerfil, setLoadingPerfil] = useState(false);
  const fileInputEditRef = useRef(null);

  const [placaresForm, setPlacaresForm] = useState({}); // { [jogoId]: { mandante, visitante } }
  const [palpiteErro, setPalpiteErro] = useState("");
  const [loadingPalpites, setLoadingPalpites] = useState(false);
  const [salvandoJogoId, setSalvandoJogoId] = useState(null);
  const [jogosSalvos, setJogosSalvos] = useState({}); // { [jogoId]: true }
  const [inboxForm, setInboxForm] = useState({}); // { [jogoId]: true } = POSTAR IN-BOX (placar oculto até o jogo começar)
  const [users, setUsers] = useState([]);
  const [competicoes, setCompeticoes] = useState([]);
  const [compAtivaId, setCompAtivaId] = useState(null);
  const [compNomeForm, setCompNomeForm] = useState("");
  const [compAbertaForm, setCompAbertaForm] = useState(true);
  const [pbBusca, setPbBusca] = useState("");
  const [pbOcupadoId, setPbOcupadoId] = useState(null);
  const [pbMsg, setPbMsg] = useState("");
  const [pbExcluirId, setPbExcluirId] = useState(null);
  const [pbAba, setPbAba] = useState("ativos");
  const [compPerguntaId, setCompPerguntaId] = useState(null);
  const [compRenomearLink, setCompRenomearLink] = useState("");
  const [recados, setRecados] = useState([]);
  const [recadoTexto, setRecadoTexto] = useState("");
  const [recadoNota, setRecadoNota] = useState(0);
  const [recadoOcupado, setRecadoOcupado] = useState(false);
  const [recadoErro, setRecadoErro] = useState("");
  const [recadoMsg, setRecadoMsg] = useState("");
  const [chatMsgs, setChatMsgs] = useState([]);
  const [chatTexto, setChatTexto] = useState("");
  const [chatEnviando, setChatEnviando] = useState(false);
  const [chatErro, setChatErro] = useState("");
  const chatFimRef = useRef(null);
  const [chatLidoTs, setChatLidoTs] = useState("");
  const [resenhaEscudoCustom, setResenhaEscudo] = useState(null);
  const [confirmarRemoverMembroId, setConfirmarRemoverMembroId] = useState(null);
  const [verTodosDesempenho, setVerTodosDesempenho] = useState(false);
  const [zoomDesempenho, setZoomDesempenho] = useState(1);
  const [resFinal, setResFinal] = useState({ linhas: [], series: [], jogos: 0 });
  const [loadingResFinal, setLoadingResFinal] = useState(false);
  const [pdfOpcoesEstado, setPdfOpcoes] = useState({ classificacao: true, jogos: true, palpites: true });
  const [pdfOcupado, setPdfOcupado] = useState(false);
  const [pdfIndId, setPdfIndId] = useState("");
  const [pdfIndOcupado, setPdfIndOcupado] = useState(false);
  const [pdfIndErro, setPdfIndErro] = useState("");
  const [pdfIndMsg, setPdfIndMsg] = useState("");
  const [pdfMsg, setPdfMsg] = useState("");
  const [pdfErro, setPdfErro] = useState("");
  const [abaAprovar, setAbaAprovar] = useState("participantes"); // "participantes" | "solicitacoes"
  const [compLogoForm, setCompLogoForm] = useState(null);
  const [compRenomearLogo, setCompRenomearLogo] = useState(undefined); // undefined = não mexer; null = remover; string = nova logo
  const [tipoJogoForm, setTipoJogoForm] = useState("rodada"); // "rodada" | "fase"
  const [faseTituloForm, setFaseTituloForm] = useState("");
  const [nomeRodadaForm, setNomeRodadaForm] = useState(""); // nome opcional da rodada normal (1º Turno, 2º Turno...)
  const [editJogoId, setEditJogoId] = useState(null);
  const [editJogo, setEditJogo] = useState({ nome: "", data: "", hora: "", mandanteId: "", visitanteId: "" });
  const [editJogoOcupado, setEditJogoOcupado] = useState(false);
  const [editJogoErro, setEditJogoErro] = useState("");
  const [confirmarFinalizar, setConfirmarFinalizar] = useState(false);
  const [compErro, setCompErro] = useState("");
  const [compMsg, setCompMsg] = useState("");
  const [loadingComp, setLoadingComp] = useState(false);
  const [compOcupadaId, setCompOcupadaId] = useState(null);
  const [compRenomearId, setCompRenomearId] = useState(null);
  const [compCriarAberto, setCompCriarAberto] = useState(false);
  const [compRenomearNome, setCompRenomearNome] = useState("");
  const [compExcluirId, setCompExcluirId] = useState(null);
  const [membroOcupadoId, setMembroOcupadoId] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [token, setToken] = useState(null);

  const [loginContato, setLoginContato] = useState("");
  const [loginSenha, setLoginSenha] = useState("");
  const [mostrarSenhaLogin, setMostrarSenhaLogin] = useState(false);
  const [loginMsg, setLoginMsg] = useState("");
  const [loginSucessoMsg, setLoginSucessoMsg] = useState("");
  const [ehVisitante, setEhVisitante] = useState(false);
  const [visAviso, setVisAviso] = useState(0);
  const [loadingLogin, setLoadingLogin] = useState(false);

  const [nome, setNome] = useState("");
  const [celular, setCelular] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [mostrarSenhaCadastro, setMostrarSenhaCadastro] = useState(false);
  const [mostrarConfirmarSenhaCadastro, setMostrarConfirmarSenhaCadastro] = useState(false);
  const [foto, setFoto] = useState(null);
  const [cadastroErro, setCadastroErro] = useState("");
  const [loadingCadastro, setLoadingCadastro] = useState(false);

  const [loadingLista, setLoadingLista] = useState(false);

  const [logs, setLogs] = useState([]);
  const [logOpen, setLogOpen] = useState(false);

  const fileInputRef = useRef(null);

  function registrarLog(method, path, status, body) {
    setLogs((prev) => [
      { id: Date.now() + Math.random(), method, path, status, body, hora: new Date().toLocaleTimeString("pt-BR") },
      ...prev,
    ].slice(0, 12));
  }

  // ---------------- armazenamento persistente (sobrevive a recarregamentos) ----------------
  // shared=true: todo mundo que abrir este app vê o mesmo "banco de dados".
  const CHAVE_PARTICIPANTES = "palpitao_participantes";
  const CHAVE_COMPETICOES = "palpitao_competicoes";

  async function carregarParticipantes() {
    try {
      const res = await storageGet(CHAVE_PARTICIPANTES);
      // nomes dos participantes sempre em MAIÚSCULAS (o login ignora maiúsculas/minúsculas)
      return res && res.value ? JSON.parse(res.value).map((p) => ({ ...p, nome: String(p.nome || "").toUpperCase() })) : [];
    } catch {
      // Se a chave nunca existiu (primeiro uso do app), isso é normal e significa "nenhum participante ainda".
      // Mas se for uma falha de leitura passageira, `null` avisa quem chamou pra NÃO apagar os dados que já tinha.
      return null;
    }
  }
  async function salvarParticipantes(lista) {
    try {
      await storageSet(CHAVE_PARTICIPANTES, JSON.stringify(lista));
    } catch (e) {
      console.error("Erro ao salvar participantes:", e);
    }
  }
  async function carregarJogos() {
    try {
      const chave = compAtivaRef.current ? chaveJogosDe(compAtivaRef.current) : null;
      if (!chave) return [];
      const res = await storageGet(chave);
      return res && res.value ? JSON.parse(res.value) : [];
    } catch {
      // idem: `null` = "não confie nisso", em vez de fingir que os jogos sumiram
      return null;
    }
  }
  async function salvarJogos(lista) {
    try {
      if (!compAtivaRef.current) return; // nunca grava jogos sem saber em qual competição está
      await storageSet(chaveJogosDe(compAtivaRef.current), JSON.stringify(lista));
    } catch (e) {
      console.error("Erro ao salvar jogos:", e);
    }
  }
  async function carregarClubes() {
    try {
      if (!compAtivaRef.current) return [];
      const res = await storageGet(chaveClubesDe(compAtivaRef.current));
      return res && res.value ? JSON.parse(res.value) : [];
    } catch {
      return null;
    }
  }
  async function salvarClubes(lista) {
    try {
      if (!compAtivaRef.current) return;
      await storageSet(chaveClubesDe(compAtivaRef.current), JSON.stringify(lista));
    } catch (e) {
      console.error("Erro ao salvar clubes:", e);
    }
  }
  async function carregarPalpites() {
    try {
      const chave = compAtivaRef.current ? chavePalpitesDe(compAtivaRef.current) : null;
      if (!chave) return [];
      const res = await storageGet(chave);
      return res && res.value ? JSON.parse(res.value) : [];
    } catch {
      return null;
    }
  }
  async function salvarPalpitesStorage(lista) {
    try {
      if (!compAtivaRef.current) return;
      await storageSet(chavePalpitesDe(compAtivaRef.current), JSON.stringify(lista));
    } catch (e) {
      console.error("Erro ao salvar palpites:", e);
    }
  }

  // ---------------- competições ----------------
  // Cada competição: { id, nome, criado_em, membros: { [participanteId]: "aprovado" | "pendente" } }
  // A competição original (SERIE B 2026) usa as chaves antigas de jogos/palpites; as novas usam chaves próprias.
  async function carregarCompeticoes() {
    try {
      const res = await storageGet(CHAVE_COMPETICOES);
      if (res && res.value) return JSON.parse(res.value);
      // Primeira vez com Competições: tudo que já existe vira a competição SERIE B 2026.
      const parts = await carregarParticipantes();
      if (parts === null) return null;
      const membros = {};
      let mudou = false;
      const partsNovos = parts.map((p) => {
        if (p.aprovado === false) { membros[p.id] = "pendente"; mudou = true; return { ...p, aprovado: true }; }
        membros[p.id] = "aprovado";
        return p;
      });
      const lista = [{ id: COMP_LEGADA_ID, nome: COMP_LEGADA_NOME, criado_em: new Date().toISOString(), membros }];
      await storageSet(CHAVE_COMPETICOES, JSON.stringify(lista));
      if (mudou) { bancoRef.current = partsNovos; await salvarParticipantes(partsNovos); }
      return lista;
    } catch {
      return null;
    }
  }
  async function salvarCompeticoes(lista) {
    try {
      await storageSet(CHAVE_COMPETICOES, JSON.stringify(lista));
    } catch (e) {
      console.error("Erro ao salvar competições:", e);
    }
  }
  // lê o estado mais atual, aplica a mudança, salva e atualiza a tela
  async function mutarCompeticoes(fn) {
    const atual = (await carregarCompeticoes()) ?? competicoesRef.current;
    const copia = atual.map((c) => ({ ...c, membros: { ...(c.membros || {}) } }));
    const nova = fn(copia);
    competicoesRef.current = nova;
    await salvarCompeticoes(nova);
    setCompeticoes(nova);
    return nova;
  }
  function filtrarPorCompeticao(lista) {
    const comp = competicoesRef.current.find((c) => c.id === compAtivaRef.current);
    if (!comp) return [];
    return lista.filter((p) => comp.membros?.[p.id] === "aprovado");
  }
  // participantes (aprovados) da competição ativa — usado em Pontuação, Classificação, Desempenho, Palpites etc.
  async function carregarParticipantesDaCompeticao() {
    const [lista, comps] = await Promise.all([carregarParticipantes(), carregarCompeticoes()]);
    if (lista === null) return null;
    const comp = (comps ?? competicoesRef.current).find((c) => c.id === compAtivaRef.current);
    if (!comp) return [];
    return lista.filter((p) => comp.membros?.[p.id] === "aprovado");
  }

  // ---------------- "endpoints" simulados ----------------
  async function apiCadastro({ nome, celular, email, senha, foto }) {
    await delay(650);
    bancoRef.current = (await carregarParticipantes()) ?? bancoRef.current; // busca o estado mais atual salvo
    if (!nome || !senha) {
      const body = { erro: "Preencha nome e senha." };
      registrarLog("POST", "/cadastro", 400, body);
      return { status: 400, body };
    }
    if (String(nome).trim().length > 15) {
      const body = { erro: "O nome do jogador pode ter no máximo 15 caracteres." };
      registrarLog("POST", "/cadastro", 400, body);
      return { status: 400, body };
    }
    if (false) {
      const body = { erro: "" };
      registrarLog("POST", "/cadastro", 400, body);
      return { status: 400, body };
    }
    if (String(celular || "").replace(/\D/g, "").length < 10) {
      const body = { erro: "O celular é obrigatório. Informe o número com DDD." };
      registrarLog("POST", "/cadastro", 400, body);
      return { status: 400, body };
    }
    // O limite de 50 participantes vale POR COMPETIÇÃO (veja apiSolicitarEntrada e apiAprovarParticipante).
    // A conta (cadastro) em si não tem limite: quando uma competição termina, o grupo recomeça do zero na seguinte.
    const jaExiste = bancoRef.current.some(
      (p) => !p.excluido && p.nome.trim().toLowerCase() === nome.trim().toLowerCase()
    );
    if (jaExiste) {
      const body = { erro: "Já existe um cadastro com esse nome." };
      registrarLog("POST", "/cadastro", 409, body);
      return { status: 409, body };
    }
    const isAdmin = bancoRef.current.length === 0;
    const participante = {
      id: crypto.randomUUID(),
      nome: String(nome).trim().toUpperCase(), celular, email,
      senha_hash: await hashSenha(senha),
      foto_url: foto || "",
      is_admin: isAdmin,
      aprovado: isAdmin, // cadastro novo fica PENDENTE até o Administrador ou a Comissão aprovar (o primeiro cadastro é o Administrador)
      criado_em: new Date().toISOString(),
    };
    bancoRef.current = [...bancoRef.current, participante];
    await salvarParticipantes(bancoRef.current);
    setUsers([...bancoRef.current]);
    invalidarTelasDerivadas(); // participante novo: precisa aparecer em Pontuação, Classificação e Desempenho

    if (isAdmin) {
      // o primeiro cadastro (Admin) já entra em todas as competições existentes
      await mutarCompeticoes((cs) => cs.map((c) => ({ ...c, membros: { ...c.membros, [participante.id]: "aprovado" } })));
    }

    if (!isAdmin) {
      const bodyP = { pendente: true };
      registrarLog("POST", "/cadastro", 201, bodyP);
      return { status: 201, body: bodyP };
    }
    const tok = gerarToken({ id: participante.id, isAdmin });
    const { senha_hash, ...semSenha } = participante;
    const body = { token: tok, participante: semSenha };
    registrarLog("POST", "/cadastro", 201, { token: tok.slice(0, 18) + "…", participante: { ...semSenha, foto_url: "(base64 da foto)" } });
    return { status: 201, body };
  }

  async function apiLogin({ contato, senha }) {
    await delay(550);
    bancoRef.current = (await carregarParticipantes()) ?? bancoRef.current; // busca o estado mais atual salvo
    const alvo = (contato || "").trim().toLowerCase();
    const participante = bancoRef.current.find((p) => !p.excluido && p.nome.trim().toLowerCase() === alvo);
    if (!participante) {
      const body = { erro: "USUÁRIO/SENHA NÃO CONFERE", redirecionarParaCadastro: true };
      registrarLog("POST", "/login", 404, body);
      return { status: 404, body };
    }
    const ok = await conferirSenha(senha, participante.senha_hash);
    if (!ok) {
      const body = { erro: "USUÁRIO/SENHA NÃO CONFERE" };
      registrarLog("POST", "/login", 401, body);
      return { status: 401, body };
    }
    // IMPORTANTE: participantes cadastrados ANTES dessa funcionalidade existir não têm o campo "aprovado"
    // salvo (fica undefined) — precisam continuar entrando normalmente, como sempre entraram.
    // Só bloqueia quem foi cadastrado DEPOIS dessa mudança e está explicitamente marcado como pendente (aprovado === false).
    if (participante.aprovado === false) {
      const body = { erro: "Seu cadastro ainda está aguardando aprovação do Administrador ou da Comissão." };
      registrarLog("POST", "/login", 403, body);
      return { status: 403, body };
    }
    const tok = gerarToken({ id: participante.id, isAdmin: participante.is_admin });
    const { senha_hash, ...semSenha } = participante;
    const body = { token: tok, participante: semSenha };
    registrarLog("POST", "/login", 200, { token: tok.slice(0, 18) + "…", participante: { ...semSenha, foto_url: "(base64 da foto)" } });
    return { status: 200, body };
  }

  async function apiListarParticipantes(tok) {
    await delay(450);
    if (!lerToken(tok)) {
      const body = { erro: "Token inválido ou ausente." };
      registrarLog("GET", "/participantes", 401, body);
      return { status: 401, body };
    }
    bancoRef.current = (await carregarParticipantes()) ?? bancoRef.current; // busca o estado mais atual salvo
    const lista = bancoRef.current.map(({ senha_hash, ...p }) => p);
    registrarLog("GET", "/participantes", 200, { total: lista.length, vagas: MAX_PARTICIPANTES, participantes: lista.map((p) => ({ ...p, foto_url: "(base64 da foto)" })) });
    return { status: 200, body: { total: lista.length, vagas: MAX_PARTICIPANTES, participantes: lista } };
  }

  // qualquer correção de RESULTADO FINAL ou de PALPITE de qualquer participante torna desatualizados
  // os dados já calculados nas telas Pontuação, Classificação, Desempenho e Palpites de Todos (todas
  // derivam do mesmo jogos+palpites). Zera o estado delas aqui pra garantir que a próxima vez que forem
  // abertas, busquem tudo de novo do zero — nunca mostrando um número antigo por engano.
  function invalidarTelasDerivadas() {
    setClassificacao([]);
    setEvolucaoRodadas([]);
    setEvolucaoSeries([]);
    setRodadasVisualizacao([]);
    setRodadaRegistrados([]);
    setRodadaNaoRegistrados([]);
    setRodadaTodos([]);
  }

  function encerradoParaEdicao(payload) {
    const c = competicoesRef.current.find((x) => x.id === compAtivaRef.current);
    return !!(c && c.finalizada && payload && payload.id !== idDoDono(bancoRef.current));
  }

  async function apiCadastrarJogo(tok, { rodada, fase, nomeRodada, mandante, visitante, mandanteClubeId, visitanteClubeId, data, hora }) {
    await delay(450);
    const payload = lerToken(tok);
    if (!payload) {
      const body = { erro: "Token inválido ou ausente." };
      registrarLog("POST", "/jogos", 401, body);
      return { status: 401, body };
    }
    if (!payload.isAdmin) {
      const body = { erro: "Só o Administrador pode cadastrar jogos." };
      registrarLog("POST", "/jogos", 403, body);
      return { status: 403, body };
    }
    jogosRef.current = (await carregarJogos()) ?? jogosRef.current; // busca o estado mais atual salvo
    if ((!rodada && !(fase || "").trim()) || !mandante.trim() || !visitante.trim() || !data || !hora) {
      const body = { erro: "Preencha rodada, times, data e hora do jogo." };
      registrarLog("POST", "/jogos", 400, body);
      return { status: 400, body };
    }
    const compDoJogo = competicoesRef.current.find((c) => c.id === compAtivaRef.current);
    if (compDoJogo?.finalizada) {
      const body = { erro: "A competição está finalizada. Reabra a competição para cadastrar novos jogos." };
      registrarLog("POST", "/jogos", 409, body);
      return { status: 409, body };
    }
    const faseTitulo = (fase || "").trim();
    let numeroRodada = Number(rodada);
    if (faseTitulo) {
      // fase extra: usa a próxima rodada livre a partir da 39
      numeroRodada = Math.max(MAX_JOGOS, ...jogosRef.current.map((j) => j.rodada)) + 1;
      if (jogosRef.current.filter((j) => j.rodada > MAX_JOGOS).length >= MAX_JOGOS_FASES) {
        const body = { erro: `Limite de ${MAX_JOGOS_FASES} jogos de fases extras atingido.` };
        registrarLog("POST", "/jogos", 409, body);
        return { status: 409, body };
      }
    } else {
      if (numeroRodada > MAX_JOGOS) {
        const body = { erro: "Rodadas acima de 38 são fases extras — informe o título da fase." };
        registrarLog("POST", "/jogos", 409, body);
        return { status: 409, body };
      }
      if (jogosRef.current.filter((j) => j.rodada <= MAX_JOGOS).length >= MAX_JOGOS) {
        const body = { erro: `Já foram cadastrados os ${MAX_JOGOS} jogos desta competição.` };
        registrarLog("POST", "/jogos", 409, body);
        return { status: 409, body };
      }
    }
    const jogo = {
      id: crypto.randomUUID(),
      rodada: numeroRodada,
      nomeRodada: faseTitulo ? "" : (nomeRodada || "").trim().slice(0, 40), // nome opcional da rodada normal (1º Turno...)
      fase: faseTitulo, // vazio = rodada normal; preenchido = fase extra (Play-off, Quartas, Semifinal, Final...)
      mandante: mandante.trim(),
      visitante: visitante.trim(),
      mandanteClubeId: mandanteClubeId || null, // referência ao time cadastrado em "Times", usada só pra buscar o escudo
      visitanteClubeId: visitanteClubeId || null,
      data,
      hora,
      liberado: false, // REGRA: toda rodada nasce BLOQUEADA pra palpite — só abre quando o Admin libera na tela "Liberar Palpites"
      resultadoMandante: null,
      resultadoVisitante: null,
      criado_em: new Date().toISOString(),
    };
    jogosRef.current = [...jogosRef.current, jogo];
    await salvarJogos(jogosRef.current);
    jogosFetchIdRef.current++; // invalida qualquer busca antiga ainda em andamento
    setJogos([...jogosRef.current].sort((a, b) => a.rodada - b.rodada));
    invalidarTelasDerivadas(); // nova rodada cadastrada: seletores de rodada (Palpites de Todos etc.) precisam recarregar
    registrarLog("POST", "/jogos", 201, { jogo });
    return { status: 201, body: { jogo } };
  }

  // REGRA: só existe UMA rodada liberada por vez pros participantes.
  // Ao liberar uma rodada, TODAS as outras — anteriores e futuras — voltam a ficar bloqueadas automaticamente.
  async function apiLiberarRodada(tok, jogoId, liberar) {
    await delay(400);
    const payload = lerToken(tok);
    if (payload && encerradoParaEdicao(payload)) return { status: 409, body: { erro: "BOLÃO ENCERRADO — esta competição agora é somente para visualização e geração de PDF." } };
    if (!payload || !payload.isAdmin) {
      const body = { erro: "Só o Administrador pode liberar os palpites." };
      registrarLog("PUT", `/jogos/${jogoId}/liberar`, 403, body);
      return { status: 403, body };
    }
    jogosRef.current = (await carregarJogos()) ?? jogosRef.current;
    const idx = jogosRef.current.findIndex((j) => j.id === jogoId);
    if (idx === -1) {
      const body = { erro: "Jogo não encontrado." };
      registrarLog("PUT", `/jogos/${jogoId}/liberar`, 404, body);
      return { status: 404, body };
    }
    if (liberar) {
      jogosRef.current = jogosRef.current.map((j) => ({ ...j, liberado: j.id === jogoId }));
    } else {
      jogosRef.current[idx] = { ...jogosRef.current[idx], liberado: false };
    }
    await salvarJogos(jogosRef.current);
    jogosFetchIdRef.current++; // invalida qualquer busca antiga ainda em andamento
    setJogos([...jogosRef.current].sort((a, b) => a.rodada - b.rodada));
    registrarLog("PUT", `/jogos/${jogoId}/liberar`, 200, { liberado: liberar });
    return { status: 200, body: { ok: true } };
  }

  async function apiSalvarResultado(tok, jogoId, resultadoMandante, resultadoVisitante) {
    await delay(400);
    const payload = lerToken(tok);
    if (payload && encerradoParaEdicao(payload)) return { status: 409, body: { erro: "BOLÃO ENCERRADO — esta competição agora é somente para visualização e geração de PDF." } };
    if (!payload || !payload.isAdmin) {
      const body = { erro: "Só o Administrador pode registrar o resultado final." };
      registrarLog("PUT", `/jogos/${jogoId}/resultado`, 403, body);
      return { status: 403, body };
    }
    const rm = Number(resultadoMandante), rv = Number(resultadoVisitante);
    if (resultadoMandante === "" || resultadoVisitante === "" || isNaN(rm) || isNaN(rv) || rm < 0 || rv < 0) {
      const body = { erro: "Informe um placar final válido para os dois times." };
      registrarLog("PUT", `/jogos/${jogoId}/resultado`, 400, body);
      return { status: 400, body };
    }
    jogosRef.current = (await carregarJogos()) ?? jogosRef.current;
    const idx = jogosRef.current.findIndex((j) => j.id === jogoId);
    if (idx === -1) {
      const body = { erro: "Jogo não encontrado." };
      registrarLog("PUT", `/jogos/${jogoId}/resultado`, 404, body);
      return { status: 404, body };
    }
    jogosRef.current[idx] = { ...jogosRef.current[idx], resultadoMandante: rm, resultadoVisitante: rv };
    await salvarJogos(jogosRef.current);
    jogosFetchIdRef.current++; // invalida qualquer busca antiga ainda em andamento
    setJogos([...jogosRef.current].sort((a, b) => a.rodada - b.rodada));
    invalidarTelasDerivadas(); // resultado mudou: Pontuação, Classificação, Desempenho e Palpites de Todos precisam recalcular
    registrarLog("PUT", `/jogos/${jogoId}/resultado`, 200, { resultadoMandante: rm, resultadoVisitante: rv });
    return { status: 200, body: { ok: true } };
  }

  async function apiListarJogos(tok) {
    await delay(350);
    if (!lerToken(tok)) {
      const body = { erro: "Token inválido ou ausente." };
      registrarLog("GET", "/jogos", 401, body);
      return { status: 401, body };
    }
    jogosRef.current = (await carregarJogos()) ?? jogosRef.current; // busca o estado mais atual salvo
    const lista = [...jogosRef.current].sort((a, b) => a.rodada - b.rodada);
    registrarLog("GET", "/jogos", 200, { total: lista.length, vagas: MAX_JOGOS, jogos: lista });
    return { status: 200, body: { total: lista.length, jogos: lista } };
  }

  // Administrador e Membro da Comissão podem alterar nome, data, hora e times de um jogo já cadastrado
  async function apiEditarJogo(tok, id, { nome, data, hora, mandanteClubeId, visitanteClubeId, mandante, visitante }) {
    await delay(350);
    const payload = lerToken(tok);
    if (payload && encerradoParaEdicao(payload)) return { status: 409, body: { erro: "BOLÃO ENCERRADO — esta competição agora é somente para visualização e geração de PDF." } };
    if (!payload || !payload.isAdmin) return { status: 403, body: { erro: "Só o Administrador ou a Comissão pode alterar jogos." } };
    if (!data || !hora || !mandante || !visitante) return { status: 400, body: { erro: "Preencha data, hora e os dois times." } };
    if (mandanteClubeId && mandanteClubeId === visitanteClubeId) return { status: 400, body: { erro: "Mandante e visitante não podem ser o mesmo time." } };
    jogosRef.current = (await carregarJogos()) ?? jogosRef.current;
    const alvo = jogosRef.current.find((j) => j.id === id);
    if (!alvo) return { status: 404, body: { erro: "Jogo não encontrado." } };
    const nomeLimpo = (nome || "").trim().slice(0, 40);
    jogosRef.current = jogosRef.current.map((j) => (j.id !== id ? j : {
      ...j, data, hora, mandante, visitante, mandanteClubeId: mandanteClubeId || null, visitanteClubeId: visitanteClubeId || null,
      ...(j.rodada > MAX_JOGOS ? { fase: nomeLimpo || j.fase } : { nomeRodada: nomeLimpo }),
    }));
    await salvarJogos(jogosRef.current);
    jogosFetchIdRef.current++;
    setJogos([...jogosRef.current].sort((a, b) => a.rodada - b.rodada));
    invalidarTelasDerivadas();
    registrarLog("PUT", `/jogos/${id}`, 200, { ok: true });
    return { status: 200, body: { ok: true } };
  }

  async function apiExcluirJogo(tok, id) {
    await delay(300);
    const payload = lerToken(tok);
    if (payload && encerradoParaEdicao(payload)) return { status: 409, body: { erro: "BOLÃO ENCERRADO — esta competição agora é somente para visualização e geração de PDF." } };
    if (!payload || !payload.isAdmin) {
      const body = { erro: "Só o Administrador pode remover jogos." };
      registrarLog("DELETE", `/jogos/${id}`, 403, body);
      return { status: 403, body };
    }
    jogosRef.current = ((await carregarJogos()) ?? jogosRef.current).filter((j) => j.id !== id);
    await salvarJogos(jogosRef.current);
    jogosFetchIdRef.current++; // invalida qualquer busca antiga ainda em andamento
    setJogos([...jogosRef.current].sort((a, b) => a.rodada - b.rodada));
    invalidarTelasDerivadas(); // jogo apagado: também precisa recalcular Pontuação, Classificação, Desempenho e Palpites de Todos
    registrarLog("DELETE", `/jogos/${id}`, 200, { ok: true });
    return { status: 200, body: { ok: true } };
  }

  function ordenarClubes(lista) {
    return [...lista].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
  }

  async function apiCadastrarClube(tok, { nome, escudo_url }) {
    await delay(350);
    const payload = lerToken(tok);
    if (payload && encerradoParaEdicao(payload)) return { status: 409, body: { erro: "BOLÃO ENCERRADO — esta competição agora é somente para visualização e geração de PDF." } };
    if (!payload || !payload.isAdmin) {
      const body = { erro: "Só o Administrador pode cadastrar times." };
      registrarLog("POST", "/clubes", 403, body);
      return { status: 403, body };
    }
    clubesRef.current = (await carregarClubes()) ?? clubesRef.current; // busca o estado mais atual salvo
    if (!nome.trim()) {
      const body = { erro: "Informe o nome do time." };
      registrarLog("POST", "/clubes", 400, body);
      return { status: 400, body };
    }
    const clube = {
      id: crypto.randomUUID(),
      nome: nome.trim(),
      escudo_url: escudo_url || "",
      criado_em: new Date().toISOString(),
    };
    clubesRef.current = [...clubesRef.current, clube];
    await salvarClubes(clubesRef.current);
    setClubes(ordenarClubes(clubesRef.current));
    registrarLog("POST", "/clubes", 201, { clube: { ...clube, escudo_url: "(base64 do escudo)" } });
    return { status: 201, body: { clube } };
  }

  async function apiListarClubes(tok) {
    await delay(300);
    if (!lerToken(tok)) {
      const body = { erro: "Token inválido ou ausente." };
      registrarLog("GET", "/clubes", 401, body);
      return { status: 401, body };
    }
    clubesRef.current = (await carregarClubes()) ?? clubesRef.current; // busca o estado mais atual salvo
    const lista = ordenarClubes(clubesRef.current);
    registrarLog("GET", "/clubes", 200, { total: lista.length, clubes: lista.map((c) => ({ ...c, escudo_url: "(base64 do escudo)" })) });
    return { status: 200, body: { clubes: lista } };
  }

  async function apiExcluirClube(tok, id) {
    await delay(300);
    const payload = lerToken(tok);
    if (payload && encerradoParaEdicao(payload)) return { status: 409, body: { erro: "BOLÃO ENCERRADO — esta competição agora é somente para visualização e geração de PDF." } };
    if (!payload || !payload.isAdmin) {
      const body = { erro: "Só o Administrador pode remover times." };
      registrarLog("DELETE", `/clubes/${id}`, 403, body);
      return { status: 403, body };
    }
    clubesRef.current = ((await carregarClubes()) ?? clubesRef.current).filter((c) => c.id !== id);
    await salvarClubes(clubesRef.current);
    setClubes(ordenarClubes(clubesRef.current));
    registrarLog("DELETE", `/clubes/${id}`, 200, { ok: true });
    return { status: 200, body: { ok: true } };
  }

  // qualquer participante logado pode apostar; Admin também pode apostar em nome de outro participante
  async function apiSalvarPalpite(tok, { jogoId, placarMandante, placarVisitante, participanteIdAlvo, inbox }) {
    await delay(400);
    const payload = lerToken(tok);
    if (!payload) {
      const body = { erro: "Token inválido ou ausente." };
      registrarLog("POST", "/palpites", 401, body);
      return { status: 401, body };
    }
    let participanteId = payload.id;
    if (participanteIdAlvo && participanteIdAlvo !== payload.id) {
      if (!payload.isAdmin) {
        const body = { erro: "Só o Administrador pode registrar palpite em nome de outro participante." };
        registrarLog("POST", "/palpites", 403, body);
        return { status: 403, body };
      }
      participanteId = participanteIdAlvo;
    }
    const pm = Number(placarMandante), pv = Number(placarVisitante);
    if (placarMandante === "" || placarVisitante === "" || isNaN(pm) || isNaN(pv) || pm < 0 || pv < 0) {
      const body = { erro: "Informe um placar válido para os dois times." };
      registrarLog("POST", "/palpites", 400, body);
      return { status: 400, body };
    }
    {
      const compAtual = competicoesRef.current.find((c) => c.id === compAtivaRef.current);
      if (compAtual?.finalizada && payload.id !== idDoDono(bancoRef.current)) {
        const body = { erro: "BOLÃO ENCERRADO — palpites encerrados." };
        registrarLog("POST", "/palpites", 403, body);
        return { status: 403, body };
      }
      if (!payload.isAdmin && compAtual?.membros?.[payload.id] !== "aprovado") {
        const body = { erro: "Você não faz parte desta competição." };
        registrarLog("POST", "/palpites", 403, body);
        return { status: 403, body };
      }
    }
    jogosRef.current = (await carregarJogos()) ?? jogosRef.current;
    const jogo = jogosRef.current.find((j) => j.id === jogoId);
    if (!jogo) {
      const body = { erro: "Jogo não encontrado." };
      registrarLog("POST", "/palpites", 404, body);
      return { status: 404, body };
    }
    // REGRA 1: participante só posta/edita palpite se ESSA rodada estiver liberada pelo Admin.
    // O Admin está isento — pode registrar/editar palpite de qualquer rodada, a qualquer momento.
    if (!payload.isAdmin && !jogo.liberado) {
      const body = { erro: "Os palpites dessa rodada ainda não foram liberados pelo Administrador." };
      registrarLog("POST", "/palpites", 409, body);
      return { status: 409, body };
    }
    // REGRA 2: mesmo liberada, a rodada fecha pra participantes no instante exato do início da partida
    // (data/hora cadastradas) e continua fechada com o jogo em andamento e depois de encerrado — não reabre.
    // O Admin, de novo, está isento dessa trava.
    if (jogoJaComecou(jogo) && !payload.isAdmin) {
      const body = { erro: "Esse jogo já começou. Não é mais possível registrar ou alterar palpite." };
      registrarLog("POST", "/palpites", 409, body);
      return { status: 409, body };
    }
    palpitesRef.current = (await carregarPalpites()) ?? palpitesRef.current; // busca o estado mais atual salvo
    const existente = palpitesRef.current.find((p) => p.participanteId === participanteId && p.jogoId === jogoId);
    if (existente) {
      existente.placarMandante = pm;
      existente.placarVisitante = pv;
      existente.inbox = !!inbox;
      existente.atualizadoEm = new Date().toISOString();
    } else {
      palpitesRef.current.push({
        id: crypto.randomUUID(), participanteId, jogoId,
        placarMandante: pm, placarVisitante: pv, inbox: !!inbox, atualizadoEm: new Date().toISOString(),
      });
    }
    await salvarPalpitesStorage(palpitesRef.current);
    invalidarTelasDerivadas(); // palpite de algum participante mudou: os totais/relatórios precisam recalcular
    registrarLog("POST", "/palpites", 200, { jogoId, participanteId, placarMandante: pm, placarVisitante: pv });
    return { status: 200, body: { ok: true } };
  }

  // Admin apaga o palpite de um participante (volta ao estado "vazio", como se nunca tivesse postado)
  async function apiLimparPalpite(tok, { jogoId, participanteIdAlvo }) {
    await delay(300);
    const payload = lerToken(tok);
    if (payload && encerradoParaEdicao(payload)) return { status: 409, body: { erro: "BOLÃO ENCERRADO — esta competição agora é somente para visualização e geração de PDF." } };
    if (!payload || !payload.isAdmin) {
      return { status: 403, body: { erro: "Só o Administrador pode apagar um palpite." } };
    }
    const alvo = participanteIdAlvo || payload.id;
    palpitesRef.current = (await carregarPalpites()) ?? palpitesRef.current;
    palpitesRef.current = palpitesRef.current.filter((p) => !(p.participanteId === alvo && p.jogoId === jogoId));
    await salvarPalpitesStorage(palpitesRef.current);
    invalidarTelasDerivadas();
    registrarLog("DELETE", "/palpites", 200, { jogoId, participanteId: alvo });
    return { status: 200, body: { ok: true } };
  }

  // targetId opcional: só o Admin pode consultar os palpites de outro participante
  async function apiListarMeusPalpites(tok, targetId) {
    await delay(350);
    const payload = lerToken(tok);
    if (!payload) {
      const body = { erro: "Token inválido ou ausente." };
      registrarLog("GET", "/palpites/meus", 401, body);
      return { status: 401, body };
    }
    let idAlvo = payload.id;
    if (targetId && targetId !== payload.id) {
      if (!payload.isAdmin) {
        const body = { erro: "Só o Administrador pode ver os palpites de outro participante." };
        registrarLog("GET", "/palpites/meus", 403, body);
        return { status: 403, body };
      }
      idAlvo = targetId;
    }
    palpitesRef.current = (await carregarPalpites()) ?? palpitesRef.current;
    const meus = palpitesRef.current.filter((p) => p.participanteId === idAlvo);
    registrarLog("GET", "/palpites/meus", 200, { total: meus.length, palpites: meus });
    return { status: 200, body: { palpites: meus } };
  }

  // lista, pra um jogo específico, quem já registrou palpite e quem ainda não
  async function apiListarPalpitesDoJogo(tok, jogoId) {
    await delay(350);
    if (!lerToken(tok)) {
      const body = { erro: "Token inválido ou ausente." };
      registrarLog("GET", `/jogos/${jogoId}/palpites`, 401, body);
      return { status: 401, body };
    }
    const [participantesLidos, palpitesLidos] = await Promise.all([carregarParticipantesDaCompeticao(), carregarPalpites()]);
    const participantes = participantesLidos ?? filtrarPorCompeticao(bancoRef.current);
    const palpites = palpitesLidos ?? palpitesRef.current;
    const doJogo = palpites.filter((p) => p.jogoId === jogoId);
    const jogoRef = jogosRef.current.find((j) => j.id === jogoId);
    const payloadLista = lerToken(tok);
    const registrados = [];
    const naoRegistrados = [];
    const todos = [];
    participantes.forEach((part) => {
      const p = doJogo.find((x) => x.participanteId === part.id);
      if (p) {
        // POSTAR IN-BOX: o placar fica oculto para os outros até o início da partida (rodada fechada)
        const oculto = !!p.inbox && !jogoJaComecou(jogoRef);
        const pmL = oculto ? null : p.placarMandante, pvL = oculto ? null : p.placarVisitante;
        registrados.push({ nome: part.nome, placarMandante: pmL, placarVisitante: pvL, inbox: !!p.inbox, oculto });
        todos.push({ nome: part.nome, placarMandante: pmL, placarVisitante: pvL, registrado: true, inbox: !!p.inbox, oculto });
      } else {
        naoRegistrados.push({ nome: part.nome });
        todos.push({ nome: part.nome, placarMandante: null, placarVisitante: null, registrado: false });
      }
    });
    registrados.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    naoRegistrados.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    todos.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    registrarLog("GET", `/jogos/${jogoId}/palpites`, 200, { registrados, naoRegistrados });
    return { status: 200, body: { registrados, naoRegistrados, todos } };
  }

  // edição do próprio perfil (nome, e-mail, senha e foto) — o celular/login não muda
  // calcula a classificação: compara cada palpite com o resultado final já registrado
  // evolução acumulada de pontos, rodada a rodada, pra montar o gráfico de Desempenho
  async function apiListarEvolucao(tok) {
    await delay(450);
    if (!lerToken(tok)) {
      const body = { erro: "Token inválido ou ausente." };
      registrarLog("GET", "/desempenho", 401, body);
      return { status: 401, body };
    }
    const [participantesLidos, jogosLidos, palpitesLidos] = await Promise.all([
      carregarParticipantesDaCompeticao(), carregarJogos(), carregarPalpites(),
    ]);
    const participantes = participantesLidos ?? filtrarPorCompeticao(bancoRef.current);
    const jogosSalvos = jogosLidos ?? jogosRef.current;
    const palpitesSalvos = palpitesLidos ?? palpitesRef.current;
    const jogosComResultado = jogosSalvos
      .filter((j) => j.resultadoMandante !== null && j.resultadoMandante !== undefined)
      .sort((a, b) => a.rodada - b.rodada);

    const series = participantes.map((part) => {
      let acumulado = 0;
      const valores = jogosComResultado.map((j) => {
        const p = palpitesSalvos.find((x) => x.participanteId === part.id && x.jogoId === j.id);
        if (p) acumulado += classificarPalpite(p.placarMandante, p.placarVisitante, j.resultadoMandante, j.resultadoVisitante);
        return acumulado;
      });
      return { participanteId: part.id, nome: part.nome, valores };
    });

    // ordena do maior pro menor pontuação acumulada final (empate resolvido por ordem alfabética)
    const total = (valores) => (valores.length ? valores[valores.length - 1] : 0);
    series.sort((a, b) => total(b) - total(a) || a.nome.localeCompare(b.nome, "pt-BR"));

    registrarLog("GET", "/desempenho", 200, { rodadas: jogosComResultado.length, participantes: series.length });
    return { status: 200, body: { rodadas: jogosComResultado.map((j) => j.rodada), series } };
  }

  async function apiListarPontuacao(tok) {
    await delay(450);
    if (!lerToken(tok)) {
      const body = { erro: "Token inválido ou ausente." };
      registrarLog("GET", "/pontuacao", 401, body);
      return { status: 401, body };
    }
    const [participantesLidos, jogosLidos, palpitesLidos] = await Promise.all([
      carregarParticipantesDaCompeticao(), carregarJogos(), carregarPalpites(),
    ]);
    const participantes = participantesLidos ?? filtrarPorCompeticao(bancoRef.current);
    const jogosSalvos = jogosLidos ?? jogosRef.current;
    const palpitesSalvos = palpitesLidos ?? palpitesRef.current;
    const jogosComResultado = jogosSalvos.filter(
      (j) => j.resultadoMandante !== null && j.resultadoMandante !== undefined
    );

    const linhas = participantes.map((part) => {
      let cravadas = 0, quatro = 0, tres = 0, um = 0, zero = 0, wo = 0, pontos = 0;
      jogosComResultado.forEach((j) => {
        const p = palpitesSalvos.find((x) => x.participanteId === part.id && x.jogoId === j.id);
        if (!p) { wo++; return; } // não postou o palpite até o início da partida = W.O.
        const pts = classificarPalpite(p.placarMandante, p.placarVisitante, j.resultadoMandante, j.resultadoVisitante);
        pontos += pts;
        if (pts === 6) cravadas++;
        else if (pts === 4) quatro++;
        else if (pts === 3) tres++;
        else if (pts === 1) um++;
        else zero++;
      });
      return { id: part.id, nome: part.nome, foto_url: part.foto_url || "", cravadas, quatro, tres, um, zero, wo, pontos };
    });

    linhas.sort((a, b) => {
      if (b.pontos !== a.pontos) return b.pontos - a.pontos; // critério principal: mais pontos totais
      // a partir daqui, só entra em ação se os pontos totais estiverem EMPATADOS:
      if (b.cravadas !== a.cravadas) return b.cravadas - a.cravadas; // 1º: mais cravadas (6 pontos)
      if (b.quatro !== a.quatro) return b.quatro - a.quatro; // 2º: mais "X 4" (4 pontos)
      if (b.tres !== a.tres) return b.tres - a.tres; // 3º: mais "X 3"
      if (b.um !== a.um) return b.um - a.um; // 4º: mais "X 1"
      if (a.wo !== b.wo) return a.wo - b.wo; // 5º: menos vezes em branco/W.O.
      if (a.zero !== b.zero) return a.zero - b.zero; // 6º: menos vezes que postou e não pontuou ("X 0")
      return a.nome.localeCompare(b.nome, "pt-BR"); // empate final: ordem alfabética
    });

    registrarLog("GET", "/pontuacao", 200, { jogosContabilizados: jogosComResultado.length, total: linhas.length });
    return { status: 200, body: { classificacao: linhas, jogosContabilizados: jogosComResultado.length } };
  }

  // HALL DA FAMA: reaproveita a mesma classificação geral (com o critério de desempate oficial) pro
  // pódio geral e pra "Zona de Rebaixamento", e calcula à parte a pontuação DE CADA RODADA (não acumulada)
  // pra montar o "Top 4 da rodada" navegável.
  async function apiListarHallDaFama(tok) {
    await delay(450);
    if (!lerToken(tok)) {
      const body = { erro: "Token inválido ou ausente." };
      registrarLog("GET", "/hall-da-fama", 401, body);
      return { status: 401, body };
    }
    const geralRes = await apiListarPontuacao(tok);
    const geral = geralRes.status === 200 ? geralRes.body.classificacao : [];
    // mapa "id do participante -> posição na Classificação Geral" (0 = 1º colocado), usado só pra desempatar
    // quem exatamente entra nos 4 do Top 4 da Rodada quando duas ou mais pessoas empatam com a mesma pontuação
    const posicaoGeral = new Map(geral.map((g, idx) => [g.id, idx]));

    const [participantesLidos, jogosLidos, palpitesLidos] = await Promise.all([
      carregarParticipantesDaCompeticao(), carregarJogos(), carregarPalpites(),
    ]);
    const participantes = participantesLidos ?? filtrarPorCompeticao(bancoRef.current);
    const jogosSalvos = jogosLidos ?? jogosRef.current;
    const palpitesSalvos = palpitesLidos ?? palpitesRef.current;
    const jogosComResultado = jogosSalvos.filter(
      (j) => j.resultadoMandante !== null && j.resultadoMandante !== undefined
    );
    const rodadasComResultado = [...new Set(jogosComResultado.map((j) => j.rodada))].sort((a, b) => a - b);

    const porRodada = rodadasComResultado.map((rodada) => {
      const jogosDaRodada = jogosComResultado.filter((j) => j.rodada === rodada);
      const linhas = participantes.map((part) => {
        let pontos = 0;
        jogosDaRodada.forEach((j) => {
          const p = palpitesSalvos.find((x) => x.participanteId === part.id && x.jogoId === j.id);
          if (!p) return; // não postou nessa rodada específica = 0 pontos nela (sem penalizar o ranking da rodada)
          pontos += classificarPalpite(p.placarMandante, p.placarVisitante, j.resultadoMandante, j.resultadoVisitante);
        });
        return { id: part.id, nome: part.nome, foto_url: part.foto_url || "", pontos };
      });
      linhas.sort((a, b) => {
        if (b.pontos !== a.pontos) return b.pontos - a.pontos; // critério principal: mais pontos na rodada
        // empate na pontuação da rodada: desempata pela Classificação Geral (quem está melhor colocado no geral entra primeiro)
        const posA = posicaoGeral.has(a.id) ? posicaoGeral.get(a.id) : Infinity;
        const posB = posicaoGeral.has(b.id) ? posicaoGeral.get(b.id) : Infinity;
        if (posA !== posB) return posA - posB;
        return a.nome.localeCompare(b.nome, "pt-BR"); // último recurso, se nem no geral desempatar
      });
      // Normalmente mostra exatamente os 4 primeiros da rodada (o desempate acima já decide quem são).
      // EXCEÇÃO: se o corte cair bem em cima de quem CRAVOU o placar (6 pontos) e tiver mais gente empatada
      // nos mesmos 6 pontos, amplia a lista pra incluir todo mundo que cravou — ninguém que acertou na mosca
      // fica de fora só por "azar" na ordem. Empates abaixo de 6 pontos NÃO expandem a lista.
      let corte = Math.min(4, linhas.length);
      if (linhas.length > 4 && linhas[3].pontos === 6) {
        while (corte < linhas.length && linhas[corte].pontos === 6) corte++;
      }
      return { rodada, top4: linhas.slice(0, corte) };
    });

    const body = { geral, porRodada };
    registrarLog("GET", "/hall-da-fama", 200, { totalGeral: geral.length, rodadasComResultado: porRodada.length });
    return { status: 200, body };
  }

  // monta, pra cada rodada já com resultado, a lista de todos os participantes com o palpite daquela
  // rodada, os pontos ganhos nela e o total acumulado até ali — é o que alimenta a tela "PALPITES" (visualização)
  async function apiListarVisualizacaoPalpites(tok) {
    await delay(450);
    if (!lerToken(tok)) {
      const body = { erro: "Token inválido ou ausente." };
      registrarLog("GET", "/palpites/visualizacao", 401, body);
      return { status: 401, body };
    }
    const [participantesLidos, jogosLidos, palpitesLidos] = await Promise.all([
      carregarParticipantesDaCompeticao(), carregarJogos(), carregarPalpites(),
    ]);
    const participantes = participantesLidos ?? filtrarPorCompeticao(bancoRef.current);
    const jogosSalvos = jogosLidos ?? jogosRef.current;
    const palpitesSalvos = palpitesLidos ?? palpitesRef.current;

    const rodadasComResultado = jogosSalvos
      .filter((j) => j.resultadoMandante !== null && j.resultadoMandante !== undefined)
      .sort((a, b) => a.rodada - b.rodada);

    const participantesOrdenados = [...participantes].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    const acumuladoPorParticipante = {};
    participantesOrdenados.forEach((p) => { acumuladoPorParticipante[p.id] = 0; });

    const rodadas = rodadasComResultado.map((j) => {
      const linhas = participantesOrdenados.map((part) => {
        const palpite = palpitesSalvos.find((x) => x.participanteId === part.id && x.jogoId === j.id);
        let pontos, placarMandante, placarVisitante, isWO, oculto = false;
        if (!palpite) {
          pontos = 0; isWO = true; placarMandante = null; placarVisitante = null;
        } else {
          isWO = false;
          placarMandante = palpite.placarMandante;
          placarVisitante = palpite.placarVisitante;
          if (palpite.inbox && !jogoJaComecou(j)) { placarMandante = null; placarVisitante = null; oculto = true; }
          pontos = classificarPalpite(palpite.placarMandante, palpite.placarVisitante, j.resultadoMandante, j.resultadoVisitante);
        }
        acumuladoPorParticipante[part.id] += pontos;
        return {
          participanteId: part.id,
          nome: part.nome,
          placarMandante, placarVisitante, isWO, pontos, oculto,
          acumulado: acumuladoPorParticipante[part.id],
        };
      });
      return {
        id: j.id, rodada: j.rodada, mandante: j.mandante, visitante: j.visitante,
        data: j.data, hora: j.hora,
        resultadoMandante: j.resultadoMandante, resultadoVisitante: j.resultadoVisitante,
        linhas,
      };
    });

    registrarLog("GET", "/palpites/visualizacao", 200, { totalRodadas: rodadas.length });
    return { status: 200, body: { rodadas } };
  }

  // promove um participante a Administrador (mesmos privilégios) — só quem já é Admin pode fazer isso
  // Admin exclui um participante (ou a si mesmo)
  // Exclui o participante APENAS da competição atual (vínculo + palpites dela). A conta e as outras competições não são afetadas.
  async function apiExcluirParticipanteDaCompeticao(tok, participanteId) {
    await delay(400);
    const payload = lerToken(tok);
    if (payload && encerradoParaEdicao(payload)) return { status: 409, body: { erro: "BOLÃO ENCERRADO — esta competição agora é somente para visualização e geração de PDF." } };
    if (!payload || !payload.isAdmin) {
      return { status: 403, body: { erro: "Só o Administrador ou Membro da Comissão pode excluir participantes." } };
    }
    const compId = compAtivaRef.current;
    if (!compId) return { status: 400, body: { erro: "Nenhuma competição selecionada." } };
    // proteção: nem o Administrador exclui participantes de uma competição encerrada (isso apagaria palpites e alteraria a classificação final)
    if (competicoesRef.current.find((c) => c.id === compId)?.finalizada) return { status: 409, body: { erro: "BOLÃO ENCERRADO — para excluir participantes, o Administrador precisa antes reabrir a competição (REVERTER finalização). Gere o PDF do Bolão e faça o Exportar antes, para guardar a classificação final." } };
    const lista = (await carregarParticipantes()) ?? bancoRef.current;
    if (participanteId === idDoDono(lista)) {
      return { status: 403, body: { erro: "O Administrador não pode ser excluído." } };
    }
    palpitesRef.current = (await carregarPalpites()) ?? palpitesRef.current;
    palpitesRef.current = palpitesRef.current.filter((p) => p.participanteId !== participanteId);
    await salvarPalpitesStorage(palpitesRef.current);
    await mutarCompeticoes((cs) => cs.map((c) => {
      if (c.id !== compId) return c; // outras competições ficam intactas
      const m = { ...c.membros }; delete m[participanteId];
      return { ...c, membros: m };
    }));
    invalidarTelasDerivadas();
    registrarLog("DELETE", `/competicoes/${compId}/participantes/${participanteId}`, 200, { participanteId, compId });
    return { status: 200, body: { ok: true } };
  }

  // (uso interno) exclusão da CONTA em si — não fica disponível na tela, pois afetaria todas as competições
  async function apiExcluirParticipante(tok, participanteId) {
    await delay(400);
    const payload = lerToken(tok);
    if (!payload || !payload.isAdmin) {
      const body = { erro: "Só o Administrador pode excluir participantes." };
      registrarLog("DELETE", `/participantes/${participanteId}`, 403, body);
      return { status: 403, body };
    }
    bancoRef.current = (await carregarParticipantes()) ?? bancoRef.current;
    const existe = bancoRef.current.some((p) => p.id === participanteId);
    if (!existe) {
      const body = { erro: "Participante não encontrado." };
      registrarLog("DELETE", `/participantes/${participanteId}`, 404, body);
      return { status: 404, body };
    }
    if (participanteId === idDoDono(bancoRef.current)) {
      const body = { erro: "O Administrador não pode ser excluído." };
      registrarLog("DELETE", `/participantes/${participanteId}`, 403, body);
      return { status: 403, body };
    }
    {
      const enc = (competicoesRef.current || []).filter((c) => c.finalizada && c.membros && c.membros[participanteId]).map((c) => c.nome);
      if (enc.length) {
        const body = { erro: `Esta conta participa de competição encerrada (${enc.join(", ")}). Excluir a conta apagaria a pessoa da classificação final. Reabra a competição antes, se for mesmo necessário.` };
        registrarLog("DELETE", `/participantes/${participanteId}`, 409, body);
        return { status: 409, body };
      }
    }
    bancoRef.current = bancoRef.current.filter((p) => p.id !== participanteId);
    await salvarParticipantes(bancoRef.current);
    setUsers([...bancoRef.current]);
    await mutarCompeticoes((cs) => cs.map((c) => { const m = { ...c.membros }; delete m[participanteId]; return { ...c, membros: m }; }));
    invalidarTelasDerivadas(); // participante removido: sai de Pontuação, Classificação, Desempenho e Palpites de Todos
    registrarLog("DELETE", `/participantes/${participanteId}`, 200, { participanteId });
    return { status: 200, body: { ok: true } };
  }

  // EXCLUIR CADASTRO (arquivamento): a pessoa sai do app (login, senha, celular, e-mail e foto são apagados),
  // mas o NOME e a participação nas competições ENCERRADAS continuam, para não alterar classificações já fechadas.
  // Nas competições ainda abertas a pessoa sai e os palpites dela são apagados.
  async function apiExcluirCadastro(tok, participanteId) {
    await delay(500);
    const payload = lerToken(tok);
    if (!payload) return { status: 401, body: { erro: "Token inválido ou ausente." } };
    const alvoId = participanteId || payload.id;
    const lista = (await carregarParticipantes()) ?? bancoRef.current;
    if (alvoId !== payload.id && payload.id !== idDoDono(lista)) return { status: 403, body: { erro: "Só a própria pessoa ou o Administrador pode excluir um cadastro." } };
    if (alvoId === idDoDono(lista)) return { status: 403, body: { erro: "O cadastro do Administrador não pode ser excluído." } };
    const idx = lista.findIndex((p) => p.id === alvoId && !p.excluido);
    if (idx === -1) return { status: 404, body: { erro: "Cadastro não encontrado." } };
    const comps = (await carregarCompeticoes()) ?? competicoesRef.current;
    // 1) apaga os palpites da pessoa nas competições ABERTAS em que ela participa (as encerradas não são tocadas)
    for (const c of comps) {
      if (c.finalizada || !(c.membros && c.membros[alvoId])) continue;
      const pl = await lerListaChave(chavePalpitesDe(c.id));
      if (pl === null) return { status: 500, body: { erro: "Não foi possível ler os dados agora. Nada foi alterado. Tente de novo." } };
      await storageSet(chavePalpitesDe(c.id), JSON.stringify(pl.filter((x) => x.participanteId !== alvoId)));
    }
    // 2) sai das competições abertas; mantém a participação nas encerradas
    await mutarCompeticoes((cs) => cs.map((c) => {
      if (c.finalizada || !(c.membros && c.membros[alvoId])) return c;
      const m = { ...c.membros }; delete m[alvoId];
      return { ...c, membros: m };
    }));
    const ativa = competicoesRef.current.find((c) => c.id === compAtivaRef.current);
    if (ativa && !ativa.finalizada) palpitesRef.current = palpitesRef.current.filter((x) => x.participanteId !== alvoId);
    // 3) arquiva o cadastro: some o acesso e os dados pessoais (senha, celular, e-mail).
    //    Nome e foto continuam se a pessoa está em competição ENCERRADA — a classificação final não pode mudar.
    const emEncerrada = comps.some((c) => c.finalizada && c.membros && c.membros[alvoId]);
    lista[idx] = { ...lista[idx], excluido: true, excluido_em: new Date().toISOString(), excluido_por: payload.id, senha_hash: "", celular: "", email: "", foto_url: emEncerrada ? (lista[idx].foto_url || "") : "", is_admin: false };
    bancoRef.current = lista;
    await salvarParticipantes(lista);
    setUsers([...lista]);
    invalidarTelasDerivadas();
    registrarLog("DELETE", `/participantes/${alvoId}/cadastro`, 200, { participanteId: alvoId, arquivado: true });
    return { status: 200, body: { ok: true } };
  }

  // Admin zera TUDO: participantes (inclusive ele mesmo), jogos e palpites.
  // O próximo a se cadastrar vira Administrador de novo, como no início.
  async function apiResetGeral(tok) {
    await delay(500);
    const payload = lerToken(tok);
    if (!payload || !payload.isAdmin) {
      const body = { erro: "Só o Administrador pode resetar o aplicativo." };
      registrarLog("POST", "/reset", 403, body);
      return { status: 403, body };
    }
    {
      const lista = (await carregarParticipantes()) ?? bancoRef.current;
      if (idDoDono(lista) !== payload.id) {
        const body = { erro: "Só o Administrador (não o Membro da Comissão) pode resetar o aplicativo." };
        registrarLog("POST", "/reset", 403, body);
        return { status: 403, body };
      }
    }
    const idsCompAntigas = (competicoesRef.current || []).map((c) => c.id);
    bancoRef.current = [];
    jogosRef.current = [];
    palpitesRef.current = [];
    await Promise.all([
      salvarParticipantes([]),
      ...idsCompAntigas.flatMap((id) => [
        storageSet(chaveJogosDe(id), "[]").catch(() => {}),
        storageSet(chavePalpitesDe(id), "[]").catch(() => {}),
        storageSet(chaveClubesDe(id), "[]").catch(() => {}),
      ]),
      storageSet(CHAVE_CHAT, "[]").catch(() => {}),
    ]);
    const compsZeradas = [{ id: COMP_LEGADA_ID, nome: COMP_LEGADA_NOME, criado_em: new Date().toISOString(), membros: {} }];
    competicoesRef.current = compsZeradas;
    await salvarCompeticoes(compsZeradas);
    setCompeticoes(compsZeradas);
    compAtivaRef.current = null;
    setCompAtivaId(null);
    jogosFetchIdRef.current++; // invalida qualquer busca antiga ainda em andamento
    setUsers([]);
    setJogos([]);
    invalidarTelasDerivadas(); // zera Pontuação, Classificação, Desempenho, Palpites de Todos e listas de registrados
    setResultadosForm({});
    setPlacaresForm({});
    setRodadaSelecionadaId("");
    setRodadaVisualizarId("");
    registrarLog("POST", "/reset", 200, { ok: true });
    return { status: 200, body: { ok: true } };
  }

  // Admin / Membro da Comissão define uma senha provisória; no próximo acesso o participante é obrigado a criar uma nova
  async function apiRedefinirSenha(tok, participanteId, senhaProvisoria) {
    await delay(400);
    const payload = lerToken(tok);
    if (!payload || !payload.isAdmin) return { status: 403, body: { erro: "Só o Administrador ou Membro da Comissão pode redefinir senhas." } };
    if (!senhaProvisoria || senhaProvisoria.length < 4) return { status: 400, body: { erro: "A senha provisória precisa ter pelo menos 4 caracteres." } };
    bancoRef.current = (await carregarParticipantes()) ?? bancoRef.current;
    const idx = bancoRef.current.findIndex((p) => p.id === participanteId);
    if (idx === -1) return { status: 404, body: { erro: "Participante não encontrado." } };
    if (participanteId === idDoDono(bancoRef.current) && payload.id !== participanteId) {
      return { status: 403, body: { erro: "A senha do Administrador não pode ser redefinida pela Comissão." } };
    }
    bancoRef.current[idx] = { ...bancoRef.current[idx], senha_hash: await hashSenha(senhaProvisoria), trocar_senha: true };
    await salvarParticipantes(bancoRef.current);
    setUsers([...bancoRef.current]);
    registrarLog("PUT", `/participantes/${participanteId}/senha`, 200, { participanteId });
    return { status: 200, body: { ok: true } };
  }

  async function apiTrocarSenhaObrigatoria(tok, novaSenha) {
    await delay(400);
    const payload = lerToken(tok);
    if (!payload) return { status: 401, body: { erro: "Token inválido ou ausente." } };
    if (!novaSenha || novaSenha.length < 4) return { status: 400, body: { erro: "A nova senha precisa ter pelo menos 4 caracteres." } };
    bancoRef.current = (await carregarParticipantes()) ?? bancoRef.current;
    const idx = bancoRef.current.findIndex((p) => p.id === payload.id);
    if (idx === -1) return { status: 404, body: { erro: "Participante não encontrado." } };
    const { trocar_senha, ...resto } = bancoRef.current[idx];
    bancoRef.current[idx] = { ...resto, senha_hash: await hashSenha(novaSenha) };
    await salvarParticipantes(bancoRef.current);
    setUsers([...bancoRef.current]);
    const { senha_hash, ...semSenha } = bancoRef.current[idx];
    return { status: 200, body: { participante: semSenha } };
  }

  // O membro sai da Comissão por conta própria; o Administrador também pode tirar um membro
  async function apiSairDaComissao(tok, participanteId) {
    await delay(300);
    const payload = lerToken(tok);
    const donoId = idDoDono(bancoRef.current);
    if (!payload || !payload.isAdmin || (payload.id !== participanteId && payload.id !== donoId)) {
      return { status: 403, body: { erro: "Você só pode sair da Comissão por conta própria." } };
    }
    if (participanteId === donoId) return { status: 409, body: { erro: "O Administrador não pode sair da Comissão." } };
    bancoRef.current = (await carregarParticipantes()) ?? bancoRef.current;
    const idx = bancoRef.current.findIndex((x) => x.id === participanteId);
    if (idx === -1) return { status: 404, body: { erro: "Participante não encontrado." } };
    bancoRef.current[idx] = { ...bancoRef.current[idx], is_admin: false };
    await salvarParticipantes(bancoRef.current);
    setUsers([...bancoRef.current]);
    return { status: 200, body: { ok: true } };
  }

  async function apiPromoverAdmin(tok, participanteId) {
    await delay(400);
    const payload = lerToken(tok);
    if (!payload || !payload.isAdmin) {
      const body = { erro: "Só o Administrador pode promover participantes." };
      registrarLog("PUT", `/participantes/${participanteId}/promover`, 403, body);
      return { status: 403, body };
    }
    bancoRef.current = (await carregarParticipantes()) ?? bancoRef.current;
    const idx = bancoRef.current.findIndex((p) => p.id === participanteId);
    if (idx === -1) {
      const body = { erro: "Participante não encontrado." };
      registrarLog("PUT", `/participantes/${participanteId}/promover`, 404, body);
      return { status: 404, body };
    }
    if (bancoRef.current[idx].is_admin) {
      const body = { erro: "Esse participante já é Administrador ou Membro da Comissão." };
      registrarLog("PUT", `/participantes/${participanteId}/promover`, 409, body);
      return { status: 409, body };
    }
    bancoRef.current[idx] = { ...bancoRef.current[idx], is_admin: true };
    await salvarParticipantes(bancoRef.current);
    setUsers([...bancoRef.current]);
    registrarLog("PUT", `/participantes/${participanteId}/promover`, 200, { participanteId });
    return { status: 200, body: { ok: true } };
  }

  // aprovação do CADASTRO (conta) — Administrador ou Comissão
  async function apiAprovarCadastro(tok, id) {
    await delay(250);
    const payload = lerToken(tok);
    if (!payload || !payload.isAdmin) return { status: 403, body: { erro: "Só o Administrador ou a Comissão pode aprovar cadastros." } };
    const lista = (await carregarParticipantes()) ?? bancoRef.current;
    const i = lista.findIndex((p) => p.id === id);
    if (i === -1) return { status: 404, body: { erro: "Cadastro não encontrado." } };
    lista[i] = { ...lista[i], aprovado: true, aprovado_em: new Date().toISOString(), aprovado_por: payload.id };
    bancoRef.current = lista;
    await salvarParticipantes(lista);
    setUsers([...lista]);
    return { status: 200, body: { ok: true } };
  }
  async function apiRecusarCadastro(tok, id) {
    await delay(250);
    const payload = lerToken(tok);
    if (!payload || !payload.isAdmin) return { status: 403, body: { erro: "Só o Administrador ou a Comissão pode recusar cadastros." } };
    const lista = (await carregarParticipantes()) ?? bancoRef.current;
    const alvo = lista.find((p) => p.id === id);
    if (!alvo) return { status: 404, body: { erro: "Cadastro não encontrado." } };
    if (alvo.aprovado !== false) return { status: 409, body: { erro: "Esse cadastro já foi aprovado. Para tirá-lo, use a exclusão de participante." } };
    const nova = lista.filter((p) => p.id !== id);
    bancoRef.current = nova;
    await salvarParticipantes(nova);
    setUsers([...nova]);
    return { status: 200, body: { ok: true } };
  }
  async function apiSituacaoCompeticao(tok, id, aberta) {
    await delay(250);
    const payload = lerToken(tok);
    if (!payload || !payload.isAdmin) return { status: 403, body: { erro: "Só o Administrador ou a Comissão pode abrir ou fechar participações." } };
    await mutarCompeticoes((cs) => cs.map((c) => (c.id === id ? { ...c, situacao: aberta ? "aberta" : "nao_aberta" } : c)));
    return { status: 200, body: { ok: true } };
  }

  // REGRA: participante novo nasce com aprovado=false e não consegue entrar (login bloqueado)
  // até o Admin autorizar aqui — evita gente estranha se cadastrando sem controle.
  async function apiAprovarParticipante(tok, participanteId) {
    await delay(300);
    const payload = lerToken(tok);
    if (payload && encerradoParaEdicao(payload)) return { status: 409, body: { erro: "BOLÃO ENCERRADO — esta competição agora é somente para visualização e geração de PDF." } };
    if (!payload || !payload.isAdmin) {
      const body = { erro: "Só o Administrador pode aprovar participantes." };
      registrarLog("PUT", `/participantes/${participanteId}/aprovar`, 403, body);
      return { status: 403, body };
    }
    const compId = compAtivaRef.current;
    {
      const comps0 = (await carregarCompeticoes()) ?? competicoesRef.current;
      const c0 = comps0.find((c) => c.id === compId);
      const aprovados0 = c0 ? Object.values(c0.membros || {}).filter((v) => v === "aprovado").length : 0;
      if (c0 && c0.membros?.[participanteId] !== "aprovado" && aprovados0 >= MAX_PARTICIPANTES) {
        const body = { erro: `Vagas esgotadas! ${c0.nome} já tem ${MAX_PARTICIPANTES} participantes.` };
        registrarLog("PUT", `/participantes/${participanteId}/aprovar`, 409, body);
        return { status: 409, body };
      }
    }
    await mutarCompeticoes((cs) => cs.map((c) => (c.id === compId ? { ...c, membros: { ...c.membros, [participanteId]: "aprovado" } } : c)));
    invalidarTelasDerivadas();
    registrarLog("PUT", `/participantes/${participanteId}/aprovar`, 200, { participanteId, competicao: compId });
    return { status: 200, body: { ok: true } };
  }

  // tira a pessoa da competição ativa (recusa um pedido ou remove um participante) — a conta dela continua existindo
  async function apiRemoverMembro(tok, participanteId) {
    await delay(300);
    const payload = lerToken(tok);
    if (payload && encerradoParaEdicao(payload)) return { status: 409, body: { erro: "BOLÃO ENCERRADO — esta competição agora é somente para visualização e geração de PDF." } };
    if (!payload || !payload.isAdmin) {
      const body = { erro: "Só o Administrador pode remover participantes de uma competição." };
      return { status: 403, body };
    }
    const compId = compAtivaRef.current;
    if (competicoesRef.current.find((c) => c.id === compId)?.finalizada) return { status: 409, body: { erro: "BOLÃO ENCERRADO — para excluir participantes, o Administrador precisa antes reabrir a competição (REVERTER finalização). Gere o PDF do Bolão e faça o Exportar antes, para guardar a classificação final." } };
    await mutarCompeticoes((cs) => cs.map((c) => {
      if (c.id !== compId) return c;
      const m = { ...c.membros }; delete m[participanteId];
      return { ...c, membros: m };
    }));
    invalidarTelasDerivadas();
    return { status: 200, body: { ok: true } };
  }

  async function apiCriarCompeticao(tok, nome, logo, aberta = true) {
    await delay(300);
    const payload = lerToken(tok);
    if (!payload || !payload.isAdmin) return { status: 403, body: { erro: "Só o Administrador pode criar competições." } };
    if (idDoDono((await carregarParticipantes()) ?? bancoRef.current) !== payload.id) {
      return { status: 403, body: { erro: "Só o Administrador (não o Membro da Comissão) pode criar competições." } };
    }
    const limpo = (nome || "").trim();
    if (!limpo) return { status: 400, body: { erro: "Informe o nome da competição." } };
    const atual = (await carregarCompeticoes()) ?? competicoesRef.current;
    if (atual.some((c) => c.nome.trim().toLowerCase() === limpo.toLowerCase())) {
      return { status: 409, body: { erro: "Já existe uma competição com esse nome." } };
    }
    const nova = {
      id: crypto.randomUUID(),
      nome: limpo,
      criado_em: new Date().toISOString(),
      logo: logo || null, // logo oficial (imagem em base64), opcional
      membros: { [payload.id]: "aprovado" }, // quem cria já entra
      situacao: aberta ? "aberta" : "nao_aberta",
    };
    await mutarCompeticoes((cs) => [...cs, nova]);
    return { status: 201, body: { competicao: nova } };
  }

  async function apiRenomearCompeticao(tok, id, nome, logo, link) {
    await delay(300);
    const payload = lerToken(tok);
    if (!payload || !payload.isAdmin) return { status: 403, body: { erro: "Só o Administrador pode renomear competições." } };
    const limpo = (nome || "").trim();
    if (!limpo) return { status: 400, body: { erro: "Informe o nome da competição." } };
    const atual = (await carregarCompeticoes()) ?? competicoesRef.current;
    if (atual.some((c) => c.id !== id && c.nome.trim().toLowerCase() === limpo.toLowerCase())) {
      return { status: 409, body: { erro: "Já existe uma competição com esse nome." } };
    }
    let linkLimpo = (link || "").trim();
    if (linkLimpo && !/^https?:\/\//i.test(linkLimpo)) linkLimpo = "https://" + linkLimpo;
    await mutarCompeticoes((cs) => cs.map((c) => (c.id === id ? { ...c, nome: limpo, link: linkLimpo, ...(logo !== undefined ? { logo } : {}) } : c)));
    return { status: 200, body: { ok: true } };
  }

  async function apiExcluirCompeticao(tok, id) {
    await delay(300);
    const payload = lerToken(tok);
    if (!payload || !payload.isAdmin) return { status: 403, body: { erro: "Só o Administrador pode excluir competições." } };
    if (idDoDono((await carregarParticipantes()) ?? bancoRef.current) !== payload.id) {
      return { status: 403, body: { erro: "Só o Administrador (não o Membro da Comissão) pode excluir competições." } };
    }
    if (id === COMP_LEGADA_ID) return { status: 409, body: { erro: "A competição SERIE B 2026 não pode ser excluída." } };
    await Promise.all([
      storageSet(chaveJogosDe(id), "[]").catch(() => {}),
      storageSet(chavePalpitesDe(id), "[]").catch(() => {}),
      storageSet(chaveClubesDe(id), "[]").catch(() => {}),
    ]);
    await mutarCompeticoes((cs) => cs.filter((c) => c.id !== id));
    return { status: 200, body: { ok: true } };
  }

  // participante comum pede pra entrar numa competição; o Admin aprova em "Aprovar Participantes"
  // FINALIZAR COMPETIÇÃO: a Classificação atual vira a CLASSIFICAÇÃO FINAL (o Admin pode reabrir)
  async function apiFinalizarCompeticao(tok, finalizar) {
    await delay(300);
    const payload = lerToken(tok);
    if (!payload || !payload.isAdmin) return { status: 403, body: { erro: "Só o Administrador pode finalizar a competição." } };
    const donoId = idDoDono(bancoRef.current);
    if (!finalizar && donoId && payload.id !== donoId) {
      return { status: 403, body: { erro: "Só o Administrador pode reabrir uma competição finalizada." } };
    }
    const compId = compAtivaRef.current;
    const quem = (bancoRef.current || []).find((u) => u.id === payload.id);
    await mutarCompeticoes((cs) => cs.map((c) => (
      c.id === compId ? {
        ...c, finalizada: !!finalizar, finalizada_em: finalizar ? new Date().toISOString() : null,
        finalizada_por: finalizar ? { id: payload.id, nome: quem ? quem.nome : "" } : null,
      } : c
    )));
    return { status: 200, body: { ok: true } };
  }

  async function apiSolicitarEntrada(tok, id) {
    await delay(300);
    const payload = lerToken(tok);
    if (!payload) return { status: 401, body: { erro: "Token inválido ou ausente." } };
    {
      const comps0 = (await carregarCompeticoes()) ?? competicoesRef.current;
      const c0 = comps0.find((c) => c.id === id);
      const aprovados0 = c0 ? Object.values(c0.membros || {}).filter((v) => v === "aprovado").length : 0;
      if (c0 && !c0.membros?.[payload.id]) {
        const sit0 = compSituacao(c0);
        if (sit0 === "encerrada") return { status: 409, body: { erro: MSG_COMP_ENCERRADA } };
        if (sit0 === "nao_aberta") return { status: 409, body: { erro: MSG_COMP_NAO_ABERTA } };
      }
      if (c0 && !c0.membros?.[payload.id] && aprovados0 >= MAX_PARTICIPANTES) {
        return { status: 409, body: { erro: `Vagas esgotadas! ${c0.nome} já tem ${MAX_PARTICIPANTES} participantes.` } };
      }
    }
    await mutarCompeticoes((cs) => cs.map((c) => (
      c.id === id && !c.membros[payload.id] ? { ...c, membros: { ...c.membros, [payload.id]: "pendente" } } : c
    )));
    return { status: 200, body: { ok: true } };
  }

  async function apiAtualizarPerfil(tok, { celular, email, novaSenha, foto }) {
    await delay(450);
    const payload = lerToken(tok);
    if (!payload) {
      const body = { erro: "Token inválido ou ausente." };
      registrarLog("PUT", "/perfil", 401, body);
      return { status: 401, body };
    }
    if (!celular.trim()) {
      const body = { erro: "Preencha o celular." };
      registrarLog("PUT", "/perfil", 400, body);
      return { status: 400, body };
    }
    bancoRef.current = (await carregarParticipantes()) ?? bancoRef.current;
    const idx = bancoRef.current.findIndex((p) => p.id === payload.id);
    if (idx === -1) {
      const body = { erro: "Participante não encontrado." };
      registrarLog("PUT", "/perfil", 404, body);
      return { status: 404, body };
    }
    const atual = bancoRef.current[idx];
    const atualizado = { ...atual, celular: celular.trim(), email: (email || "").trim(), foto_url: foto || atual.foto_url };
    if (novaSenha) atualizado.senha_hash = await hashSenha(novaSenha);
    bancoRef.current[idx] = atualizado;
    await salvarParticipantes(bancoRef.current);
    setUsers([...bancoRef.current]);
    const { senha_hash, ...semSenha } = atualizado;
    registrarLog("PUT", "/perfil", 200, { participante: { ...semSenha, foto_url: "(base64 da foto)" } });
    return { status: 200, body: { participante: semSenha } };
  }

  useEffect(() => {
    if (screen === "resultadoFinal" && token) carregarResultadoFinal();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, token]);

  useEffect(() => {
    if (!currentUser) return;
    if (screen === "recados" || (currentUser.is_admin && (screen === "competicoesHome" || screen === "menu"))) atualizarRecados();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, currentUser && currentUser.id]);

  // Resenha do Bolão: carrega e atualiza a cada 5 s enquanto a tela está aberta
  useEffect(() => {
    if (!currentUser) return;
    if (screen !== "resenha" && screen !== "menu" && screen !== "competicoesHome") return;
    atualizarChat();
    if (screen === "resenha") carregarConfigResenha();
    // na Resenha atualiza a cada 5 s; nas telas de menu confere novas mensagens a cada 20 s (para o aviso)
    const t = setInterval(atualizarChat, screen === "resenha" ? 5000 : 20000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, currentUser && currentUser.id]);

  // lembra, por pessoa e por aparelho, até onde já leu a Resenha
  useEffect(() => {
    if (!currentUser) { setChatLidoTs(""); return; }
    let salvo = lerLocal(`resenha_lido_${currentUser.id}`);
    if (!salvo) { salvo = new Date().toISOString(); gravarLocal(`resenha_lido_${currentUser.id}`, salvo); }
    setChatLidoTs(salvo);
    carregarConfigResenha();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser && currentUser.id]);

  useEffect(() => {
    if (screen !== "resenha" || !currentUser || chatMsgs.length === 0) return;
    const ultimo = chatMsgs[chatMsgs.length - 1].ts;
    if (ultimo > chatLidoTs) { setChatLidoTs(ultimo); gravarLocal(`resenha_lido_${currentUser.id}`, ultimo); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatMsgs, screen]);

  useEffect(() => {
    if (screen === "resenha" && chatFimRef.current) chatFimRef.current.scrollIntoView({ block: "end" });
  }, [chatMsgs.length, screen]);

  // mantém "Aprovar Participantes" e o contador do menu em dia (Admin / Comissão)
  useEffect(() => {
    if (!currentUser || !currentUser.is_admin) return;
    if (screen !== "aprovarParticipantes" && screen !== "menu" && screen !== "competicoesHome" && screen !== "participantesBolao") return;
    atualizarListasAprovacao();
    if (screen !== "aprovarParticipantes" && screen !== "participantesBolao") return;
    const t = setInterval(atualizarListasAprovacao, 15000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, currentUser && currentUser.id]);

  useEffect(() => {
    const t = setTimeout(() => setScreen("login"), 4500);
    return () => clearTimeout(t);
  }, []);

  // ao abrir o app, carrega o que já está salvo (pros contadores aparecerem certos)
  useEffect(() => {
    (async () => {
      const [participantesLidos, clubesLidos, competicoesLidas] = await Promise.all([
        carregarParticipantes(), Promise.resolve([]), carregarCompeticoes(),
      ]);
      const participantesSalvos = participantesLidos ?? [];
      const clubesSalvos = clubesLidos ?? [];
      bancoRef.current = participantesSalvos;
      setUsers(participantesSalvos);
      if (competicoesLidas) { competicoesRef.current = competicoesLidas; setCompeticoes(competicoesLidas); }
      clubesRef.current = clubesSalvos;
      setClubes(ordenarClubes(clubesSalvos));
    })();
  }, []);

  // sempre que entra na tela de participantes, busca a lista via "GET /participantes"
  useEffect(() => {
    if (screen === "perfil" && token) {
      setLoadingLista(true);
      apiListarParticipantes(token).then((res) => {
        if (res.status === 200) setUsers(res.body.participantes);
        setLoadingLista(false);
      });
    }
  }, [screen, token]);

  // ao entrar na tela de jogos ou de palpites, busca a lista via "GET /jogos"
  useEffect(() => {
    if ((screen === "jogos" || screen === "palpites" || screen === "rodada") && token) {
      const idDestaBusca = ++jogosFetchIdRef.current;
      setLoadingJogosLista(true);
      apiListarJogos(token).then((res) => {
        // só aplica o resultado se nenhuma busca mais nova (ou cadastro/edição) começou depois desta —
        // evita que uma resposta atrasada "pise" num dado mais recente e faça os jogos sumirem da tela
        if (res.status === 200 && jogosFetchIdRef.current === idDestaBusca) setJogos(res.body.jogos);
        setLoadingJogosLista(false);
      });
    }
  }, [screen, token]);

  // sempre que entra na tela de Jogos, começa o carrossel do primeiro jogo (essa tela é de gestão do Admin,
  // não precisa abrir na "rodada atual" como as telas de participante)
  useEffect(() => {
    if (screen === "jogos") setIndiceJogoCarrossel(0);
    if (screen === "desempenho") setParticipanteDestacadoId(null);
  }, [screen]);

  // ao SAIR das telas de Postar Palpites / Palpites da Rodada / Palpites de Todos, zera a posição guardada —
  // assim, da próxima vez que a pessoa abrir qualquer uma delas, os efeitos abaixo recalculam a rodada atual do zero
  const posicionouPalpitesRef = useRef(false);
  useEffect(() => {
    if (screen !== "palpites") posicionouPalpitesRef.current = false;
    if (screen !== "rodada") setRodadaSelecionadaId("");
    if (screen !== "palpitesVisualizar") setRodadaVisualizarId("");
  }, [screen]);

  // tela "Postar Palpites": ao entrar, posiciona o carrossel na RODADA ATUAL (a liberada, ou a mais próxima de
  // acontecer, ou a última cadastrada) em vez de sempre voltar pro primeiro jogo cadastrado
  useEffect(() => {
    if (screen === "palpites" && jogos.length > 0 && !posicionouPalpitesRef.current) {
      const rAtual = rodadaAtualNumero(jogos);
      const idx = jogos.findIndex((j) => j.rodada === rAtual);
      setIndicePalpiteCarrossel(idx >= 0 ? idx : 0);
      posicionouPalpitesRef.current = true;
    }
  }, [screen, jogos]);

  // sempre que entra na tela de Times ou de Jogos, busca a lista de clubes (nome + escudo) via "GET /clubes"
  useEffect(() => {
    if ((screen === "times" || screen === "jogos" || screen === "palpites") && token) {
      setLoadingClubesLista(true);
      apiListarClubes(token).then((res) => {
        if (res.status === 200) setClubes(res.body.clubes);
        setLoadingClubesLista(false);
      });
    }
  }, [screen, token]);

  // ao entrar na tela de palpites (ou trocar o participante-alvo, no caso do Admin), busca os palpites já salvos
  useEffect(() => {
    if (screen === "palpites" && token) {
      setLoadingPalpites(true);
      apiListarMeusPalpites(token, participanteAlvoId || undefined).then((res) => {
        if (res.status === 200) {
          const form = {};
          res.body.palpites.forEach((p) => {
            form[p.jogoId] = { mandante: String(p.placarMandante), visitante: String(p.placarVisitante) };
          });
          setPlacaresForm(form);
          setJogosSalvos(Object.fromEntries(res.body.palpites.map((p) => [p.jogoId, true])));
          setInboxForm(Object.fromEntries(res.body.palpites.filter((p) => p.inbox).map((p) => [p.jogoId, true])));
        }
        setLoadingPalpites(false);
      });
    }
  }, [screen, token, participanteAlvoId]);

  // tela "Palpites da Rodada": seleciona automaticamente o primeiro jogo da RODADA ATUAL e recarrega ao trocar de jogo
  useEffect(() => {
    if (screen === "rodada" && jogos.length > 0 && !rodadaSelecionadaId) {
      const rAtual = rodadaAtualNumero(jogos);
      const alvo = jogos.find((j) => j.rodada === rAtual) || jogos[0];
      setRodadaSelecionadaId(alvo.id);
    }
  }, [screen, jogos, rodadaSelecionadaId]);

  useEffect(() => {
    if (screen === "rodada" && token && rodadaSelecionadaId) {
      setLoadingRodada(true);
      apiListarPalpitesDoJogo(token, rodadaSelecionadaId).then((res) => {
        if (res.status === 200) {
          setRodadaRegistrados(res.body.registrados);
          setRodadaNaoRegistrados(res.body.naoRegistrados);
          setRodadaTodos(res.body.todos);
        }
        setLoadingRodada(false);
      });
    }
  }, [screen, token, rodadaSelecionadaId]);

  useEffect(() => {
    if ((screen === "pontuacao" || screen === "classificacaoLista") && token) {
      setLoadingPontuacao(true);
      apiListarPontuacao(token).then((res) => {
        if (res.status === 200) setClassificacao(res.body.classificacao);
        setLoadingPontuacao(false);
      });
    }
  }, [screen, token]);

  useEffect(() => {
    if (screen === "desempenho" && token) {
      setLoadingDesempenho(true);
      apiListarEvolucao(token).then((res) => {
        if (res.status === 200) {
          setEvolucaoRodadas(res.body.rodadas);
          setEvolucaoSeries(res.body.series);
        }
        setLoadingDesempenho(false);
      });
    }
  }, [screen, token]);

  useEffect(() => {
    if (screen === "hallDaFama" && token) {
      setLoadingHall(true);
      apiListarHallDaFama(token).then((res) => {
        if (res.status === 200) {
          setHallGeral(res.body.geral);
          setHallPorRodada(res.body.porRodada);
          // abre direto na rodada mais recente com resultado, já que faz mais sentido do que começar na 1ª
          setIndiceHallRodada(res.body.porRodada.length ? res.body.porRodada.length - 1 : 0);
        }
        setLoadingHall(false);
      });
    }
  }, [screen, token]);

  useEffect(() => {
    if (screen === "palpitesVisualizar" && token) {
      setLoadingVisualizacao(true);
      apiListarVisualizacaoPalpites(token).then((res) => {
        if (res.status === 200) {
          setRodadasVisualizacao(res.body.rodadas);
          setRodadaVisualizarId((atual) => {
            if (atual && res.body.rodadas.some((r) => r.id === atual)) return atual;
            const ultima = res.body.rodadas[res.body.rodadas.length - 1];
            return ultima ? ultima.id : "";
          });
        }
        setLoadingVisualizacao(false);
      });
    }
  }, [screen, token]);

  function limparCadastro() {
    setNome(""); setCelular(""); setEmail(""); setSenha(""); setConfirmarSenha(""); setFoto(null); setCadastroErro("");
  }

  function handleFoto(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxLado = 480;
        const escala = Math.min(1, maxLado / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * escala);
        canvas.height = Math.round(img.height * escala);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        setFoto(canvas.toDataURL("image/jpeg", 0.75));
      };
      img.onerror = () => setFoto(reader.result); // fallback: usa a original se algo falhar
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  // Upload do escudo do time: redimensiona pra um ícone pequeno e mantém transparência (PNG),
  // já que escudo de clube costuma vir com fundo transparente.
  function handleEscudoClube(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxLado = 160;
        const escala = Math.min(1, maxLado / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * escala);
        canvas.height = Math.round(img.height * escala);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        setEscudoClubeForm(canvas.toDataURL("image/png"));
      };
      img.onerror = () => setEscudoClubeForm(reader.result); // fallback: usa a original se algo falhar
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function getClubePorId(id) {
    return clubes.find((c) => c.id === id) || null;
  }

  // Desenha o escudo do time (se cadastrado) ou um círculo com a inicial do nome, como alternativa visual.
  // Desenha o "pódio": 1º lugar em destaque no topo (com coroa, se mostrarCoroa=true), 2º/3º/4º+ numa fileira embaixo.
  // Reaproveitado tanto no Hall da Fama Geral (com coroa) quanto no Top 4 da Rodada (sem coroa).
  function renderPodioTop4(lista, mostrarCoroa = true) {
    if (!lista || lista.length === 0) return null;
    const [primeiro, ...resto] = lista;
    return (
      <div className="hall-podio">
        <div className="hall-podio-primeiro">
          {mostrarCoroa && <span className="hall-coroa"><Icone3D tipo="hall" size={36} /></span>}
          <div className="hall-avatar hall-avatar-grande">
            {primeiro.foto_url ? <img src={primeiro.foto_url} alt={primeiro.nome} /> : <Icone3D tipo="pessoa" size={90} />}
          </div>
          <span className="hall-nome" title={primeiro.nome}>{primeiro.nome}</span>
          <span className="hall-pontos">{primeiro.pontos} pts</span>
        </div>
        {resto.length > 0 && (
          <div className="hall-podio-resto">
            {resto.map((p, i) => (
              <div className="hall-card" key={p.id}>
                <span className="hall-pos-badge">{i + 2}º</span>
                <div className="hall-avatar">
                  {p.foto_url ? <img src={p.foto_url} alt={p.nome} /> : <Icone3D tipo="pessoa" size={46} />}
                </div>
                <span className="hall-nome" title={p.nome}>{p.nome}</span>
                <span className="hall-pontos">{p.pontos} pts</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  function renderEscudo(clubeId, nomeFallback, size = 56) {
    const clube = getClubePorId(clubeId);
    if (clube && clube.escudo_url) {
      return <img className="escudo-img" src={clube.escudo_url} alt={clube.nome} style={{ width: size, height: size }} />;
    }
    const inicial = (clube?.nome || nomeFallback || "?").trim().charAt(0).toUpperCase();
    return <div className="escudo-vazio" style={{ width: size, height: size }}>{inicial}</div>;
  }

  // Gera uma cor diferente pra cada participante do gráfico de Desempenho — antes eram só 10 cores fixas
  // num array, então com mais de 10 participantes as linhas começavam a repetir cor e pareciam estar "sumindo".
  function corDesempenho(indice, total) {
    const hue = Math.round((360 / Math.max(total, 1)) * indice) % 360;
    return `hsl(${hue}, 68%, 60%)`;
  }

  // depois do login: tela inicial com as competições (participante escolhe/solicita entrada)
  async function irParaCompeticoes() {
    compAtivaRef.current = null;
    setCompAtivaId(null);
    jogosRef.current = []; palpitesRef.current = []; clubesRef.current = [];
    jogosFetchIdRef.current++;
    setJogos([]); setClubes([]);
    invalidarTelasDerivadas();
    setCompErro(""); setCompMsg("");
    const [comps, parts] = await Promise.all([carregarCompeticoes(), carregarParticipantes()]);
    if (comps) { competicoesRef.current = comps; setCompeticoes(comps); }
    if (parts) { bancoRef.current = parts; setUsers(parts); }
    setScreen("competicoesHome");
  }

  async function entrarNaCompeticao(id) {
    setCompErro("");
    setCompOcupadaId(id);
    try {
      if (currentUser?.is_admin) {
        // o Admin entra em qualquer competição (e passa a constar como participante dela)
        await mutarCompeticoes((cs) => cs.map((c) => (
          c.id === id && !c.finalizada && c.membros[currentUser.id] !== "aprovado" ? { ...c, membros: { ...c.membros, [currentUser.id]: "aprovado" } } : c
        )));
      }
      compAtivaRef.current = id;
      setCompAtivaId(id);
      jogosRef.current = []; palpitesRef.current = [];
      jogosFetchIdRef.current++;
      setJogos([]);
      invalidarTelasDerivadas();
      setResultadosForm({}); setPlacaresForm({});
      setRodadaSelecionadaId(""); setRodadaVisualizarId(""); setParticipanteAlvoId("");
      clubesRef.current = []; setClubes([]);
      const clubesDaComp = await carregarClubes();
      if (clubesDaComp) { clubesRef.current = clubesDaComp; setClubes(ordenarClubes(clubesDaComp)); }
      const jogosDaComp = await carregarJogos();
      if (jogosDaComp) {
        jogosRef.current = jogosDaComp;
        setJogos([...jogosDaComp].sort((a, b) => a.rodada - b.rodada));
      }
      setScreen("menu");
    } finally {
      setCompOcupadaId(null);
    }
  }

  // recarrega do banco quem pediu entrada / quem se cadastrou depois que o Admin abriu o app
  async function atualizarListasAprovacao() {
    const [comps, parts] = await Promise.all([carregarCompeticoes(), carregarParticipantes()]);
    if (comps) { competicoesRef.current = comps; setCompeticoes(comps); }
    if (parts) { bancoRef.current = parts; setUsers(parts); }
  }

  // ---------- RECADOS E AVALIAÇÃO DO APP ----------
  async function carregarRecados() {
    try {
      const res = await storageGet(CHAVE_RECADOS);
      return res && res.value ? JSON.parse(res.value) : [];
    } catch { return null; }
  }
  async function atualizarRecados() {
    const lista = await carregarRecados();
    if (lista) setRecados(lista);
  }
  async function mutarRecados(fn) {
    const atual = (await carregarRecados()) ?? recados;
    const nova = fn(atual);
    await storageSet(CHAVE_RECADOS, JSON.stringify(nova));
    setRecados(nova);
  }
  async function handleEnviarRecado(e) {
    e.preventDefault();
    setRecadoErro(""); setRecadoMsg("");
    const texto = recadoTexto.trim();
    if (!recadoNota && texto.length < 3) { setRecadoErro("Dê uma nota (estrelas) e/ou escreva um recado."); return; }
    setRecadoOcupado(true);
    try {
      const novo = {
        id: crypto.randomUUID(), autorId: currentUser.id, autor: currentUser.nome,
        nota: recadoNota || null, texto: texto.slice(0, 400), ts: new Date().toISOString(),
        status: currentUser.is_admin ? "aprovado" : "pendente",
      };
      await mutarRecados((l) => [...l, novo].slice(-300));
      setRecadoTexto(""); setRecadoNota(0);
      setRecadoMsg(currentUser.is_admin ? "Publicado!" : "Obrigado! Seu recado foi enviado e aparece depois que o Administrador aprovar.");
    } catch (err) {
      setRecadoErro("Não foi possível enviar: " + err.message);
    } finally {
      setRecadoOcupado(false);
    }
  }
  async function handleModerarRecado(id, acao) {
    if (!currentUser.is_admin) return;
    setRecadoErro("");
    try {
      if (acao === "aprovar") await mutarRecados((l) => l.map((r) => (r.id === id ? { ...r, status: "aprovado" } : r)));
      else await mutarRecados((l) => l.filter((r) => r.id !== id));
    } catch (err) {
      setRecadoErro("Não foi possível atualizar: " + err.message);
    }
  }

  // ---------- RESENHA DO BOLÃO (bate-papo único do app, fica fora das competições) ----------
  async function carregarChat() {
    try {
      const res = await storageGet(CHAVE_CHAT);
      return res && res.value ? JSON.parse(res.value) : [];
    } catch { return null; }
  }

  async function carregarConfigResenha() {
    try {
      const res = await storageGet(CHAVE_RESENHA_CONFIG);
      const cfg = res && res.value ? JSON.parse(res.value) : {};
      setResenhaEscudo(cfg.escudo || null);
    } catch { /* mantém o escudo atual */ }
  }

  async function handleEscolherEscudoResenha(e) {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!file || !currentUser || !currentUser.is_admin) return;
    try {
      const dataUrl = await redimensionarImagem(file, 160);
      await storageSet(CHAVE_RESENHA_CONFIG, JSON.stringify({ escudo: dataUrl }));
      setResenhaEscudo(dataUrl);
    } catch (err) {
      setChatErro(err.message);
    }
  }

  async function handleRemoverEscudoResenha() {
    if (!currentUser || !currentUser.is_admin) return;
    await storageSet(CHAVE_RESENHA_CONFIG, JSON.stringify({ escudo: null }));
    setResenhaEscudo(null);
  }

  function abrirResenha() {
    setChatErro("");
    setScreen("resenha");
  }

  async function atualizarChat() {
    const lista = await carregarChat();
    if (lista) setChatMsgs(lista);
  }

  async function handleEnviarMensagem(e) {
    e.preventDefault();
    const texto = chatTexto.trim();
    if (!texto || chatEnviando) return;
    setChatErro("");
    setChatEnviando(true);
    try {
      const atual = (await carregarChat()) ?? chatMsgs; // relê antes de gravar, pra não perder mensagem de outro participante
      const nova = {
        id: crypto.randomUUID(), autorId: currentUser.id, autor: currentUser.nome,
        texto: texto.slice(0, CHAT_MAX_CARACTERES), ts: new Date().toISOString(),
      };
      const lista = [...atual, nova].slice(-CHAT_MAX_MENSAGENS);
      await storageSet(CHAVE_CHAT, JSON.stringify(lista));
      setChatMsgs(lista);
      setChatTexto("");
    } catch (err) {
      setChatErro("Não foi possível enviar: " + err.message);
    } finally {
      setChatEnviando(false);
    }
  }

  async function handleExcluirMensagem(msgId) {
    setChatErro("");
    try {
      const atual = (await carregarChat()) ?? chatMsgs;
      const alvo = atual.find((m) => m.id === msgId);
      if (!alvo) return;
      if (!currentUser.is_admin && alvo.autorId !== currentUser.id) return; // participante só apaga as próprias
      const lista = atual.filter((m) => m.id !== msgId);
      await storageSet(CHAVE_CHAT, JSON.stringify(lista));
      setChatMsgs(lista);
    } catch (err) {
      setChatErro("Não foi possível apagar: " + err.message);
    }
  }

  // toque no botão da competição: entra se já participa; senão pergunta se quer pedir para participar
  function handleClicarCompeticao(c) {
    setCompErro(""); setCompMsg("");
    const st = c.membros ? c.membros[currentUser.id] : undefined;
    if (st === "aprovado" || currentUser.is_admin) { entrarNaCompeticao(c.id); return; }
    const sit = compSituacao(c);
    if (sit === "encerrada") { setCompErro(MSG_COMP_ENCERRADA); return; }
    if (sit === "nao_aberta") { setCompErro(MSG_COMP_NAO_ABERTA); return; }
    if (st === "pendente") { setCompMsg(`Seu pedido para participar de ${c.nome} já foi enviado e está aguardando aprovação do Administrador.`); return; }
    setCompPerguntaId(c.id);
  }

  async function incluirParticipantes(c) {
    await entrarNaCompeticao(c.id);
    setAbaAprovar("adicionar");
    setScreen("aprovarParticipantes");
  }

  async function handleSituacaoComp(c) {
    setCompErro(""); setCompMsg("");
    setCompOcupadaId(c.id);
    try {
      const abrir = compSituacao(c) !== "aberta";
      const res = await apiSituacaoCompeticao(token, c.id, abrir);
      if (res.status === 200) setCompMsg(abrir ? `${c.nome} agora está ABERTA para pedidos de participação.` : `${c.nome} agora está marcada como AINDA NÃO ABERTA.`);
      else setCompErro(res.body.erro);
    } finally { setCompOcupadaId(null); }
  }

  async function handleAprovarCadastro(u) {
    setPbMsg(""); setPbOcupadoId(u.id);
    try {
      const res = await apiAprovarCadastro(token, u.id);
      setPbMsg(res.status === 200 ? `Cadastro de ${u.nome} aprovado! Ele(a) já pode entrar no app.` : res.body.erro);
    } finally { setPbOcupadoId(null); }
  }
  async function handleExcluirDoBolao(u) {
    setPbMsg(""); setPbOcupadoId(u.id);
    try {
      const res = await apiExcluirCadastro(token, u.id);
      if (res.status === 200) { setPbMsg(`${u.nome} foi excluído(a) do Bolão. Nas competições encerradas o nome continua na classificação.`); setPbExcluirId(null); }
      else setPbMsg(res.body.erro);
    } finally { setPbOcupadoId(null); }
  }
  async function handleRecusarCadastro(u) {
    setPbMsg(""); setPbOcupadoId(u.id);
    try {
      const res = await apiRecusarCadastro(token, u.id);
      setPbMsg(res.status === 200 ? `Cadastro de ${u.nome} recusado e removido.` : res.body.erro);
    } finally { setPbOcupadoId(null); }
  }

  async function handleSolicitarEntrada(id) {
    setCompErro(""); setCompMsg("");
    setCompOcupadaId(id);
    try {
      const res = await apiSolicitarEntrada(token, id);
      if (res.status === 200) setCompMsg("Pedido enviado! Assim que o Administrador aprovar, você poderá entrar.");
      else setCompErro(res.body.erro);
    } finally {
      setCompOcupadaId(null);
    }
  }

  async function handleEscolherLogo(e, destino) {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      const dataUrl = await redimensionarImagem(file, 180);
      if (destino === "novo") setCompLogoForm(dataUrl); else setCompRenomearLogo(dataUrl);
    } catch (err) {
      setCompErro(err.message);
    }
  }

  async function handleCriarCompeticao(e) {
    e.preventDefault();
    setCompErro(""); setCompMsg("");
    setLoadingComp(true);
    try {
      const res = await apiCriarCompeticao(token, compNomeForm, compLogoForm, compAbertaForm);
      if (res.status === 201) { setCompNomeForm(""); setCompLogoForm(null); setCompMsg(`Competição "${res.body.competicao.nome}" criada! Ela já aparece no menu inicial dos participantes.`); }
      else setCompErro(res.body.erro);
    } finally {
      setLoadingComp(false);
    }
  }

  async function handleRenomearCompeticao(id) {
    setCompErro(""); setCompMsg("");
    setCompOcupadaId(id);
    try {
      const res = await apiRenomearCompeticao(token, id, compRenomearNome, compRenomearLogo, compRenomearLink);
      if (res.status === 200) { setCompRenomearId(null); setCompMsg("Competição atualizada!"); setScreen("menu"); }
      else setCompErro(res.body.erro);
    } finally {
      setCompOcupadaId(null);
    }
  }

  async function handleExcluirCompeticao(id) {
    setCompErro(""); setCompMsg("");
    setCompOcupadaId(id);
    try {
      const res = await apiExcluirCompeticao(token, id);
      if (res.status === 200) {
        setCompExcluirId(null);
        if (compAtivaRef.current === id) { // apagou a competição em que estava: sai dela
          compAtivaRef.current = null; setCompAtivaId(null);
          jogosRef.current = []; palpitesRef.current = []; clubesRef.current = [];
          setJogos([]); setClubes([]); invalidarTelasDerivadas();
        }
      }
      else setCompErro(res.body.erro);
    } finally {
      setCompOcupadaId(null);
    }
  }

  async function carregarResultadoFinal() {
    setLoadingResFinal(true);
    try {
      const [pontRes, evoRes] = await Promise.all([apiListarPontuacao(token), apiListarEvolucao(token)]);
      setResFinal({
        linhas: pontRes.status === 200 ? pontRes.body.classificacao : [],
        series: evoRes.status === 200 ? evoRes.body.series : [],
        jogos: pontRes.status === 200 ? pontRes.body.jogosContabilizados : 0,
      });
    } finally {
      setLoadingResFinal(false);
    }
  }

  async function handleFinalizarCompeticao(finalizar) {
    setJogoErro("");
    const res = await apiFinalizarCompeticao(token, finalizar);
    if (res.status === 200) {
      setConfirmarFinalizar(false);
      if (finalizar) setScreen("resultadoFinal"); // ao encerrar, mostra a tela com campeão e vice
    } else setJogoErro(res.body.erro);
  }

  // ---------- PDF da competição ----------
  function carregarScriptExterno(url) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${url}"]`)) { resolve(); return; }
      const sc = document.createElement("script");
      sc.src = url; sc.onload = () => resolve(); sc.onerror = () => reject(new Error("Não foi possível carregar o gerador de PDF. Verifique a internet e tente de novo."));
      document.head.appendChild(sc);
    });
  }
  const pdfTxt = (t) => String(t ?? "").replace(/[^\u0000-\u00FF\u2013\u2014\u2018\u2019\u201C\u201D\u2022]/g, "");
  const pdfData = (d) => (/^\d{4}-\d{2}-\d{2}$/.test(d || "") ? d.split("-").reverse().join("/") : (d || ""));


  // ---------- PDF INDIVIDUAL (ficha + análise de desempenho de um participante) ----------
  async function gerarPdfIndividual(partId) {
    setPdfIndErro(""); setPdfIndMsg("");
    if (!partId) { setPdfIndErro("Escolha um participante."); return; }
    if (!currentUser.is_admin && partId !== currentUser.id) { setPdfIndErro("Você só pode gerar o seu próprio PDF."); return; }
    setPdfIndOcupado(true);
    try {
      await carregarScriptExterno("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
      await carregarScriptExterno("https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js");
      const { jsPDF } = window.jspdf;
      const [pontRes, visRes, hallRes, jogosLidos, palpitesLidos, partsLidos] = await Promise.all([
        apiListarPontuacao(token), apiListarVisualizacaoPalpites(token), apiListarHallDaFama(token),
        carregarJogos(), carregarPalpites(), carregarParticipantesDaCompeticao(),
      ]);
      const classif = pontRes.status === 200 ? pontRes.body.classificacao : [];
      const jogosContab = pontRes.status === 200 ? pontRes.body.jogosContabilizados : 0;
      const rodadas = visRes.status === 200 ? visRes.body.rodadas : [];
      const hall = hallRes.status === 200 ? hallRes.body.porRodada : [];
      const listaJogos = [...(jogosLidos ?? jogosRef.current)].sort((a, b) => a.rodada - b.rodada);
      const todosPalpites = palpitesLidos ?? palpitesRef.current;
      const partes = partsLidos ?? filtrarPorCompeticao(bancoRef.current);
      const pessoa = partes.find((x) => x.id === partId) || users.find((x) => x.id === partId);
      if (!pessoa) throw new Error("Participante não encontrado nesta competição.");
      const n = classif.length;
      const idxMeu = classif.findIndex((l) => l.id === partId);
      const meu = idxMeu >= 0 ? classif[idxMeu] : { pontos: 0, cravadas: 0, quatro: 0, tres: 0, um: 0, zero: 0, wo: 0 };
      const rotulo = (j) => pdfTxt(j.fase ? j.fase : `Rodada ${String(j.rodada).padStart(2, "0")}${j.nomeRodada ? " - " + j.nomeRodada : ""}`);
      const pct = (a, b) => (b > 0 ? `${((a / b) * 100).toFixed(0)}%` : "-");

      // palpites do participante (palpites IN-BOX de jogos que ainda não começaram ficam de fora)
      const jogoPorId = new Map(listaJogos.map((j) => [j.id, j]));
      const meusPalpites = todosPalpites.filter((q) => q.participanteId === partId && jogoPorId.has(q.jogoId)
        && !(q.inbox && !jogoJaComecou(jogoPorId.get(q.jogoId))));
      const totalJogos = listaJogos.length;

      // tendência: vitória do mandante / empate / vitória do visitante
      let tM = 0, tE = 0, tV = 0, gols = 0;
      const freq = {};
      const porTime = {};
      const regTime = (nome, res) => { if (!porTime[nome]) porTime[nome] = { jogos: 0, vit: 0, emp: 0, der: 0 }; porTime[nome].jogos++; porTime[nome][res]++; };
      meusPalpites.forEach((q) => {
        const j = jogoPorId.get(q.jogoId);
        const m = q.placarMandante, v = q.placarVisitante;
        gols += m + v;
        freq[`${m} x ${v}`] = (freq[`${m} x ${v}`] || 0) + 1;
        if (m > v) { tM++; regTime(j.mandante, "vit"); regTime(j.visitante, "der"); }
        else if (m < v) { tV++; regTime(j.mandante, "der"); regTime(j.visitante, "vit"); }
        else { tE++; regTime(j.mandante, "emp"); regTime(j.visitante, "emp"); }
      });
      const np = meusPalpites.length;

      // posição acumulada após cada jogo com resultado (liderança e últimos 4)
      let vezesLider = 0, vezesUlt4 = 0, melhorPos = null, piorPos = null;
      const trajeto = rodadas.map((r) => {
        const eu = r.linhas.find((l) => l.participanteId === partId);
        const acum = eu ? eu.acumulado : 0;
        const pos = 1 + r.linhas.filter((l) => l.acumulado > acum).length;
        const tot = r.linhas.length;
        if (pos === 1) vezesLider++;
        if (tot >= 8 && pos > tot - 4) vezesUlt4++;
        melhorPos = melhorPos === null ? pos : Math.min(melhorPos, pos);
        piorPos = piorPos === null ? pos : Math.max(piorPos, pos);
        return { r, eu, pos, acum };
      });

      // Hall da Fama (Top 4 de cada rodada)
      let hallVezes = 0, hallPrimeiro = 0;
      hall.forEach((h) => {
        const i = h.top4.findIndex((x) => x.id === partId);
        if (i >= 0) { hallVezes++; if (i === 0) hallPrimeiro++; }
      });

      const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const largura = doc.internal.pageSize.getWidth();
      const altura = doc.internal.pageSize.getHeight();
      const agora = new Date();
      const dataTxt = `${String(agora.getDate()).padStart(2, "0")}/${String(agora.getMonth() + 1).padStart(2, "0")}/${agora.getFullYear()} ${String(agora.getHours()).padStart(2, "0")}:${String(agora.getMinutes()).padStart(2, "0")}`;
      try { doc.addImage(ESCUDO_ATLETICO, "PNG", 14, 10, 17, 23); } catch { /* segue */ }
      if (compAtiva && compAtiva.logo) { try { doc.addImage(compAtiva.logo, "PNG", largura - 34, 10, 20, 20); } catch { /* ignora */ } }
      doc.setFont("helvetica", "bold"); doc.setFontSize(17); doc.setTextColor(150, 15, 20);
      doc.text(pdfTxt(compNome).toUpperCase(), 36, 19);
      doc.setFontSize(10); doc.setTextColor(60, 60, 60); doc.setFont("helvetica", "normal");
      doc.text("BOLÃO DO DRAGÃO - FICHA INDIVIDUAL", 36, 25);
      doc.text(`Gerado em ${dataTxt}`, 36, 30);

      let y = 42;
      if (pessoa.foto_url) { try { doc.addImage(pessoa.foto_url, "JPEG", 14, y - 4, 18, 18); } catch { /* sem foto */ } }
      doc.setFont("helvetica", "bold"); doc.setFontSize(16); doc.setTextColor(0, 0, 0);
      doc.text(pdfTxt(pessoa.nome), pessoa.foto_url ? 36 : 14, y + 5);
      doc.setFont("helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(60, 60, 60);
      const posTxt = idxMeu >= 0 ? `${idxMeu + 1}º de ${n} na classificação` : "fora da classificação";
      doc.text(`${posTxt} · ${meu.pontos} ponto(s) · ${jogosContab} jogo(s) contabilizado(s)${compFinalizada ? " · competição finalizada" : ""}`, pessoa.foto_url ? 36 : 14, y + 11);
      y += 22;

      const titulo = (t) => {
        if (y > altura - 50) { doc.addPage(); y = 18; }
        doc.setFont("helvetica", "bold"); doc.setFontSize(12); doc.setTextColor(150, 15, 20);
        doc.text(t, 14, y); y += 2;
      };
      const tabela = (head, body, opts = {}) => {
        doc.autoTable({ startY: y + 1, head: [head], body, styles: { fontSize: 9, cellPadding: 1.500 }, headStyles: { fillColor: [150, 15, 20] }, ...opts });
        y = doc.lastAutoTable.finalY + 9;
      };

      // 1) resumo de pontuação
      titulo("1. RESUMO DA PONTUAÇÃO");
      tabela(["Pontos", "Cravadas (6)", "X4", "X3", "X1", "X0", "W.O.", "Aproveitamento"],
        [[meu.pontos, meu.cravadas, meu.quatro, meu.tres, meu.um, meu.zero, meu.wo, pct(meu.pontos, jogosContab * 6)]],
        { columnStyles: Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i, { halign: "center" }])) });

      // 2) comparação com os demais
      titulo("2. COMPARAÇÃO COM OS DEMAIS PARTICIPANTES");
      const metricas = [
        ["Pontos", (l) => l.pontos, true],
        ["Cravadas", (l) => l.cravadas, true],
        ["Acertos de vencedor/empate (X3+X4+Cravadas)", (l) => l.cravadas + l.quatro + l.tres, true],
        ["Jogos sem palpite (W.O.)", (l) => l.wo, false],
      ];
      const linhasCmp = metricas.map(([nome, f, maiorMelhor]) => {
        const vals = classif.map(f);
        const meuV = f(meu);
        const media = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
        const melhores = vals.filter((v) => (maiorMelhor ? v > meuV : v < meuV)).length;
        const lider = vals.length ? (maiorMelhor ? Math.max(...vals) : Math.min(...vals)) : 0;
        return [nome, meuV, media.toFixed(1).replace(".", ","), lider, `${melhores + 1}º de ${n}`];
      });
      tabela(["Indicador", "Ele(a)", "Média do grupo", maiorMelhorTxt(), "Posição no indicador"], linhasCmp,
        { columnStyles: { 1: { halign: "center", fontStyle: "bold" }, 2: { halign: "center" }, 3: { halign: "center" }, 4: { halign: "center" } } });

      // 3) destaques de campanha
      titulo("3. DESTAQUES NA COMPETIÇÃO");
      tabela(["Destaque", "Vezes"], [
        ["Esteve no Hall da Fama (Top 4 de uma rodada)", hallVezes],
        ["1º lugar da rodada (Hall da Fama)", hallPrimeiro],
        ["1º lugar na classificação geral (após cada jogo; empates contam)", vezesLider],
        ["Entre os 4 últimos da classificação geral (após cada jogo)", vezesUlt4],
        ["Melhor posição acumulada", melhorPos === null ? "-" : `${melhorPos}º`],
        ["Pior posição acumulada", piorPos === null ? "-" : `${piorPos}º`],
        ["Cravadas (placar exato)", meu.cravadas],
      ], { columnStyles: { 1: { halign: "center", fontStyle: "bold", cellWidth: 25 } } });

      // 4) participação e tendência
      titulo("4. PARTICIPAÇÃO E TENDÊNCIA DE PALPITES");
      tabela(["Item", "Quantidade"], [
        ["Palpites postados (de " + totalJogos + " jogos cadastrados)", `${np} (${pct(np, totalJogos)})`],
        ["Palpites de vitória do MANDANTE", `${tM} (${pct(tM, np)})`],
        ["Palpites de EMPATE", `${tE} (${pct(tE, np)})`],
        ["Palpites de vitória do VISITANTE", `${tV} (${pct(tV, np)})`],
        ["Média de gols por palpite", np ? (gols / np).toFixed(1).replace(".", ",") : "-"],
      ], { columnStyles: { 1: { halign: "center", fontStyle: "bold", cellWidth: 40 } } });

      // 5) placares mais postados
      titulo("5. PLACARES MAIS POSTADOS");
      const freqLista = Object.entries(freq).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 12);
      tabela(["Placar (mandante x visitante)", "Vezes", "% dos palpites"],
        freqLista.length ? freqLista.map(([k, v]) => [k, v, pct(v, np)]) : [["Nenhum palpite postado", "-", "-"]],
        { columnStyles: { 1: { halign: "center" }, 2: { halign: "center" } } });

      // 6) por time
      titulo("6. PALPITES POR TIME (vitória, empate ou derrota apostada)");
      const timesLista = Object.entries(porTime).sort((a, b) => b[1].jogos - a[1].jogos || a[0].localeCompare(b[0], "pt-BR"));
      tabela(["Time", "Jogos palpitados", "Apostou VITÓRIA", "Apostou EMPATE", "Apostou DERROTA"],
        timesLista.length ? timesLista.map(([t, v]) => [pdfTxt(t), v.jogos, v.vit, v.emp, v.der]) : [["-", "-", "-", "-", "-"]],
        { columnStyles: { 1: { halign: "center" }, 2: { halign: "center" }, 3: { halign: "center" }, 4: { halign: "center" } } });

      // 7) jogo a jogo
      titulo("7. JOGO A JOGO");
      tabela(["Jogo", "Resultado", "Palpite", "Pts", "Acum.", "Pos."],
        trajeto.length ? trajeto.map((t) => [
          `${rotulo(jogoPorId.get(t.r.id) || t.r)}: ${pdfTxt(t.r.mandante)} x ${pdfTxt(t.r.visitante)}`,
          `${t.r.resultadoMandante} x ${t.r.resultadoVisitante}`,
          t.eu ? (t.eu.isWO ? "W.O." : `${t.eu.placarMandante} x ${t.eu.placarVisitante}`) : "-",
          t.eu ? t.eu.pontos : 0, t.acum, `${t.pos}º`,
        ]) : [["Ainda não há jogos com resultado", "-", "-", "-", "-", "-"]],
        { styles: { fontSize: 8.500, cellPadding: 1.300 }, columnStyles: { 1: { halign: "center" }, 2: { halign: "center" }, 3: { halign: "center", fontStyle: "bold" }, 4: { halign: "center" }, 5: { halign: "center" } } });

      const total = doc.internal.getNumberOfPages();
      for (let i = 1; i <= total; i++) {
        doc.setPage(i); doc.setFont("helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(120, 120, 120);
        doc.text(`${pdfTxt(compNome)} - ${pdfTxt(pessoa.nome)} - Bolão do Dragão`, 14, altura - 7);
        doc.text(`Página ${i} de ${total}`, largura - 14, altura - 7, { align: "right" });
      }
      const slug = (t) => pdfTxt(t).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_|_$/g, "");
      doc.save(`Ficha_${slug(pessoa.nome) || "participante"}_${slug(compNome) || "competicao"}.pdf`);
      setPdfIndMsg("PDF individual gerado! Procure o arquivo na pasta de downloads.");
    } catch (err) {
      setPdfIndErro(err.message || "Erro ao gerar o PDF individual.");
    } finally {
      setPdfIndOcupado(false);
    }
  }
  const maiorMelhorTxt = () => "Melhor do grupo";

  async function gerarPdfBolao() {
    if (!compFinalizada) return; // competição ativa: o botão não faz nada
    await gerarPdfCompeticao({ classificacao: true, jogos: true, palpites: true }, true);
  }

  async function gerarPdfCompeticao(opcoesForcadas, liberadoEncerrado) {
    if (!ehDono && !compFinalizada) { setPdfErro("Só o Administrador pode gerar o PDF."); return; }
    setPdfErro(""); setPdfMsg("");
    const pdfOpcoes = opcoesForcadas || pdfOpcoesEstado;
    if (!pdfOpcoes.classificacao && !pdfOpcoes.jogos && !pdfOpcoes.palpites) { setPdfErro("Marque pelo menos uma seção."); return; }
    setPdfOcupado(true);
    try {
      await carregarScriptExterno("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
      await carregarScriptExterno("https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js");
      const { jsPDF } = window.jspdf;
      const [pontRes, visRes, jogosLidos] = await Promise.all([apiListarPontuacao(token), apiListarVisualizacaoPalpites(token), carregarJogos()]);
      const classif = pontRes.status === 200 ? pontRes.body.classificacao : [];
      const rodadas = visRes.status === 200 ? visRes.body.rodadas : [];
      const listaJogos = [...(jogosLidos ?? jogosRef.current)].sort((a, b) => a.rodada - b.rodada);
      const rotulo = (j) => pdfTxt(j.fase ? j.fase : `Rodada ${String(j.rodada).padStart(2, "0")}${j.nomeRodada ? " - " + j.nomeRodada : ""}`);

      const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const largura = doc.internal.pageSize.getWidth();
      const altura = doc.internal.pageSize.getHeight();
      const agora = new Date();
      const dataTxt = `${String(agora.getDate()).padStart(2, "0")}/${String(agora.getMonth() + 1).padStart(2, "0")}/${agora.getFullYear()} ${String(agora.getHours()).padStart(2, "0")}:${String(agora.getMinutes()).padStart(2, "0")}`;

      // cabeçalho
      try { doc.addImage(ESCUDO_ATLETICO, "PNG", 14, 10, 17, 23); } catch { /* sem imagem: segue */ }
      let xTitulo = 36;
      if (compAtiva && compAtiva.logo) { try { doc.addImage(compAtiva.logo, "PNG", largura - 34, 10, 20, 20); } catch { /* ignora */ } }
      doc.setFont("helvetica", "bold"); doc.setFontSize(18); doc.setTextColor(150, 15, 20);
      doc.text(pdfTxt(compNome).toUpperCase(), xTitulo, 20);
      doc.setFontSize(10); doc.setTextColor(60, 60, 60); doc.setFont("helvetica", "normal");
      doc.text("BOLÃO DO DRAGÃO - VERSÃO ON LINE", xTitulo, 26);
      doc.text(`Gerado em ${dataTxt}`, xTitulo, 31);
      let y = 40;

      if (pdfOpcoes.classificacao) {
        doc.setFont("helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(0, 0, 0);
        doc.text(compFinalizada ? "CLASSIFICAÇÃO FINAL" : `CLASSIFICAÇÃO (após ${pontRes.status === 200 ? pontRes.body.jogosContabilizados : 0} jogo(s))`, 14, y);
        y += 3;
        if (compFinalizada && classif.length >= 1) {
          doc.setFontSize(10); doc.setFont("helvetica", "normal");
          y += 6; doc.text(`CAMPEÃO: ${pdfTxt(classif[0].nome)} - ${classif[0].pontos} pts`, 14, y);
          if (classif[1]) { y += 5; doc.text(`VICE: ${pdfTxt(classif[1].nome)} - ${classif[1].pontos} pts`, 14, y); }
          y += 2;
        }
        doc.autoTable({
          startY: y + 2,
          head: [["#", "Participante", "Pts", "Crav", "X4", "X3", "X1", "X0", "WO"]],
          body: classif.map((l, i) => [i + 1, pdfTxt(l.nome), l.pontos, l.cravadas, l.quatro, l.tres, l.um, l.zero, l.wo]),
          styles: { fontSize: 9, cellPadding: 1.600 },
          headStyles: { fillColor: [150, 15, 20] },
          columnStyles: { 0: { halign: "center", cellWidth: 10 }, 2: { halign: "center", fontStyle: "bold" }, 3: { halign: "center" }, 4: { halign: "center" }, 5: { halign: "center" }, 6: { halign: "center" }, 7: { halign: "center" }, 8: { halign: "center" } },
          didParseCell: (d) => {
            if (d.section !== "body" || classif.length < 9) return;
            if (d.row.index < 4) d.cell.styles.fillColor = [220, 245, 225];
            else if (d.row.index >= classif.length - 4) d.cell.styles.fillColor = [250, 222, 220];
          },
        });
        y = doc.lastAutoTable.finalY + 10;
      }

      if (pdfOpcoes.jogos) {
        if (y > altura - 50) { doc.addPage(); y = 18; }
        doc.setFont("helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(0, 0, 0);
        doc.text("JOGOS E RESULTADOS", 14, y);
        doc.autoTable({
          startY: y + 3,
          head: [["Rodada / Fase", "Data", "Hora", "Jogo", "Resultado"]],
          body: listaJogos.map((j) => [
            rotulo(j), pdfData(j.data), pdfTxt(j.hora), `${pdfTxt(j.mandante)} x ${pdfTxt(j.visitante)}`,
            j.resultadoMandante !== null && j.resultadoMandante !== undefined ? `${j.resultadoMandante} x ${j.resultadoVisitante}` : "-",
          ]),
          styles: { fontSize: 9, cellPadding: 1.600 },
          headStyles: { fillColor: [150, 15, 20] },
          columnStyles: { 4: { halign: "center", fontStyle: "bold" } },
        });
        y = doc.lastAutoTable.finalY + 10;
      }

      if (pdfOpcoes.palpites) {
        for (const r of rodadas) {
          if (y > altura - 45) { doc.addPage(); y = 18; }
          const jr = listaJogos.find((j) => j.id === r.id) || r;
          doc.setFont("helvetica", "bold"); doc.setFontSize(11); doc.setTextColor(150, 15, 20);
          doc.text(`${rotulo(jr)}: ${pdfTxt(r.mandante)} ${r.resultadoMandante} x ${r.resultadoVisitante} ${pdfTxt(r.visitante)}`, 14, y);
          doc.autoTable({
            startY: y + 2,
            head: [["Participante", "Palpite", "Pts", "Acumulado"]],
            body: r.linhas.map((l) => [pdfTxt(l.nome), l.isWO ? "W.O." : l.oculto ? "* x *" : `${l.placarMandante} x ${l.placarVisitante}`, l.pontos, l.acumulado]),
            styles: { fontSize: 8.500, cellPadding: 1.300 },
            headStyles: { fillColor: [90, 90, 90] },
            columnStyles: { 1: { halign: "center" }, 2: { halign: "center", fontStyle: "bold" }, 3: { halign: "center" } },
          });
          y = doc.lastAutoTable.finalY + 8;
        }
        if (rodadas.length === 0) {
          if (y > altura - 30) { doc.addPage(); y = 18; }
          doc.setFont("helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(80, 80, 80);
          doc.text("Ainda não há rodadas com resultado para listar os palpites.", 14, y);
        }
      }

      const total = doc.internal.getNumberOfPages();
      for (let i = 1; i <= total; i++) {
        doc.setPage(i); doc.setFont("helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(120, 120, 120);
        doc.text(`${pdfTxt(compNome)} - Bolão do Dragão`, 14, altura - 7);
        doc.text(`Página ${i} de ${total}`, largura - 14, altura - 7, { align: "right" });
      }
      const slug = pdfTxt(compNome).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_|_$/g, "");
      doc.save(`Bolao_do_Dragao_${slug || "competicao"}.pdf`);
      setPdfMsg("PDF gerado! Procure o arquivo na pasta de downloads e envie para os participantes (por exemplo, pelo WhatsApp).");
    } catch (err) {
      setPdfErro(err.message || "Erro ao gerar o PDF.");
    } finally {
      setPdfOcupado(false);
    }
  }

  async function handleRemoverMembro(id) {
    setExcluirErro("");
    setMembroOcupadoId(id);
    try {
      await apiRemoverMembro(token, id);
    } finally {
      setMembroOcupadoId(null);
    }
  }

  async function handleLogin(e) {
    e.preventDefault();
    setLoginMsg("");
    setLoginSucessoMsg("");
    if (!loginContato.trim() || !loginSenha) {
      setLoginMsg("Informe seu nome e senha.");
      return;
    }
    setLoadingLogin(true);
    try {
      const res = await apiLogin({ contato: loginContato, senha: loginSenha });
      if (res.status === 200) {
        setCurrentUser(res.body.participante);
        setToken(res.body.token);
        if (res.body.participante.trocar_senha) {
          setNovaSenhaObrig(""); setNovaSenhaObrigConf(""); setNovaSenhaObrigErro("");
          setScreen("trocarSenha");
        } else {
          await irParaCompeticoes();
        }
      } else if (res.status === 401 || res.status === 403) {
        setLoginMsg(res.body.erro);
      } else {
        // 404 -> usuário não encontrado: fica na tela de login mostrando o aviso,
        // o usuário decide se tenta de novo ou clica em "Cadastre-se"
        setLoginMsg(res.body.erro);
      }
    } catch (err) {
      setLoginMsg("Erro inesperado ao entrar: " + err.message);
    } finally {
      setLoadingLogin(false);
    }
  }

  async function handleCadastro(e) {
    e.preventDefault();
    setCadastroErro("");
    if (!nome.trim() || !senha) {
      setCadastroErro("Preencha nome e senha.");
      return;
    }
    if (nome.trim().length > 15) { setCadastroErro("O nome do jogador pode ter no máximo 15 caracteres."); return; }
    if (celular.replace(/\D/g, "").length < 10) { setCadastroErro("O celular é obrigatório. Informe o número com DDD."); return; }
    if (senha !== confirmarSenha) { setCadastroErro("As senhas não coincidem."); return; }

    setLoadingCadastro(true);
    try {
      const res = await apiCadastro({ nome, celular, email, senha, foto });
      if (res.status === 201 && res.body.pendente) {
        // Participante comum: não loga automaticamente — precisa esperar o Admin aprovar
        limparCadastro();
        setLoginSucessoMsg("Cadastro enviado! Ele está aguardando a aprovação do Administrador ou da Comissão. Assim que for aprovado, você já pode entrar por aqui com seu nome e senha.");
        setScreen("login");
      } else if (res.status === 201) {
        setCurrentUser(res.body.participante);
        setToken(res.body.token);
        limparCadastro();
        await irParaCompeticoes();
      } else {
        setCadastroErro(res.body.erro);
      }
    } catch (err) {
      setCadastroErro("Erro inesperado ao cadastrar: " + err.message);
    } finally {
      setLoadingCadastro(false);
    }
  }

  function abrirEdicaoJogo(j) {
    setEditJogoErro("");
    setEditJogo({ nome: j.rodada > MAX_JOGOS ? (j.fase || "") : (j.nomeRodada || ""), data: j.data || "", hora: j.hora || "", mandanteId: j.mandanteClubeId || "", visitanteId: j.visitanteClubeId || "" });
    setEditJogoId(j.id);
  }
  async function handleSalvarEdicaoJogo() {
    setEditJogoErro("");
    const cm = getClubePorId(editJogo.mandanteId), cv = getClubePorId(editJogo.visitanteId);
    const alvoAtual = jogos.find((x) => x.id === editJogoId);
    const mandante = cm ? cm.nome : (alvoAtual && !editJogo.mandanteId ? alvoAtual.mandante : "");
    const visitante = cv ? cv.nome : (alvoAtual && !editJogo.visitanteId ? alvoAtual.visitante : "");
    setEditJogoOcupado(true);
    try {
      const res = await apiEditarJogo(token, editJogoId, {
        nome: editJogo.nome, data: editJogo.data, hora: editJogo.hora,
        mandanteClubeId: editJogo.mandanteId, visitanteClubeId: editJogo.visitanteId, mandante, visitante,
      });
      if (res.status === 200) setEditJogoId(null); else setEditJogoErro(res.body.erro);
    } catch (err) {
      setEditJogoErro("Erro ao salvar: " + err.message);
    } finally {
      setEditJogoOcupado(false);
    }
  }

  function limparFormJogo() {
    setRodadaForm(""); setFaseTituloForm(""); setNomeRodadaForm(""); setMandanteClubeIdForm(""); setVisitanteClubeIdForm(""); setDataForm(""); setHoraForm(""); setJogoErro("");
  }

  async function handleAdicionarJogo(e) {
    e.preventDefault();
    setJogoErro("");
    const ehFase = tipoJogoForm === "fase";
    if (ehFase && !faseTituloForm.trim()) {
      setJogoErro("Informe o título da fase (ex.: Semifinal).");
      return;
    }
    if (!ehFase && (!rodadaForm || Number(rodadaForm) < 1 || Number(rodadaForm) > MAX_JOGOS)) {
      setJogoErro(`Informe a rodada (1 a ${MAX_JOGOS}).`);
      return;
    }
    const clubeMandante = getClubePorId(mandanteClubeIdForm);
    const clubeVisitante = getClubePorId(visitanteClubeIdForm);
    if (!clubeMandante || !clubeVisitante || !dataForm || !horaForm) {
      setJogoErro("Selecione o time mandante, o time visitante, a data e a hora do jogo.");
      return;
    }
    setLoadingJogo(true);
    try {
      const res = await apiCadastrarJogo(token, {
        rodada: ehFase ? "" : rodadaForm,
        fase: ehFase ? faseTituloForm : "",
        nomeRodada: ehFase ? "" : nomeRodadaForm,
        mandante: clubeMandante.nome, visitante: clubeVisitante.nome,
        mandanteClubeId: clubeMandante.id, visitanteClubeId: clubeVisitante.id,
        data: dataForm, hora: horaForm,
      });
      if (res.status === 201) {
        limparFormJogo();
      } else {
        setJogoErro(res.body.erro);
      }
    } catch (err) {
      setJogoErro("Erro inesperado ao cadastrar jogo: " + err.message);
    } finally {
      setLoadingJogo(false);
    }
  }

  function limparFormClube() {
    setNomeClubeForm(""); setEscudoClubeForm(null); setClubeErro("");
    if (fileInputClubeRef.current) fileInputClubeRef.current.value = "";
  }

  async function handleAdicionarClube(e) {
    e.preventDefault();
    setClubeErro("");
    if (!nomeClubeForm.trim()) {
      setClubeErro("Informe o nome do time.");
      return;
    }
    setLoadingClube(true);
    try {
      const res = await apiCadastrarClube(token, { nome: nomeClubeForm, escudo_url: escudoClubeForm });
      if (res.status === 201) {
        limparFormClube();
      } else {
        setClubeErro(res.body.erro);
      }
    } catch (err) {
      setClubeErro("Erro inesperado ao cadastrar time: " + err.message);
    } finally {
      setLoadingClube(false);
    }
  }

  async function handleExcluirClube(id) {
    setExcluindoClubeId(id);
    try {
      await apiExcluirClube(token, id);
      setConfirmarExclusaoClubeId(null);
    } finally {
      setExcluindoClubeId(null);
    }
  }

  function atualizarResultadoForm(jogoId, lado, valor, baseAtual) {
    setResultadosForm((prev) => {
      const atual = prev[jogoId] || baseAtual || {};
      return { ...prev, [jogoId]: { ...atual, [lado]: valor } };
    });
  }

  async function handleSalvarResultado(jogoId) {
    setResultadoErro("");
    const res2 = resultadosForm[jogoId] || {};
    setSalvandoResultadoId(jogoId);
    try {
      const res = await apiSalvarResultado(token, jogoId, res2.mandante, res2.visitante);
      if (res.status !== 200) {
        setResultadoErro(res.body.erro);
      } else {
        setResultadosForm((prev) => {
          const { [jogoId]: _removido, ...resto } = prev;
          return resto;
        });
        // resultado salvo: recalcula pontuação/classificação e o gráfico de desempenho na hora
        const [pontRes, evoRes] = await Promise.all([apiListarPontuacao(token), apiListarEvolucao(token)]);
        if (pontRes.status === 200) setClassificacao(pontRes.body.classificacao);
        if (evoRes.status === 200) {
          setEvolucaoRodadas(evoRes.body.rodadas);
          setEvolucaoSeries(evoRes.body.series);
        }
      }
    } catch (err) {
      setResultadoErro("Erro inesperado ao salvar resultado: " + err.message);
    } finally {
      setSalvandoResultadoId(null);
    }
  }

  async function handleLiberarRodada(jogoId, liberarAgora) {
    setLiberarErro("");
    setLoadingLiberar(true);
    try {
      const res = await apiLiberarRodada(token, jogoId, liberarAgora);
      if (res.status !== 200) setLiberarErro(res.body.erro);
    } catch (err) {
      setLiberarErro("Erro inesperado: " + err.message);
    } finally {
      setLoadingLiberar(false);
    }
  }

  async function lerListaChave(chave) {
    try {
      const res = await storageGet(chave);
      return res && res.value ? JSON.parse(res.value) : [];
    } catch {
      return null;
    }
  }

  async function handleExportarDados() {
    if (!ehDono) return;
    setLoadingExport(true);
    setCopiadoExport(false);
    try {
      const [participantesLidos, competicoesLidas, clubesLidos] = await Promise.all([
        carregarParticipantes(), carregarCompeticoes(), Promise.resolve([]),
      ]);
      const participantes = participantesLidos ?? bancoRef.current;
      const comps = competicoesLidas ?? competicoesRef.current;
      const dados = {};
      for (const c of comps) {
        const [j, pl, cl] = await Promise.all([lerListaChave(chaveJogosDe(c.id)), lerListaChave(chavePalpitesDe(c.id)), lerListaChave(chaveClubesDe(c.id))]);
        dados[c.id] = { jogos: j ?? [], palpites: pl ?? [], clubes: cl ?? [] };
      }
      const pacote = {
        versao: 2,
        exportadoEm: new Date().toISOString(),
        participantes,
        competicoes: comps,
        dadosPorCompeticao: dados,
      };
      const texto = JSON.stringify(pacote);
      setTextoExportado(texto);
      try {
        await navigator.clipboard.writeText(texto);
        setCopiadoExport(true);
      } catch {
        // se o clipboard falhar, o texto já fica visível na caixa pra copiar manualmente
      }
    } catch (err) {
      setTextoExportado("Erro ao exportar: " + err.message);
    } finally {
      setLoadingExport(false);
    }
  }

  async function handleImportarDados() {
    if (!ehDono) { setImportErro("Só o Administrador pode importar dados."); return; }
    setImportErro(""); setImportSucesso("");
    if (!textoImportar.trim()) { setImportErro("Cole o texto exportado do link antigo primeiro."); return; }
    setLoadingImport(true);
    try {
      const pacote = JSON.parse(textoImportar);
      if (!pacote.participantes || !(pacote.competicoes ? pacote.dadosPorCompeticao : (pacote.jogos && pacote.palpites))) {
        setImportErro("Texto inválido — não parece ser um pacote exportado do PALPITÃO/Bolão do Dragão.");
        setLoadingImport(false);
        return;
      }
      let comps, dados;
      if (pacote.competicoes) {
        comps = pacote.competicoes;
        dados = pacote.dadosPorCompeticao;
      } else {
        // pacote antigo (versão 1, sem competições): tudo vira a competição SERIE B 2026
        const membros = {};
        pacote.participantes.forEach((p) => { membros[p.id] = p.aprovado === false ? "pendente" : "aprovado"; });
        comps = [{ id: COMP_LEGADA_ID, nome: COMP_LEGADA_NOME, criado_em: new Date().toISOString(), membros }];
        dados = { [COMP_LEGADA_ID]: { jogos: pacote.jogos, palpites: pacote.palpites } };
      }
      const participantesAtivos = pacote.participantes.map((p) => (p.aprovado === false ? { ...p, aprovado: true } : p));
      await salvarParticipantes(participantesAtivos);
      await salvarCompeticoes(comps);
      for (const c of comps) {
        const d = dados[c.id] || { jogos: [], palpites: [] };
        await storageSet(chaveJogosDe(c.id), JSON.stringify(d.jogos || []));
        await storageSet(chavePalpitesDe(c.id), JSON.stringify(d.palpites || []));
        // times: por competição; pacotes antigos tinham uma lista única, que vai para a SERIE B 2026
        const clubesDaComp = d.clubes || (c.id === COMP_LEGADA_ID ? (pacote.clubes || []) : []);
        await storageSet(chaveClubesDe(c.id), JSON.stringify(clubesDaComp));
      }
      clubesRef.current = []; setClubes([]);
      bancoRef.current = participantesAtivos;
      competicoesRef.current = comps;
      setCompeticoes(comps);
      compAtivaRef.current = null;
      setCompAtivaId(null);
      jogosRef.current = []; palpitesRef.current = [];
      jogosFetchIdRef.current++; // invalida qualquer busca antiga ainda em andamento
      setUsers([...participantesAtivos]);
      setJogos([]);
      invalidarTelasDerivadas(); // importação troca TUDO — força recálculo de Pontuação, Classificação, Desempenho e Palpites de Todos
      const totJogos = comps.reduce((a, c) => a + ((dados[c.id]?.jogos || []).length), 0);
      const totPalpites = comps.reduce((a, c) => a + ((dados[c.id]?.palpites || []).length), 0);
      setImportSucesso(
        `Importado com sucesso: ${pacote.participantes.length} participantes, ${comps.length} competição(ões), ${totJogos} jogos e ${totPalpites} palpites. Volte ao início e escolha a competição.`
      );
      setTextoImportar("");
    } catch (err) {
      setImportErro("Erro ao importar: o texto colado não é um JSON válido.");
    } finally {
      setLoadingImport(false);
    }
  }

  async function handleCopiarWhatsApp(jogo) {
    setGerandoWhatsAppId(jogo.id);
    setCopiadoWhatsApp(false);
    try {
      const res = await apiListarPalpitesDoJogo(token, jogo.id);
      const naoRegistrados = res.status === 200 ? res.body.naoRegistrados : [];
      setNaoRegistradosPorJogo((prev) => ({ ...prev, [jogo.id]: naoRegistrados }));

      const listaNomes = naoRegistrados.length > 0
        ? naoRegistrados.map((p) => `- ${p.nome}`).join("\n")
        : "Ninguém — todo mundo já postou! 🎉";
      const texto =
        `⏰ Faltam 15 minutos para fechar os palpites da ${jogo.fase ? jogo.fase : "Rodada " + String(jogo.rodada).padStart(2, "0")} ` +
        `(${jogo.mandante} x ${jogo.visitante})!\nAinda não postaram:\n${listaNomes}\nCorre lá! 🐉⚽`;

      setTextoWhatsApp(texto);
      setTextoWhatsAppId(jogo.id);

      try {
        await navigator.clipboard.writeText(texto);
        setCopiadoWhatsApp(true);
      } catch {
        // clipboard pode falhar no sandbox; o texto já fica visível na caixa pra copiar manualmente
      }
    } catch (err) {
      setTextoWhatsApp("Erro ao gerar a lista: " + err.message);
      setTextoWhatsAppId(jogo.id);
    } finally {
      setGerandoWhatsAppId(null);
    }
  }

  // controla o modal de visualização em tela cheia (fica dentro do próprio app — sem abrir aba nem baixar nada)
  function abrirTelaCheia(tipo) {
    setTelaCheiaTipo(tipo);
  }
  function fecharTelaCheia() {
    setTelaCheiaTipo(null);
  }

  async function handleExcluirJogo(id) {
    setExcluindoJogoId(id);
    try {
      await apiExcluirJogo(token, id);
      setConfirmarExclusaoJogoId(null);
    } finally {
      setExcluindoJogoId(null);
    }
  }

  async function handleExcluirParticipante(id) {
    setExcluirErro("");
    setExcluindoId(id);
    try {
      const res = await apiExcluirParticipanteDaCompeticao(token, id);
      if (res.status === 200) {
        setConfirmarExclusaoId(null);
        if (id === currentUser.id) {
          // o admin excluiu a própria conta: encerra a sessão
          handleLogout();
        }
      } else {
        setExcluirErro(res.body.erro);
      }
    } catch (err) {
      setExcluirErro("Erro inesperado ao excluir: " + err.message);
    } finally {
      setExcluindoId(null);
    }
  }

  async function handleAprovarParticipante(id) {
    setExcluirErro("");
    setAprovandoId(id);
    try {
      await apiAprovarParticipante(token, id);
    } finally {
      setAprovandoId(null);
    }
  }

  async function handleRecusarParticipante(id) {
    setExcluirErro("");
    setRecusandoId(id);
    try {
      const res = await apiRemoverMembro(token, id); // recusar = o pedido some; a conta da pessoa continua existindo
      if (res.status === 200) {
        setConfirmarRecusaId(null);
      } else {
        setExcluirErro(res.body.erro);
      }
    } finally {
      setRecusandoId(null);
    }
  }

  async function handleExcluirCadastro() {
    setPerfilErro("");
    setExcluindoCad(true);
    try {
      const res = await apiExcluirCadastro(token, currentUser.id);
      if (res.status === 200) {
        handleLogout();
        setLoginSucessoMsg("Seu cadastro foi excluído. Seu nome continua apenas nas classificações das competições já encerradas.");
      } else {
        setPerfilErro(res.body.erro);
      }
    } catch (err) {
      setPerfilErro("Erro inesperado ao excluir: " + err.message);
    } finally {
      setExcluindoCad(false);
      setConfirmarExcluirCad(false);
      setExcluirCadTexto("");
    }
  }

  async function handleResetGeral() {
    setResetErro("");
    setLoadingReset(true);
    try {
      const res = await apiResetGeral(token);
      if (res.status === 200) {
        handleLogout();
      } else {
        setResetErro(res.body.erro);
      }
    } catch (err) {
      setResetErro("Erro inesperado ao resetar: " + err.message);
    } finally {
      setLoadingReset(false);
      setConfirmarReset(false);
      setResetTexto("");
    }
  }

  async function handleRedefinirSenha(id, nomeParticipante) {
    setPromoverMsg(""); setPromoverErro("");
    setSenhaResetOcupado(true);
    try {
      const res = await apiRedefinirSenha(token, id, senhaResetValor);
      if (res.status === 200) {
        setPromoverMsg(`Senha provisória de ${nomeParticipante} definida. No próximo acesso ele(a) vai criar uma nova senha.`);
        setSenhaResetId(null); setSenhaResetValor("");
      } else {
        setPromoverErro(res.body.erro);
      }
    } finally {
      setSenhaResetOcupado(false);
    }
  }

  async function handleTrocarSenhaObrigatoria(e) {
    e.preventDefault();
    setNovaSenhaObrigErro("");
    if (novaSenhaObrig !== novaSenhaObrigConf) { setNovaSenhaObrigErro("As senhas não coincidem."); return; }
    setNovaSenhaObrigOcupado(true);
    try {
      const res = await apiTrocarSenhaObrigatoria(token, novaSenhaObrig);
      if (res.status === 200) {
        setCurrentUser(res.body.participante);
        setNovaSenhaObrig(""); setNovaSenhaObrigConf("");
        await irParaCompeticoes();
      } else {
        setNovaSenhaObrigErro(res.body.erro);
      }
    } finally {
      setNovaSenhaObrigOcupado(false);
    }
  }

  async function handleSairDaComissao(id, nomeParticipante) {
    setPromoverMsg(""); setPromoverErro("");
    setPromovendoId(id);
    try {
      const res = await apiSairDaComissao(token, id);
      if (res.status === 200) {
        if (id === currentUser.id) {
          setToken(gerarToken({ id, isAdmin: false }));
          setCurrentUser({ ...currentUser, is_admin: false });
          setPromoverMsg("Você saiu da Comissão e agora é Participante.");
        } else setPromoverMsg(`${nomeParticipante} saiu da Comissão.`);
      } else setPromoverErro(res.body.erro);
    } catch (err) {
      setPromoverErro("Erro inesperado: " + err.message);
    } finally {
      setPromovendoId(null);
    }
  }

  async function handlePromoverAdmin(id, nomeParticipante) {
    setPromoverMsg(""); setPromoverErro("");
    setPromovendoId(id);
    try {
      const res = await apiPromoverAdmin(token, id);
      if (res.status === 200) {
        setPromoverMsg(`${nomeParticipante} agora é Membro da Comissão!`);
      } else {
        setPromoverErro(res.body.erro);
      }
    } catch (err) {
      setPromoverErro("Erro inesperado ao promover: " + err.message);
    } finally {
      setPromovendoId(null);
    }
  }

  function atualizarPlacarForm(jogoId, lado, valor) {
    setPlacaresForm((prev) => ({ ...prev, [jogoId]: { ...prev[jogoId], [lado]: valor } }));
    setJogosSalvos((prev) => ({ ...prev, [jogoId]: false }));
  }

  async function handleSalvarPalpite(jogoId) {
    if (MODO_VISITANTE) { VISITANTE_AVISO(); return; }
    setPalpiteErro("");
    const par = placaresForm[jogoId] || {};
    setSalvandoJogoId(jogoId);
    try {
      const res = await apiSalvarPalpite(token, {
        jogoId, placarMandante: par.mandante, placarVisitante: par.visitante,
        participanteIdAlvo: participanteAlvoId || undefined, inbox: !!inboxForm[jogoId],
      });
      if (res.status === 200) {
        setJogosSalvos((prev) => ({ ...prev, [jogoId]: true }));
      } else {
        setPalpiteErro(res.body.erro);
      }
    } catch (err) {
      setPalpiteErro("Erro inesperado ao salvar palpite: " + err.message);
    } finally {
      setSalvandoJogoId(null);
    }
  }

  async function handleLimparPalpite(jogoId) {
    setPalpiteErro("");
    setSalvandoJogoId(jogoId);
    try {
      const res = await apiLimparPalpite(token, { jogoId, participanteIdAlvo: participanteAlvoId || undefined });
      if (res.status === 200) {
        setPlacaresForm((prev) => ({ ...prev, [jogoId]: { mandante: "", visitante: "" } }));
        setInboxForm((prev) => ({ ...prev, [jogoId]: false }));
        setJogosSalvos((prev) => ({ ...prev, [jogoId]: false }));
      } else {
        setPalpiteErro(res.body.erro);
      }
    } catch (err) {
      setPalpiteErro("Erro inesperado ao apagar palpite: " + err.message);
    } finally {
      setSalvandoJogoId(null);
    }
  }

  function abrirEdicaoPerfil() {
    setCelularEdit(formatarCelular(currentUser.celular));
    setEmailEdit(currentUser.email);
    setNovaSenhaEdit(""); setConfirmarNovaSenhaEdit("");
    setFotoEdit(currentUser.foto_url || null);
    setPerfilErro(""); setPerfilSucesso("");
    setScreen("editarPerfil");
  }

  function handleFotoEdit(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxLado = 480;
        const escala = Math.min(1, maxLado / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * escala);
        canvas.height = Math.round(img.height * escala);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        setFotoEdit(canvas.toDataURL("image/jpeg", 0.75));
      };
      img.onerror = () => setFotoEdit(reader.result);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  async function handleSalvarPerfil(e) {
    e.preventDefault();
    setPerfilErro(""); setPerfilSucesso("");
    if (!celularEdit.trim()) { setPerfilErro("Preencha o celular."); return; }
    if (novaSenhaEdit && novaSenhaEdit !== confirmarNovaSenhaEdit) { setPerfilErro("As senhas não coincidem."); return; }
    setLoadingPerfil(true);
    try {
      const res = await apiAtualizarPerfil(token, {
        celular: celularEdit, email: emailEdit, novaSenha: novaSenhaEdit || null, foto: fotoEdit,
      });
      if (res.status === 200) {
        setCurrentUser(res.body.participante);
        setNovaSenhaEdit(""); setConfirmarNovaSenhaEdit("");
        setPerfilSucesso("Dados atualizados com sucesso!");
      } else {
        setPerfilErro(res.body.erro);
      }
    } catch (err) {
      setPerfilErro("Erro inesperado ao salvar perfil: " + err.message);
    } finally {
      setLoadingPerfil(false);
    }
  }

  async function handleEntrarVisitante() {
    setLoginMsg("");
    setLoadingLogin(true);
    try {
      MODO_VISITANTE = true;
      _visDados = null;
      VISITANTE_AVISO = () => setVisAviso(Date.now());
      const parts = await carregarParticipantes();
      const v = (parts || []).find((p) => p.id === "visitante");
      setEhVisitante(true);
      setCurrentUser(v);
      setToken(gerarToken({ id: "visitante" }));
      await irParaCompeticoes();
    } catch (err) {
      MODO_VISITANTE = false;
      setEhVisitante(false);
      setLoginMsg("Não foi possível abrir o modo visitante: " + err.message);
    } finally {
      setLoadingLogin(false);
    }
  }

  function handleSairVisitante(ircadastro) {
    // recarrega a página: descarta os dados de exemplo e volta ao app real
    try { if (ircadastro) sessionStorage.setItem("bolao_ir_cadastro", "1"); } catch (e) { /* ignora */ }
    window.location.reload();
  }

  useEffect(() => {
    try {
      if (sessionStorage.getItem("bolao_ir_cadastro") === "1") {
        sessionStorage.removeItem("bolao_ir_cadastro");
        setScreen("cadastro");
      }
    } catch (e) { /* ignora */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!visAviso) return;
    const t = setTimeout(() => setVisAviso(0), 3500);
    return () => clearTimeout(t);
  }, [visAviso]);

  function handleLogout() {
    if (MODO_VISITANTE) { handleSairVisitante(false); return; }
    setCurrentUser(null);
    setToken(null);
    setLoginContato(""); setLoginSenha(""); setLoginMsg("");
    setParticipanteAlvoId(""); setRodadaSelecionadaId("");
    setScreen("login");
  }

  const compAtiva = competicoes.find((c) => c.id === compAtivaId) || null;
  const compNome = compAtiva ? compAtiva.nome : "";
  const statusMembro = (uid) => (compAtiva && compAtiva.membros ? compAtiva.membros[uid] : undefined);
  const usersComp = users.filter((u) => u.id !== "visitante" && statusMembro(u.id) === "aprovado"); // participantes da competição atual
  const renderLogoComp = (c, size = 24) => (c && c.logo
    ? <img src={c.logo} alt="" style={{ width: size, height: size, objectFit: "contain", flex: "none" }} />
    : null);
  const ehDono = !!(currentUser && idDoDono(users) === currentUser.id); // Administrador (dono)
  const idDono = idDoDono(users);
  const papelRotulo = !currentUser ? "" : currentUser.is_admin ? (ehDono ? "Administrador" : "Membro da Comissão") : "Jogador";
  const resenhaEscudo = resenhaEscudoCustom || ESCUDO_ATLETICO; // padrão: escudo do Atlético
  const chatNaoLidas = currentUser && chatLidoTs
    ? chatMsgs.filter((m) => m.autorId !== currentUser.id && m.ts > chatLidoTs).length : 0;
  const recadosPendentes = recados.filter((r) => r.status === "pendente").length;
  const recadosAprovados = recados.filter((r) => r.status === "aprovado").slice().reverse();
  const recadosMeus = recados.filter((r) => r.status === "pendente" && currentUser && r.autorId === currentUser.id).slice().reverse();
  const recadosPendLista = recados.filter((r) => r.status === "pendente").slice().reverse();
  const notasRecados = recados.filter((r) => r.status === "aprovado" && r.nota);
  const mediaRecados = notasRecados.length ? notasRecados.reduce((a, r) => a + r.nota, 0) / notasRecados.length : 0;
  const estrelasTxt = (n) => "★".repeat(n) + "☆".repeat(5 - n);
  const iconeResenha = (tam) => (resenhaEscudo
    ? <img src={resenhaEscudo} alt="" style={{ width: tam, height: tam, objectFit: "contain" }} />
    : <MessageCircle size={tam} />);
  // Desempenho: os dados de todos continuam guardados; a tela mostra só os 10 primeiros + o participante logado
  const filtrarSeriesDesempenho = (todas) => {
    if (currentUser && currentUser.is_admin && verTodosDesempenho) return todas;
    const top = todas.slice(0, 10);
    const eu = currentUser ? todas.find((x) => x.participanteId === currentUser.id) : null;
    if (eu && !top.includes(eu)) top.push(eu);
    return top;
  };
  const compFinalizada = !!(compAtiva && compAtiva.finalizada);
  // nome da rodada: fase extra usa o título dado pelo Admin (Semifinal, Final...), rodada normal usa o número
  const faseDe = (j) => {
    if (!j) return "";
    if (j.fase) return j.fase;
    const orig = jogos.find((x) => (j.id && x.id === j.id) || x.rodada === j.rodada);
    return orig && orig.fase ? orig.fase : "";
  };
  const nomeRodadaDe = (j) => {
    if (!j) return "";
    if (j.nomeRodada) return j.nomeRodada;
    const orig = jogos.find((x) => (j.id && x.id === j.id) || x.rodada === j.rodada);
    return orig && orig.nomeRodada ? orig.nomeRodada : "";
  };
  const rotuloJogo = (j) => (j ? (faseDe(j) || `Rodada ${String(j.rodada).padStart(2, "0")}${nomeRodadaDe(j) ? " · " + nomeRodadaDe(j) : ""}`) : "—");
  const rotuloJogoLongo = (j) => (j ? (faseDe(j) || `${String(j.rodada).padStart(2, "0")}ª Rodada${nomeRodadaDe(j) ? " · " + nomeRodadaDe(j) : ""}`) : "");
  const rotuloJogoCurto = (j) => (j ? (faseDe(j) || `R${String(j.rodada).padStart(2, "0")}`) : "");
  const rotuloRodadaNum = (n) => rotuloJogo(jogos.find((j) => j.rodada === n) || { rodada: n });
  const usersPendentes = users.filter((u) => statusMembro(u.id) === "pendente");
  const usersForaDaComp = users.filter((u) => !u.excluido && u.aprovado !== false && !statusMembro(u.id));
  const vagas = users.length;
  const contadorTxt = String(vagas).padStart(3, "0");

  return (
    <div className="palpitao-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap');

        .palpitao-root {
          --pitch-dark: #3D0A0A; --pitch-mid: #5C1414; --pitch-line: rgba(247,245,239,0.10);
          --floodlight: #F2C230; --floodlight-soft: #F7DA6E; --chalk: #F7F5EF; --ink: #0A1F16;
          --scoreboard-red: #FF4136; --muted: #C99C9C;
          font-family: 'Inter', sans-serif; width: 100%; height: 100dvh; min-height: 480px;
          display: flex; align-items: center; justify-content: center;
          background: radial-gradient(ellipse at top, #5c1414 0%, #1f0606 75%);
          padding: 14px; box-sizing: border-box;
        }
        .btn-visitante { width: 100%; margin-top: 10px; padding: 11px 12px; border-radius: 14px; border: 2px dashed #f5c518; background: rgba(245,197,24,0.08); color: #f5c518; font-weight: 800; font-size: 13px; letter-spacing: .5px; display: flex; flex-direction: column; align-items: center; gap: 2px; cursor: pointer; }
        .btn-visitante span { font-weight: 500; font-size: 11px; opacity: .85; letter-spacing: 0; }
        .faixa-visitante { flex: none; z-index: 9999; background: #f5c518; color: #170505; padding: 8px 10px; display: flex; flex-direction: column; gap: 6px; font-size: 12px; font-weight: 700; box-shadow: 0 4px 14px rgba(0,0,0,.4); }
        .faixa-visitante .fv-linha { display: flex; gap: 8px; }
        .faixa-visitante button { flex: 1; border: 0; border-radius: 10px; padding: 8px 6px; font-weight: 800; font-size: 12px; cursor: pointer; }
        .faixa-visitante .fv-cad { background: #170505; color: #f5c518; }
        .faixa-visitante .fv-sair { background: rgba(0,0,0,.12); color: #170505; }
        .faixa-visitante .fv-aviso { background: #170505; color: #fff; border-radius: 8px; padding: 6px 8px; font-weight: 600; }
        .phone-frame {
          width: 100%; max-width: 380px; height: 100%; max-height: 800px; min-height: 480px;
          background: var(--pitch-dark);
          border-radius: 36px; border: 6px solid #170505;
          box-shadow: 0 30px 60px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.03);
          overflow: hidden; position: relative; display: flex; flex-direction: column;
        }
        @media (orientation: landscape) {
          .palpitao-root { padding: 10px; }
          .phone-frame { max-width: 420px; border-radius: 24px; border-width: 4px; }
          .topbar { padding: 10px 16px 0; }
        }
        .field-lines { position: absolute; inset: 0; pointer-events: none;
          background-image: repeating-linear-gradient(0deg, var(--pitch-line) 0px, var(--pitch-line) 1px, transparent 1px, transparent 64px);
          opacity: 0.5; }
        .topbar { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 16px 20px 0; }
        .brand-versao { font-family: 'Bebas Neue', sans-serif; color: #FFFFFF; font-size: 15px; letter-spacing: 1.8px; margin: 1px 0 0; line-height: 1; }
        .brand-mini { font-family: 'Bebas Neue', sans-serif; color: var(--floodlight); font-size: 24px; letter-spacing: 1.5px; margin: 0;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-align: center; max-width: 100%; }
        .brand-temporada { font-family: 'Inter', sans-serif; color: #FFFFFF; font-size: 11px; font-weight: 600; letter-spacing: 0.3px; margin: 2px 0 0; }

        .screen { position: relative; z-index: 1; flex: 1; display: flex; flex-direction: column;
          padding: 16px 24px 24px; box-sizing: border-box; overflow-y: auto; animation: fadeIn 0.45s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px);} to { opacity: 1; transform: translateY(0);} }

        .splash { align-items: center; justify-content: flex-start; text-align: center; cursor: pointer; padding: 18px 20px 0; flex-direction: column; }
        .splash-titulo { font-family: 'Bebas Neue', sans-serif; font-size: 34px; letter-spacing: 2px; color: var(--floodlight); margin: 0 0 12px;
          text-shadow: 0 0 20px rgba(242,194,48,0.4); line-height: 1.05; }
        .splash-img-wrap { flex: 1 1 0; width: 100%; min-height: 0; display: flex; align-items: center; justify-content: center; overflow: hidden; }
        .splash-img { width: 100%; height: 100%; object-fit: contain; }
        .splash-versao { color: var(--chalk); font-size: 15px; font-weight: 700; letter-spacing: 0.5px; margin: 10px 0 2px; }
        .splash-temporada { color: #FFFFFF; font-size: 30px; font-weight: 700; letter-spacing: 1px; margin: 8px 0 4px; }
        .splash-centro { flex: 1 1 0; width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; padding-top: 6px; }
        .splash-escudo { height: 150px; width: auto; object-fit: contain; margin: 0 0 10px; }
        .splash-frase { color: #FFFFFF; font-weight: 700; font-size: 11.5px; letter-spacing: 0.6px; line-height: 1.5; margin: 0; text-transform: uppercase; }
        .splash-autor { color: var(--muted); font-size: 12.5px; letter-spacing: 0.5px; margin: 0; }
        .splash-foot { position: relative; z-index: 2; padding: 14px 0 22px; width: 100%; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; }
        .bar { width: 140px; height: 4px; background: rgba(255,255,255,0.12); border-radius: 4px; margin-top: 18px; overflow: hidden; }
        .bar-fill { height: 100%; width: 40%; background: var(--floodlight); border-radius: 4px; animation: loadbar 1.3s ease-in-out infinite; }
        @keyframes loadbar { 0% { transform: translateX(-100%);} 100% { transform: translateX(340%);} }

        .title { color: var(--chalk); font-size: 24px; font-weight: 700; margin: 4px 0 18px; }
        .title-centralizado { text-align: center; }
        label { color: var(--floodlight-soft); font-size: 12.5px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase;
          margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }
        .field { margin-bottom: 14px; }
        .input-wrap { display: flex; align-items: center; background: rgba(247,245,239,0.06); border: 1px solid rgba(247,245,239,0.14);
          border-radius: 10px; padding: 0 12px; transition: border-color 0.15s ease; }
        .input-wrap:focus-within { border-color: var(--floodlight); }
        .input-wrap input { flex: 1; background: transparent; border: none; outline: none; color: var(--chalk); padding: 11px 8px;
          font-size: 16px; font-family: 'Inter', sans-serif; }
        .input-wrap svg { color: var(--muted); flex-shrink: 0; }
        .btn-olho { background: none; border: none; color: var(--muted); cursor: pointer; flex-shrink: 0;
          display: flex; align-items: center; padding: 0; }
        .btn-olho:hover { color: var(--chalk); }

        .btn-primary { background: var(--floodlight); color: var(--ink); border: none; border-radius: 10px; padding: 14px;
          font-weight: 800; font-size: 15.5px; letter-spacing: 0.5px; display: flex; align-items: center; justify-content: center;
          gap: 8px; cursor: pointer; margin-top: 6px; width: 100%; transition: transform 0.1s ease, box-shadow 0.15s ease; }
        .btn-primary:disabled { opacity: 0.7; cursor: default; }
        .btn-primary:not(:disabled):hover { box-shadow: 0 6px 18px rgba(242,194,48,0.3); transform: translateY(-1px); }
        .spin { animation: spin 0.8s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg);} }

        .link-btn { background: none; border: none; color: var(--floodlight-soft); font-size: 14.5px; text-decoration: underline;
          cursor: pointer; padding: 0; margin-top: 16px; text-align: center; }

        .msg-error { display: flex; gap: 6px; align-items: flex-start; background: #E11D2E; border: 1px solid #E11D2E;
          color: #FFFFFF; font-size: 13.5px; font-weight: 700; padding: 10px 11px; border-radius: 8px; margin-bottom: 14px; }
        .msg-error svg { flex-shrink: 0; margin-top: 1px; }

        .avatar-icones { margin: -8px 0 16px; }
        .avatar-icones-t { font-size: 12px; color: #f7f5ef; opacity: .85; margin-bottom: 6px; }
        .avatar-icones-scroll { max-height: 250px; overflow-y: auto; padding: 6px; border-radius: 12px; background: rgba(0,0,0,0.25); }
        .avatar-icones-sub { font-size: 12px; font-weight: 700; color: #f5c518; margin: 6px 0; }
        .avatar-icones-d { grid-template-columns: repeat(4, 1fr) !important; }
        .avatar-ico-d { overflow: hidden; background: #000; }
        .avatar-ico-d img { width: 100%; height: 100%; display: block; }
        .avatar-icones-g { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; }
        .avatar-ico { aspect-ratio: 1; border-radius: 50%; border: 2px solid rgba(247,245,239,0.25); font-size: 22px; line-height: 1; cursor: pointer; padding: 0; }
        .perfil-mini { display: flex; flex-direction: column; gap: 2px; margin-top: 6px; font-size: 12px; color: #f7f5ef; }
        .pb-sub { display: block; font-size: 11px; font-weight: 500; opacity: .8; margin-top: 2px; word-break: break-word; }
        .pb-item .n { flex: 1; min-width: 0; }
        .comp-aberta-check { display: flex; gap: 8px; align-items: flex-start; font-size: 12px; margin: 4px 0 12px; }
        .comp-aberta-check input { margin-top: 3px; }
        .foto-row { display: flex; align-items: center; gap: 14px; margin-bottom: 18px; }
        .foto-circle { width: 76px; height: 76px; border-radius: 50%; border: 2px dashed rgba(247,245,239,0.3);
          display: flex; align-items: center; justify-content: center; overflow: hidden; flex-shrink: 0; background: rgba(247,245,239,0.05); }
        .foto-circle img { width: 100%; height: 100%; object-fit: cover; }
        .foto-btn { background: rgba(247,245,239,0.08); border: 1px solid rgba(247,245,239,0.2); color: var(--chalk);
          border-radius: 8px; padding: 9px 12px; font-size: 13.5px; font-weight: 600; display: flex; align-items: center; gap: 6px; cursor: pointer; }

        .scoreboard { margin-top: auto; padding-top: 16px; border-top: 1px solid rgba(247,245,239,0.1);
          display: flex; align-items: center; justify-content: space-between; }
        .scoreboard-label { font-size: 11.5px; letter-spacing: 1.5px; text-transform: uppercase; color: var(--muted); }
        .scoreboard-count { font-family: 'Space Mono', monospace; font-weight: 700; font-size: 22px; color: var(--floodlight);
          background: rgba(0,0,0,0.3); padding: 4px 10px; border-radius: 6px; letter-spacing: 2px; }

        .profile-card { background: rgba(247,245,239,0.06); border: 1px solid rgba(247,245,239,0.12); border-radius: 14px;
          padding: 16px; display: flex; align-items: center; gap: 14px; margin-bottom: 18px; }
        .avatar { width: 56px; height: 56px; border-radius: 50%; object-fit: cover; border: 2px solid var(--floodlight); flex-shrink: 0; }
        .profile-name { color: var(--chalk); font-weight: 700; font-size: 17px; }
        .badge { display: inline-flex; align-items: center; gap: 4px; font-size: 11.5px; font-weight: 800; letter-spacing: 0.5px;
          text-transform: uppercase; padding: 3px 8px; border-radius: 20px; margin-top: 4px; }
        .badge-admin { background: rgba(242,194,48,0.18); color: var(--floodlight-soft); border: 1px solid rgba(242,194,48,0.4); }
        .badge-jogador { background: rgba(247,245,239,0.12); color: var(--chalk); border: 1px solid rgba(247,245,239,0.3); }

        .section-label { color: var(--muted); font-size: 12.5px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase;
          margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }
        .list { display: flex; flex-direction: column; gap: 8px; overflow-y: auto; padding-right: 2px; }
        .list-item { display: flex; align-items: center; gap: 10px; background: rgba(247,245,239,0.04); border-radius: 10px; padding: 8px 10px; }
        .list-item img { width: 34px; height: 34px; border-radius: 50%; object-fit: cover; }
        .list-item .n { color: var(--chalk); font-size: 15px; font-weight: 600; flex: 1; }
        .placar-somente { font-family: 'Space Mono', monospace; font-weight: 700; font-size: 15px; color: var(--floodlight);
          flex-shrink: 0; text-align: right; }

        .btn-logout { margin-top: 16px; background: transparent; border: 1px solid rgba(247,245,239,0.2); color: var(--chalk);
          border-radius: 10px; padding: 11px; font-size: 13px; font-weight: 600; display: flex; align-items: center;
          justify-content: center; gap: 8px; cursor: pointer; }

        .btn-voltar { align-self: flex-start; background: rgba(247,245,239,0.08); border: 1px solid rgba(247,245,239,0.2); color: var(--chalk);
          border-radius: 8px; padding: 7px 12px; font-size: 12px; font-weight: 700; letter-spacing: 0.5px; display: flex;
          align-items: center; gap: 6px; cursor: pointer; margin-bottom: 14px; }

        .menu-list { display: flex; flex-direction: column; gap: 10px; margin-bottom: 18px; }
        .menu-item { display: flex; align-items: center; gap: 12px; background: rgba(247,245,239,0.05); border: 1px solid rgba(247,245,239,0.12);
          border-radius: 12px; padding: 13px 14px; cursor: pointer; text-align: left; color: var(--chalk); }
        .menu-item:hover { background: rgba(247,245,239,0.09); }
        .avatar-3d { background: none !important; border: none !important; padding: 0; }
        .menu-item-3d { background: none !important; width: 42px !important; height: 42px !important; }
        .menu-item-icon { width: 38px; height: 38px; border-radius: 10px; background: rgba(242,194,48,0.14); color: var(--floodlight);
          display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .menu-item-text { flex: 1; display: flex; flex-direction: column; gap: 2px; }
        .menu-item-text strong { font-size: 14px; }
        .menu-item-text small { font-size: 11.5px; color: var(--muted); }
        .menu-item svg:last-child { color: var(--muted); flex-shrink: 0; }

        .menu-grade { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 18px; }
        .menu-tile { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 8px; background: rgba(247,245,239,0.05); border: 1px solid rgba(247,245,239,0.12); border-radius: 16px;
          padding: 18px 10px 14px; cursor: pointer; text-align: center; color: var(--chalk); min-height: 128px; }
        .menu-tile:hover { background: rgba(247,245,239,0.09); }
        .menu-tile:active { background: rgba(247,245,239,0.12); }
        .menu-tile-icon { width: 60px; height: 60px; border-radius: 16px; background: none; color: var(--floodlight);
          display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .menu-tile strong { font-size: 12.5px; line-height: 1.2; color: #FFFFFF; font-weight: 800; text-transform: uppercase; letter-spacing: 0.4px; }
        .menu-tile small { font-size: 10.5px; color: var(--muted); line-height: 1.3; }
        .menu-tile .badge-pendente { position: absolute; top: 10px; right: 10px; margin-right: 0; }

        .palpite-item { background: rgba(247,245,239,0.04); border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 8px; }
        .palpite-topo { display: flex; justify-content: space-between; align-items: center; }
        .palpite-confronto { display: flex; align-items: center; gap: 8px; justify-content: center; }
        .palpite-time { flex: 1; font-size: 12.5px; font-weight: 600; color: var(--chalk); text-align: center; }
        .palpite-time-dir { text-align: center; }
        .palpite-x { color: var(--muted); font-size: 12px; }
        .placar-input { width: 42px; text-align: center; background: rgba(0,0,0,0.3); border: 1px solid rgba(247,245,239,0.2);
          border-radius: 8px; color: var(--chalk); font-family: 'Space Mono', monospace; font-weight: 700; font-size: 15px; padding: 6px 0; }
        .placar-input:focus { outline: none; border-color: var(--floodlight); }
        .btn-palpite { background: rgba(242,194,48,0.15); border: 1px solid rgba(242,194,48,0.4); color: var(--floodlight-soft);
          border-radius: 8px; padding: 8px; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center;
          gap: 6px; cursor: pointer; }
        .btn-palpite.salvo { background: #22C55E; border-color: #22C55E; color: #FFFFFF; }
        .btn-palpite:disabled { opacity: 0.7; cursor: default; }

        .row-2 { display: flex; gap: 8px; }
        .row-2 .field { flex: 1; min-width: 0; }
        .rodada-input { width: 58px; flex: none !important; }
        .data-input { width: 96px; flex: none !important; }
        .hora-input { width: 78px; flex: none !important; }
        .row-2 input[type="date"], .row-2 input[type="time"] { font-size: 12px; padding: 11px 2px; width: 100%; min-width: 0; }
        .row-2 .input-wrap { padding: 0 8px; }

        .jogo-item { display: flex; align-items: center; gap: 10px; background: rgba(247,245,239,0.04); border-radius: 10px; padding: 9px 10px; }
        .jogo-rodada { font-family: 'Space Mono', monospace; font-weight: 700; font-size: 11px; color: var(--floodlight);
          background: rgba(0,0,0,0.3); padding: 3px 7px; border-radius: 5px; flex-shrink: 0; }
        .jogo-confronto { flex: 1; color: var(--chalk); font-size: 13px; font-weight: 600; }
        .jogo-data { color: var(--muted); font-size: 11px; flex-shrink: 0; }
        .jogo-del { background: none; border: none; color: var(--muted); cursor: pointer; flex-shrink: 0; }
        .jogo-del:hover { color: #FF8A7D; }

        .jogo-card { background: rgba(247,245,239,0.04); border-radius: 10px; padding: 9px 10px; display: flex; flex-direction: column; gap: 6px; }
        .tag-encerrado { font-size: 11px; color: #FFB4AC; background: rgba(225,65,51,0.15); border: 1px solid rgba(225,65,51,0.35);
          border-radius: 6px; padding: 4px 8px; align-self: flex-start; }

        /* ---------- Cartão de jogo (escudos + placar) com navegação por setas ---------- */
        .jogo-carrossel { display: flex; flex-direction: column; align-items: center; gap: 12px; margin: 6px 0 4px; }
        .carrossel-nav { display: flex; align-items: center; justify-content: space-between; width: 100%; max-width: 380px; gap: 8px; }
        .carrossel-seta { background: var(--chalk); border: 2px solid var(--floodlight); border-radius: 50%;
          width: 38px; height: 38px; flex-shrink: 0; display: flex; align-items: center; justify-content: center;
          color: var(--pitch-dark); cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,0.35); transition: transform 0.12s ease; }
        .carrossel-seta:hover:not(:disabled) { transform: scale(1.08); }
        .carrossel-seta:disabled { opacity: 0.35; cursor: default; box-shadow: none; }
        .carrossel-rodada-pill { background: rgba(0,0,0,0.35); border: 1px solid var(--pitch-line); border-radius: 20px;
          padding: 7px 18px; font-weight: 800; font-size: 13px; letter-spacing: 0.4px; color: var(--floodlight); white-space: nowrap; }
        .cartao-jogo { width: 100%; max-width: 380px; background: linear-gradient(160deg, var(--pitch-dark), var(--pitch-mid));
          border: 1px solid var(--pitch-line); border-radius: 18px; padding: 20px 16px; position: relative; }
        .cartao-jogo-data { text-align: center; color: var(--muted); font-size: 12.5px; margin-bottom: 16px; letter-spacing: 0.3px; }
        .cartao-jogo-confronto { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
        .cartao-time { display: flex; flex-direction: column; align-items: center; gap: 8px; flex: 1; min-width: 0; }
        .cartao-time-nome { font-size: 12.5px; font-weight: 700; text-align: center; color: var(--chalk); line-height: 1.25; }
        .escudo-img { border-radius: 8px; object-fit: contain; background: rgba(247,245,239,0.06); flex-shrink: 0; }
        .escudo-vazio { border-radius: 8px; background: rgba(247,245,239,0.08); display: flex; align-items: center;
          justify-content: center; font-weight: 800; color: var(--muted); flex-shrink: 0; font-size: 20px; }
        .cartao-placar { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
        .cartao-placar-caixa { width: 50px; height: 50px; border-radius: 10px; background: #140505; border: 1px solid var(--pitch-line);
          color: var(--floodlight); text-align: center; font-size: 20px; font-weight: 800; display: flex; align-items: center; justify-content: center; }
        input.cartao-placar-caixa { -moz-appearance: textfield; }
        input.cartao-placar-caixa::-webkit-outer-spin-button, input.cartao-placar-caixa::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
        input.cartao-placar-caixa:disabled { opacity: 0.55; }
        input.cartao-placar-caixa:focus { outline: none; border-color: var(--floodlight); }
        .cartao-placar-x { color: var(--muted); font-weight: 700; font-size: 13px; }
        .cartao-status { display: block; text-align: center; margin-top: 16px; padding: 6px 12px; border-radius: 20px;
          background: rgba(0,0,0,0.3); font-size: 11.5px; font-weight: 700; color: var(--chalk); }
        .cartao-jogo-apagar { position: absolute; top: 14px; right: 14px; background: none; border: none; color: var(--muted); cursor: pointer; }
        .cartao-jogo-apagar:hover { color: #FF8A7D; }
        .carrossel-contador { color: var(--muted); font-size: 11.5px; }

        .clube-item { display: flex; align-items: center; gap: 10px; background: rgba(247,245,239,0.04); border-radius: 10px; padding: 8px 10px; }
        .clube-nome { flex: 1; color: var(--chalk); font-size: 14px; font-weight: 600; }
        .escudo-preview-wrap { margin-top: 8px; }
        .escudo-preview { width: 64px; height: 64px; object-fit: contain; border-radius: 8px; background: rgba(247,245,239,0.06); }
        .dica-sem-clube { color: var(--muted); font-size: 11px; display: block; margin-top: 4px; }
        .badge-pendente { background: #E14133; color: #fff; font-size: 11px; font-weight: 800; border-radius: 999px;
          min-width: 20px; height: 20px; padding: 0 6px; display: flex; align-items: center; justify-content: center; margin-right: 4px; }
        .tag-pendente-mini { font-size: 10px; font-weight: 700; color: #FFB4AC; background: rgba(225,65,51,0.15);
          border: 1px solid rgba(225,65,51,0.35); border-radius: 6px; padding: 3px 7px; white-space: nowrap; }
        .btn-liberar-mini { background: rgba(74,222,128,0.16); border: 1px solid rgba(74,222,128,0.45); color: #4ADE80;
          border-radius: 7px; padding: 6px 10px; font-size: 11.5px; font-weight: 700; cursor: pointer; display: flex;
          align-items: center; gap: 4px; flex-shrink: 0; }
        .btn-liberar-mini:disabled { opacity: 0.6; cursor: default; }
        .btn-limpar-palpite { margin-top: 10px; width: 100%; display: flex; align-items: center; justify-content: center; gap: 6px;
          background: transparent; border: 1px solid rgba(225,65,51,0.6); color: #FFB4AC; border-radius: 8px; padding: 8px 10px;
          font-size: 12px; font-weight: 700; cursor: pointer; }
        .btn-limpar-palpite:disabled { opacity: 0.6; cursor: default; }
        .comp-logo-linha { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
        .comp-logo-prev { width: 44px; height: 44px; object-fit: contain; border-radius: 8px; background: rgba(255,255,255,0.08); flex: none; }
        .comp-logo-vazio { display: flex; align-items: center; justify-content: center; color: var(--muted); }
        .comp-logo-btn { cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
        .comp-edicao { flex-wrap: wrap; }
        .part-item { flex-direction: column; align-items: stretch; gap: 8px; }
        .part-linha1 { display: flex; align-items: center; gap: 10px; }
        .part-linha1 .tag-papel { flex-shrink: 0; }
        .part-linha2 { display: flex; align-items: center; justify-content: flex-end; gap: 8px; flex-wrap: wrap; }
        .tag-papel-comum { color: var(--chalk); opacity: .75; }
        .tag-papel { display: inline-flex; align-items: center; gap: 4px; font-size: 10.5px; font-weight: 700; color: #F2C230;
          border: 1px solid rgba(242,194,48,0.45); border-radius: 10px; padding: 2px 7px; white-space: nowrap; }
        .tela-login { justify-content: flex-start; }
        .login-logo-wrap { display: flex; justify-content: center; margin: 0 0 6px; }
        .tela-login .login-logo { width: 74%; max-width: 290px; border-radius: 20px; box-shadow: 0 0 28px rgba(245,197,24,0.28), 0 8px 22px rgba(0,0,0,0.5); }
        .login-logo { width: 46%; max-width: 170px; aspect-ratio: 1 / 1; object-fit: contain; border-radius: 14px; }
        .login-titulo { text-align: center; margin: 4px 0 12px; }
        .tela-login .field { margin-bottom: 10px; }
        .tela-login .scoreboard { margin-top: 12px; }
        .senha-reset { flex-wrap: wrap; }
        .chat-lista { display: flex; flex-direction: column; gap: 8px; overflow-y: auto; min-height: 240px; max-height: calc(100vh - 330px);
          padding: 8px; border-radius: 12px; background: rgba(0,0,0,0.22); border: 1px solid rgba(247,245,239,0.10); }
        .chat-linha { display: flex; align-items: flex-end; gap: 6px; max-width: 88%; align-self: flex-start; }
        .chat-linha.minha { align-self: flex-end; flex-direction: row-reverse; }
        .chat-avatar { width: 26px; height: 26px; border-radius: 50%; object-fit: cover; flex: none; }
        .chat-avatar-vazio { display: flex; align-items: center; justify-content: center; background: rgba(255,255,255,0.1); color: var(--muted); }
        .chat-balao { background: rgba(247,245,239,0.10); border-radius: 12px 12px 12px 3px; padding: 6px 10px; min-width: 70px; }
        .chat-linha.minha .chat-balao { background: rgba(242,194,48,0.22); border-radius: 12px 12px 3px 12px; }
        .chat-autor { font-size: 11px; font-weight: 800; color: #F2C230; margin-bottom: 2px; }
        .chat-texto { font-size: 13.5px; color: var(--chalk); white-space: pre-wrap; overflow-wrap: anywhere; }
        .chat-meta { display: flex; justify-content: flex-end; align-items: center; gap: 6px; font-size: 9.5px; color: var(--muted); margin-top: 2px; }
        .chat-apagar { background: transparent; border: none; color: var(--muted); cursor: pointer; padding: 0; display: inline-flex; }
        .chat-form { display: flex; gap: 8px; margin-top: 10px; }
        .chat-form input { flex: 1; min-width: 0; background: rgba(255,255,255,0.07); border: 1px solid rgba(247,245,239,0.25);
          color: var(--chalk); border-radius: 10px; padding: 11px 12px; font-size: 14px; }
        .chat-enviar { background: #F2C230; color: #1a1a1a; border: none; border-radius: 10px; width: 84px; font-weight: 800; font-size: 13px; letter-spacing: .5px; cursor: pointer;
          display: flex; align-items: center; justify-content: center; }
        .chat-enviar:disabled { opacity: 0.5; cursor: default; }
        .badge-nova { display: inline-flex; align-items: center; justify-content: center; min-width: 18px; height: 18px; padding: 0 5px;
          margin-left: 6px; border-radius: 9px; background: #E14133; color: #fff; font-size: 10.5px; font-weight: 800; vertical-align: middle; }
        .btn-resenha { width: 100%; margin-top: 14px; display: flex; align-items: center; justify-content: center; gap: 10px;
          background: rgba(242,194,48,0.14); border: 1px solid rgba(242,194,48,0.55); color: #F2C230; border-radius: 12px;
          padding: 12px; font-size: 14px; font-weight: 800; letter-spacing: 0.8px; cursor: pointer; }
        .resenha-topo { display: flex; align-items: center; gap: 12px; margin: 4px 0 10px; }
        .resenha-escudo { width: 52px; height: 52px; object-fit: contain; flex: none; }
        .resenha-escudo-vazio { display: flex; align-items: center; justify-content: center; border-radius: 50%; background: rgba(255,255,255,0.08); color: var(--muted); }
        .resenha-admin { display: flex; gap: 8px; align-items: center; margin-bottom: 8px; flex-wrap: wrap; }
        .rf-destaque { border-radius: 16px; padding: 14px 12px; margin-bottom: 12px; text-align: center; border: 1px solid rgba(255,255,255,0.18); }
        .rf-campeao { background: linear-gradient(160deg, rgba(255,210,80,0.30), rgba(160,100,0,0.28)); border-color: #F2C230; box-shadow: 0 0 22px rgba(242,194,48,0.28); }
        .rf-vice { background: linear-gradient(160deg, rgba(220,226,236,0.22), rgba(110,120,140,0.22)); border-color: #C9D2E0; }
        .rf-destaque-topo { display: flex; align-items: center; justify-content: center; gap: 10px; }
        .rf-rotulo { font-family: 'Bebas Neue', sans-serif; font-size: 26px; letter-spacing: 2px; color: #FFFFFF; }
        .rf-foto { width: 74px; height: 74px; border-radius: 50%; object-fit: cover; margin: 8px 0 2px; border: 3px solid #F2C230; }
        .rf-nome { font-size: 19px; font-weight: 800; color: #fff; margin-top: 4px; }
        .rf-pontos { font-size: 34px; font-weight: 800; color: #F2C230; line-height: 1.1; }
        .rf-pontos small, .rf-linha-pontos small { font-size: 12px; font-weight: 700; color: var(--muted); }
        .rf-chips { display: flex; flex-wrap: wrap; gap: 4px; justify-content: center; margin: 6px 0 2px; }
        .rf-chip { font-size: 10px; font-weight: 800; border-radius: 6px; padding: 2px 6px; color: #000; }
        .c-crav { background: #2ECC71; } .c-x4 { background: #FF8AD8; } .c-x3 { background: #FFE14D; } .c-x1 { background: #59B7FF; }
        .c-x0 { background: #FF9A3D; } .c-wo { background: #E14133; color: #fff; }
        .rf-spark { display: flex; justify-content: center; margin-top: 4px; }
        .rf-linha { display: flex; align-items: center; gap: 10px; padding: 10px; border-radius: 12px; background: rgba(247,245,239,0.06); border: 1px solid rgba(247,245,239,0.12); margin-bottom: 6px; }
        .rf-pos { font-family: 'Bebas Neue', sans-serif; font-size: 24px; color: #F2C230; min-width: 34px; text-align: center; }
        .rf-meio { flex: 1; min-width: 0; }
        .rf-meio .rf-chips { justify-content: flex-start; }
        .rf-linha-nome { font-size: 14px; font-weight: 800; color: #fff; overflow-wrap: anywhere; }
        .rf-direita { text-align: right; }
        .rf-linha-pontos { font-size: 22px; font-weight: 800; color: #F2C230; line-height: 1.1; }
        .pdf-opcoes { display: flex; flex-direction: column; gap: 8px; margin: 10px 0 14px; }
        .pdf-opcoes label { display: flex; align-items: flex-start; gap: 10px; padding: 10px 12px; border-radius: 10px; background: rgba(247,245,239,0.06); border: 1px solid rgba(247,245,239,0.14); cursor: pointer; }
        .pdf-opcoes input { margin-top: 3px; width: 18px; height: 18px; accent-color: #F2C230; }
        .pdf-opcoes strong { display: block; font-size: 13.5px; color: #fff; }
        .pdf-opcoes small { display: block; font-size: 11px; color: var(--muted); margin-top: 2px; }
        .tipo-jogo-seletor { display: flex; gap: 6px; margin: 4px 0 10px; }
        .tipo-jogo-seletor button { flex: 1; background: transparent; border: 1px solid rgba(247,245,239,0.25); color: var(--chalk);
          border-radius: 8px; padding: 8px 6px; font-size: 12px; font-weight: 700; cursor: pointer; }
        .tipo-jogo-seletor button.ativo { background: rgba(242,194,48,0.18); border-color: #F2C230; color: #F2C230; }
        .playoff-box { margin: 10px 0 14px; padding: 10px 12px; border-radius: 10px; background: rgba(242,194,48,0.08);
          border: 1px dashed rgba(242,194,48,0.55); font-size: 12px; }
        .playoff-box strong { color: #F2C230; display: flex; align-items: center; gap: 6px; }
        .playoff-box p { margin: 6px 0 8px; color: var(--muted); line-height: 1.4; }
        .playoff-box .playoff-final { color: #4ADE80; font-weight: 700; }
        .comp-barra { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 12px 0 4px;
          padding: 10px 12px; border-radius: 10px; background: rgba(242,194,48,0.10); border: 1px solid rgba(242,194,48,0.4); }
        .comp-barra small { display: block; font-size: 10px; letter-spacing: 1px; text-transform: uppercase; color: var(--muted); }
        .comp-barra strong { font-size: 15px; color: #F2C230; }
        .comp-trocar { background: transparent; border: 1px solid rgba(242,194,48,0.6); color: #F2C230; border-radius: 8px;
          padding: 6px 12px; font-size: 12px; font-weight: 700; cursor: pointer; }
        .comp-barra { flex-direction: row; }
        .comp-barra-centro { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center; }
        .comp-barra-centro strong { font-size: 16px; }
        .comp-trocar { align-self: flex-start; }
        .comp-lista-botoes { display: flex; flex-direction: column; }
        .comp-lista-botoes .comp-btn { margin-top: 0; margin-bottom: 10px; }
        .comp-pergunta { background: linear-gradient(160deg, var(--pitch-dark), var(--pitch-mid)); border: 1px solid var(--pitch-line);
          border-radius: 16px; padding: 22px 18px; width: 100%; max-width: 340px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 8px; }
        .comp-pergunta h3 { margin: 4px 0 0; color: #F2C230; font-size: 18px; text-transform: uppercase; }
        .comp-pergunta p { margin: 0; color: var(--chalk); font-size: 14px; line-height: 1.45; }
        .comp-pergunta-botoes { display: flex; gap: 10px; margin-top: 8px; }
        .comp-pergunta-botoes button { min-width: 96px; padding: 10px 14px; font-size: 14px; font-weight: 800; }
        .recado-media { text-align: center; margin: 8px 0 12px; }
        .recado-estrelas { color: #F5B400; letter-spacing: 2px; margin: 0 6px; }
        .recado-form { display: flex; flex-direction: column; gap: 8px; margin-bottom: 14px; }
        .recado-nota { display: flex; gap: 4px; justify-content: center; }
        .recado-estrela { background: none; border: 0; font-size: 34px; line-height: 1; color: #6b7280; cursor: pointer; padding: 0 2px; }
        .recado-estrela.on { color: #F5B400; }
        .recado-texto { width: 100%; box-sizing: border-box; border-radius: 10px; padding: 10px; font: inherit; resize: vertical; }
        .recado-sub { margin: 16px 0 8px; font-size: 14px; }
        .recado-item { flex-direction: column; align-items: stretch; gap: 6px; }
        .recado-cab { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
        .recado-corpo { white-space: pre-wrap; word-break: break-word; }
        .recado-acoes { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
        .inbox-opcao { display: flex; align-items: center; gap: 10px; margin-top: 14px; padding: 10px 12px; border-radius: 10px; border: 1px dashed #F5B400; cursor: pointer; text-align: left; }
        .inbox-opcao input { width: 20px; height: 20px; flex: none; }
        .inbox-opcao span { display: flex; flex-direction: column; }
        .tag-encerrado { display: block; margin: 3px auto 0; padding: 2px 8px; border-radius: 6px; background: #C0252B; color: #fff; font-size: 10.5px; font-weight: 800; letter-spacing: .6px; width: fit-content; }
        .menu-tile-inativo { opacity: .5; cursor: default; }
        .finalizada-por { font-size: 12.5px; opacity: .9; margin: 6px 0; }
        .btn-alterar-jogo { width: 100%; margin-top: 10px; padding: 9px; }
        .jogo-edicao { display: flex; flex-direction: column; gap: 10px; }
        .inbox-opcao small { color: #FF4D4D; font-weight: 700; line-height: 1.35; }
        .inbox-valida { margin-top: 10px; padding: 8px; border-radius: 10px; background: rgba(46,204,113,.15); border: 1px solid #2ECC71; color: #2ECC71; font-weight: 800; text-align: center; letter-spacing: .5px; }
        .inbox-oculto { font-weight: 800; color: #F5B400; letter-spacing: 2px; }
        .inbox-legenda { font-size: 11.5px; font-weight: 700; line-height: 1.4; text-align: center; padding: 6px 8px; color: #FF4D4D; }
        .comp-edicao-card { background: rgba(255,255,255,0.05); border: 1px solid var(--pitch-line, rgba(247,245,239,0.25)); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 14px; }
        .comp-edicao-titulo { font-weight: 800; letter-spacing: .5px; text-transform: uppercase; font-size: 13px; color: #F5B400; }
        .comp-edicao-campo { display: flex; flex-direction: column; gap: 6px; align-items: stretch; }
        .comp-edicao-campo > label { font-size: 12px; font-weight: 700; display: flex; align-items: center; gap: 6px; }
        .comp-edicao-campo .comp-renomear-input { width: 100%; box-sizing: border-box; flex: none; padding: 10px; font-size: 14px; }
        .comp-edicao-campo small { opacity: .7; font-size: 11px; }
        .comp-edicao-link { padding: 10px; border-radius: 10px; border: 1px dashed #5BD0FF; }
        .comp-edicao-botoes { display: flex; gap: 10px; }
        .comp-edicao-botoes button { flex: 1; padding: 10px; }
        .comp-item-part { margin-bottom: 10px; }
        .comp-lista-botoes .comp-item-part .comp-btn { margin-bottom: 0; }
        .comp-link-btn { width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 6px; padding: 9px 12px;
          border-radius: 12px; border: 1px solid #5BD0FF; background: rgba(91,208,255,0.12); color: inherit; font-weight: 800; font-size: 12.5px;
          letter-spacing: .4px; cursor: pointer; }
        .comp-lista-livre { overflow: visible; max-height: none; }
        .comp-criar-btn { margin-top: 4px; margin-bottom: 14px; }
        .comp-bloco { margin-bottom: 10px; }
        .comp-bloco .comp-btn { margin-top: 0; }
        .comp-bloco .comp-acoes { margin-top: 6px; }
        .comp-btn-nome { display: flex; flex-direction: column; align-items: center; gap: 2px; }
        .confirm-txt { font-size: 11px; color: #FFB4AC; }
        .comp-acoes { display: flex; align-items: center; justify-content: center; gap: 8px; flex-wrap: wrap; }
        .comp-card-v { flex-direction: column !important; align-items: center !important; text-align: center; gap: 10px !important; padding: 14px 10px !important; }
        .comp-card-v .n { align-items: center; font-size: 15px; font-weight: 700; }
        .comp-card-v > button, .comp-card-v > .btn-promover, .comp-card-v > .tag-pendente-mini { margin: 0; }
        .comp-item .n { display: flex; flex-direction: column; gap: 2px; }
        .comp-sub { font-size: 10.5px; color: var(--muted); font-weight: 500; }
        .comp-renomear-input { flex: 1; min-width: 0; background: rgba(255,255,255,0.06); border: 1px solid rgba(247,245,239,0.25);
          color: var(--chalk); border-radius: 7px; padding: 7px 9px; font-size: 13px; }

        .tela-cheia-modal-escuro { background: linear-gradient(160deg, var(--pitch-dark), var(--pitch-mid));
          border: 1px solid var(--pitch-line); border-radius: 14px; width: 100%; max-width: 760px; max-height: 92vh;
          display: flex; flex-direction: column; overflow: hidden; }
        .tela-cheia-topo-escuro { display: flex; align-items: center; justify-content: space-between;
          background: rgba(0,0,0,0.28); padding: 14px 18px; flex-shrink: 0; }
        .tela-cheia-topo-escuro strong { color: var(--chalk); font-size: 14px; }
        .tela-cheia-fechar-escuro { background: rgba(247,245,239,0.1); border: none; color: var(--chalk);
          border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; cursor: pointer; }
        .tela-cheia-fechar-escuro:hover { background: rgba(247,245,239,0.18); }
        .tela-cheia-overlay.dmax { padding: 4px; }
        .tela-cheia-overlay.dmax .tela-cheia-modal-escuro { max-width: none; width: 100%; height: 100%; max-height: 100%; border-radius: 10px; }
        .desempenho-navega { overflow-x: auto; -webkit-overflow-scrolling: touch; touch-action: pan-x pan-y pinch-zoom; }
        .desempenho-zoom-barra { display: flex; align-items: center; gap: 8px; padding: 8px 12px; background: rgba(0,0,0,0.2); flex-shrink: 0; flex-wrap: wrap; }
        .desempenho-zoom-barra button { background: rgba(247,245,239,0.1); border: 1px solid rgba(247,245,239,0.3); color: var(--chalk);
          border-radius: 8px; min-width: 38px; height: 32px; font-size: 18px; font-weight: 800; cursor: pointer; padding: 0 10px; }
        .desempenho-zoom-barra button:last-of-type { font-size: 12px; }
        .desempenho-zoom-barra button:disabled { opacity: 0.4; cursor: default; }
        .desempenho-zoom-barra span { color: var(--chalk); font-weight: 800; min-width: 46px; text-align: center; font-size: 13px; }
        .desempenho-zoom-barra small { color: var(--muted); font-size: 10.5px; }
        .grafico-wrap-cheio { padding: 16px 8px 6px; }
        .legenda-grafico-cheia { padding: 4px 16px 18px; max-height: none; }
        .btn-secundario { display: inline-flex; align-items: center; gap: 6px; background: rgba(247,245,239,0.06);
          border: 1px solid var(--pitch-line); color: var(--chalk); border-radius: 8px; padding: 9px 14px;
          font-size: 12.5px; font-weight: 700; cursor: pointer; }
        .btn-secundario:hover { background: rgba(247,245,239,0.1); }

        .tag-resultado { font-size: 11px; color: var(--floodlight-soft); background: rgba(242,194,48,0.12); border: 1px solid rgba(242,194,48,0.35);
          border-radius: 6px; padding: 4px 8px; align-self: flex-start; font-weight: 700; }
        .resultado-row { display: flex; align-items: center; gap: 8px; padding-top: 4px; border-top: 1px dashed rgba(247,245,239,0.12); }
        .btn-salvar-resultado { background: rgba(242,194,48,0.16); border: 1px solid rgba(242,194,48,0.4); color: var(--floodlight-soft);
          border-radius: 8px; padding: 9px; font-size: 12.5px; font-weight: 700; cursor: pointer; display: flex;
          align-items: center; justify-content: center; gap: 6px; margin-top: 4px; }
        .btn-salvar-resultado:disabled { opacity: 0.6; cursor: default; }

        .liberar-box { background: rgba(247,245,239,0.04); border: 1px solid rgba(247,245,239,0.12); border-radius: 10px;
          padding: 12px; margin-bottom: 18px; }
        .tag-liberado { display: inline-block; font-size: 12px; font-weight: 700; color: #4ADE80; margin-bottom: 8px; }
        .btn-liberar { width: 100%; background: #22C55E; border: none; color: #0A1F16; border-radius: 8px; padding: 11px;
          font-size: 13.5px; font-weight: 800; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; }
        .btn-liberar:disabled { opacity: 0.6; cursor: default; }
        .btn-fechar { width: 100%; background: rgba(225,65,51,0.16); border: 1px solid rgba(225,65,51,0.45); color: #FF8A7D;
          border-radius: 8px; padding: 9px; font-size: 13px; font-weight: 700; cursor: pointer; }
        .btn-fechar:disabled { opacity: 0.6; cursor: default; }
        .liberar-hint { color: var(--muted); font-size: 10.5px; margin: 8px 0 0; line-height: 1.4; }
        .tag-wo { color: #FF3B30; font-weight: 800; font-size: 11.5px; letter-spacing: 0.5px; margin-left: auto; }
        .resultado-label { font-size: 11px; color: var(--muted); flex: 1; }
        .placar-input-mini { width: 36px; padding: 4px 0; font-size: 13px; }
        .btn-mini-salvar { background: rgba(242,194,48,0.18); border: 1px solid rgba(242,194,48,0.4); color: var(--floodlight-soft);
          border-radius: 6px; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; cursor: pointer; flex-shrink: 0; }
        .btn-mini-salvar:disabled { opacity: 0.6; cursor: default; }

        .avatar-vazio, .avatar-mini-vazio { display: flex; align-items: center; justify-content: center; background: rgba(247,245,239,0.08);
          color: var(--muted); border-radius: 50%; flex-shrink: 0; }
        .avatar-vazio { width: 56px; height: 56px; border: 2px solid rgba(247,245,239,0.2); }
        .avatar-mini-vazio { width: 34px; height: 34px; }

        .btn-promover { background: rgba(242,194,48,0.14); border: 1px solid rgba(242,194,48,0.4); color: var(--floodlight-soft);
          border-radius: 7px; padding: 5px 8px; font-size: 10.5px; font-weight: 700; display: flex; align-items: center; gap: 4px;
          cursor: pointer; flex-shrink: 0; }
        .btn-promover:disabled { opacity: 0.6; cursor: default; }

        .confirmar-exclusao { background: rgba(255,90,78,0.1); border: 1px solid rgba(255,90,78,0.35); }
        .confirmar-exclusao .n { color: var(--chalk); font-size: 13.5px; }
        .btn-confirmar-sim { background: #E14133; border: none; color: #fff; border-radius: 7px; padding: 6px 12px;
          font-size: 12px; font-weight: 700; cursor: pointer; flex-shrink: 0; }
        .btn-confirmar-sim:disabled { opacity: 0.6; cursor: default; }
        .btn-confirmar-nao { background: rgba(247,245,239,0.1); border: 1px solid rgba(247,245,239,0.25); color: var(--chalk);
          border-radius: 7px; padding: 6px 12px; font-size: 12px; font-weight: 700; cursor: pointer; flex-shrink: 0; }

        .zona-perigo { margin-top: 22px; padding-top: 16px; border-top: 1px dashed rgba(255,90,78,0.35); }
        .btn-reset { width: 100%; background: rgba(225,65,51,0.14); border: 1px solid rgba(225,65,51,0.45); color: #FF8A7D;
          border-radius: 10px; padding: 12px; font-size: 14px; font-weight: 700; display: flex; align-items: center;
          justify-content: center; gap: 8px; cursor: pointer; }
        .confirmar-reset-box { background: rgba(225,65,51,0.1); border: 1px solid rgba(225,65,51,0.4); border-radius: 10px; padding: 12px; }
        .confirmar-reset-box p { color: var(--chalk); font-size: 13px; line-height: 1.5; margin: 0 0 12px; }
        .confirmar-reset-botoes { display: flex; gap: 10px; }
        .btn-reset-confirmar { flex: 1; background: #E14133; border: none; color: #fff; border-radius: 8px; padding: 10px;
          font-size: 13px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; }
        .btn-reset-confirmar:disabled { opacity: 0.6; cursor: default; }
        .btn-reset-cancelar { flex: 1; background: rgba(247,245,239,0.08); border: 1px solid rgba(247,245,239,0.2); color: var(--chalk);
          border-radius: 8px; padding: 10px; font-size: 13px; font-weight: 700; cursor: pointer; }

        .select-wrap select { flex: 1; background: transparent; border: none; outline: none; color: var(--chalk); padding: 11px 8px;
          font-size: 14px; font-family: 'Inter', sans-serif; appearance: none; }
        .select-wrap select option { background: var(--pitch-dark); color: var(--chalk); }

        .msg-sucesso { display: flex; gap: 6px; align-items: flex-start; background: rgba(74,222,128,0.14); border: 1px solid rgba(74,222,128,0.4);
          color: #4ADE80; font-size: 13.5px; padding: 10px 11px; border-radius: 8px; margin-bottom: 14px; }

        .input-wrap-disabled { opacity: 0.6; }
        .input-wrap-disabled input { cursor: not-allowed; }

        .lista-nao-registrado { opacity: 0.65; }

        .pontuacao-legenda { color: var(--muted); font-size: 10.5px; line-height: 1.5; margin: 0 0 14px; }
        /* ===== padrão de cores único pra pontuação, usado em Pontuação, Classificação e Palpites de Todos ===== */
        .pcor-badge { display: inline-flex; align-items: center; justify-content: center; border-radius: 6px;
          padding: 3px 8px; font-weight: 800; font-size: 13px; line-height: 1.3; }
        .pcor-pts { background: #000000; color: #FFFFFF; }
        .pcor-crav { background: #22C55E; color: #000000; }
        .pcor-x4 { background: #EC4899; color: #000000; }
        .pcor-x3 { background: #F2C230; color: #000000; }
        .pcor-x1 { background: #3B82F6; color: #000000; }
        .pcor-0 { background: #FB923C; color: #000000; }
        .pcor-wo { background: #E11D2E; color: #FFFFFF; }

        .clx-scroll-outer { overflow-x: auto; overflow-y: hidden; -webkit-overflow-scrolling: touch; border-radius: 10px;
          border: 1px solid rgba(247,245,239,0.14); margin-top: 6px; }
        .clx-tabela-wrap { display: flex; min-width: 440px; }
        .clx-lateral { writing-mode: vertical-rl; background: #2554C7; color: #F7F5EF;
          font-weight: 800; font-size: 13px; letter-spacing: 2px; display: flex; align-items: center; justify-content: center;
          padding: 10px 6px; flex-shrink: 0; }
        .clx-conteudo { flex: 1; min-width: 0; background: #F7F5EF; }
        .clx-cabecalho { background: #EDEAE0; border-bottom: 2px solid rgba(0,0,0,0.15); padding: 8px; }
        .clx-cabecalho-topo { text-align: center; margin-bottom: 6px; }
        .clx-titulo-principal { display: block; color: #1a1a1a; font-weight: 800; font-size: 13px; text-transform: uppercase; letter-spacing: 0.3px; }
        .clx-titulo-sub { display: block; color: #444; font-weight: 700; font-size: 11px; margin-top: 2px; }
        .clx-grid-pontuacao { display: grid; grid-template-columns: 120px repeat(7, 34px); column-gap: 4px; align-items: center; }
        .clx-grid-classificacao { display: grid; grid-template-columns: 22px 120px repeat(5, 34px); column-gap: 4px; align-items: center; }
        .clx-colunas-header { padding: 6px 0 4px; font-size: 10.5px; font-weight: 800;
          color: #1a1a1a; text-transform: uppercase; letter-spacing: 0; }
        .clx-h-num { text-align: center; }
        .clx-h-nome { }
        .clx-h-pontos { text-align: center; }
        .clx-h-tipo { text-align: center; }
        .clx-linhas { max-height: 60vh; overflow-y: auto; -webkit-overflow-scrolling: touch; }
        .clx-linha { padding: 6px 8px; font-size: 11.5px; color: #1a1a1a; }
        .clx-linha-par { background: rgba(74,222,128,0.14); }
        .clx-col-num { text-align: center; font-size: 10.5px; font-weight: 800; border-radius: 5px; padding: 2px 0; justify-self: center; width: 22px; }
        .clx-col-nome { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 600; text-align: left; padding-left: 4px; box-sizing: border-box; }
        .clx-col-pontos { text-align: center; }
        .clx-col-num-tipo { text-align: center; }
        .clx-pos-alta { background: #22C55E; color: #fff; }
        .clx-pos-media { background: #F2C230; color: #3a2c00; }
        .clx-pos-baixa { background: #E11D2E; color: #fff; }
        .clx-nome-alta { background: #22C55E; color: #fff; border-radius: 4px; padding: 2px 4px; }
        .clx-nome-baixa { background: #E11D2E; color: #fff; border-radius: 4px; padding: 2px 4px; }

        .grafico-wrap { background: rgba(247,245,239,0.03); border-radius: 12px; padding: 10px 4px 4px; margin-bottom: 14px; }
        .legenda-grafico { display: flex; flex-wrap: wrap; gap: 8px 14px; padding: 2px 4px; }
        .legenda-item { display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--chalk); }
        .legenda-item-clicavel { background: none; border: none; padding: 3px 6px; border-radius: 6px; cursor: pointer;
          transition: opacity 0.15s ease; font-family: inherit; }
        .legenda-item-clicavel:hover { background: rgba(247,245,239,0.08); }
        .legenda-dica { color: var(--muted); font-size: 11px; margin: 2px 0 6px; text-align: center; }

        /* ---------- Hall da Fama ---------- */
        .hall-secao { margin: 18px 0; }
        .hall-titulo { display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 12.5px;
          font-weight: 800; color: var(--chalk); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 10px; }
        .hall-titulo-ouro { color: var(--floodlight); }
        .hall-titulo-rebaixamento { color: #FF8A7D; }
        .hall-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
        .hall-card { background: rgba(247,245,239,0.05); border: 1px solid var(--pitch-line); border-radius: 12px;
          padding: 12px 8px 10px; display: flex; flex-direction: column; align-items: center; gap: 5px; text-align: center; }
        .hall-card-rebaixamento { border-color: rgba(225,29,46,0.4); background: rgba(225,29,46,0.08); }
        .hall-pos-badge { font-size: 11px; font-weight: 800; color: var(--floodlight); }
        .hall-pos-badge-rebaixamento { color: #FF8A7D; }
        .hall-avatar { width: 52px; height: 52px; border-radius: 50%; overflow: hidden; background: rgba(247,245,239,0.1);
          display: flex; align-items: center; justify-content: center; color: var(--muted); flex-shrink: 0; }
        .hall-avatar img { width: 100%; height: 100%; object-fit: cover; }
        .hall-nome { font-size: 12px; font-weight: 700; color: var(--chalk); line-height: 1.25;
          display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .hall-pontos { font-size: 15px; font-weight: 800; color: var(--floodlight); }

        .hall-podio { display: flex; flex-direction: column; align-items: center; gap: 14px; }
        .hall-podio-primeiro { display: flex; flex-direction: column; align-items: center; gap: 4px; }
        .hall-coroa { color: var(--floodlight); filter: drop-shadow(0 2px 3px rgba(0,0,0,0.45)); margin-bottom: -6px; }
        .hall-avatar-grande { width: 92px; height: 92px; border: 3px solid var(--floodlight); box-shadow: 0 0 0 4px rgba(242,194,48,0.15); }
        .hall-podio-primeiro .hall-nome { font-size: 14px; margin-top: 2px; }
        .hall-podio-primeiro .hall-pontos { font-size: 18px; }
        .hall-podio-resto { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; width: 100%; }
        .hall-podio-resto .hall-card { flex: 1 1 90px; max-width: 130px; min-width: 90px; padding: 10px 4px 8px; }
        .hall-podio-resto .hall-avatar { width: 46px; height: 46px; }
        .legenda-dot { width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; }

        .log-empty { color: var(--muted); font-size: 12.5px; text-align: center; padding: 20px 0; }

        .lib-rodada-card { background: rgba(247,245,239,0.04); border: 1px solid rgba(247,245,239,0.12); border-radius: 10px;
          padding: 12px; margin-bottom: 12px; }
        .lib-rodada-topo { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 4px; }
        .lib-rodada-confronto { color: var(--chalk); font-size: 13.5px; font-weight: 700; }
        .lib-rodada-data { color: var(--muted); font-size: 11px; margin-bottom: 10px; }
        .lib-rodada-status { display: flex; align-items: center; gap: 6px; }
        .lib-status-liberado { color: #4ADE80; font-weight: 700; }
        .lib-status-fechado { color: #FF8A7D; font-weight: 700; }
        .lib-rodada-botoes { display: flex; gap: 8px; margin-top: 10px; }
        .lib-rodada-botoes .btn-liberar, .lib-rodada-botoes .btn-fechar { margin: 0; }
        .btn-whatsapp { width: 100%; background: rgba(37,211,102,0.16); border: 1px solid rgba(37,211,102,0.45); color: #25D366;
          border-radius: 8px; padding: 9px; font-size: 12.5px; font-weight: 700; cursor: pointer; display: flex;
          align-items: center; justify-content: center; gap: 6px; margin-top: 8px; }
        .btn-whatsapp:disabled { opacity: 0.6; cursor: default; }
        .whatsapp-box { margin-top: 10px; background: rgba(0,0,0,0.25); border: 1px solid rgba(247,245,239,0.14); border-radius: 8px; padding: 10px; }
        .whatsapp-texto { width: 100%; min-height: 90px; background: transparent; border: none; outline: none; color: var(--chalk);
          font-size: 12px; line-height: 1.5; resize: vertical; font-family: inherit; }
        .whatsapp-acoes { display: flex; gap: 8px; margin-top: 8px; }
        .btn-copiar-mini, .link-whatsapp { flex: 1; text-align: center; text-decoration: none; border-radius: 7px; padding: 9px;
          font-size: 12px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; }
        .btn-copiar-mini { background: rgba(247,245,239,0.08); border: 1px solid rgba(247,245,239,0.2); color: var(--chalk); }
        .link-whatsapp { background: rgba(37,211,102,0.16); border: 1px solid rgba(37,211,102,0.45); color: #25D366; }
        .copiado-tag { color: #4ADE80; font-size: 11px; font-weight: 700; margin-top: 6px; display: block; }

        .backup-section { background: rgba(247,245,239,0.04); border: 1px solid rgba(247,245,239,0.12); border-radius: 10px;
          padding: 14px; margin-bottom: 18px; }
        .backup-section h3 { margin: 0 0 6px; color: var(--floodlight-soft); font-size: 14px; }
        .backup-hint { color: var(--muted); font-size: 11.5px; line-height: 1.5; margin: 0 0 10px; }
        .backup-textarea { width: 100%; min-height: 100px; background: rgba(0,0,0,0.25); border: 1px solid rgba(247,245,239,0.14);
          border-radius: 8px; padding: 10px; color: var(--chalk); font-size: 11.5px; line-height: 1.5; font-family: inherit;
          resize: vertical; outline: none; }
        .backup-textarea::placeholder { color: var(--muted); }
        .backup-textarea:focus { border-color: var(--floodlight); }
        .backup-aviso { display: flex; gap: 6px; align-items: flex-start; color: #FFB4AC; background: rgba(225,65,51,0.12);
          border: 1px solid rgba(225,65,51,0.35); border-radius: 8px; padding: 9px 10px; font-size: 11.5px; margin-bottom: 10px; line-height: 1.4; }

        .rod-scroll-outer { overflow-x: auto; overflow-y: hidden; -webkit-overflow-scrolling: touch; border-radius: 10px;
          border: 1px solid rgba(247,245,239,0.14); margin-top: 6px; }
        .rod-tabela-wrap { display: flex; min-width: 300px; }
        .rod-lateral { writing-mode: vertical-rl; background: #2554C7; color: #F7F5EF;
          font-weight: 800; font-size: 13px; letter-spacing: 2px; display: flex; align-items: center; justify-content: center;
          padding: 10px 6px; flex-shrink: 0; }
        .rod-conteudo { flex: 1; min-width: 0; background: #F7F5EF; }
        .rod-cabecalho { background: #EDEAE0; border-bottom: 2px solid rgba(0,0,0,0.15); padding: 8px 8px 0; }
        .rod-cabecalho-topo { display: flex; justify-content: space-between; align-items: baseline; padding: 0 2px 6px; }
        .rod-rodada-nome { color: #1a1a1a; font-weight: 800; font-size: 13px; }
        .rod-rodada-data { color: #555; font-size: 10.5px; }
        .rod-confronto-final { display: flex; justify-content: space-between; align-items: center; background: rgba(37,84,199,0.1);
          border-radius: 6px; padding: 4px 8px; margin-bottom: 6px; }
        .rod-confronto-nomes { color: #1a1a1a; font-weight: 700; font-size: 11.5px; }
        .rod-confronto-placar { color: #2554C7; font-weight: 800; font-size: 13px; }
        .rod-colunas-header, .rod-linha { display: grid; grid-template-columns: 22px 1fr 80px; column-gap: 4px; align-items: center; }
        .rod-colunas-header { padding: 4px 0; font-size: 10px; font-weight: 800;
          color: #1a1a1a; text-transform: uppercase; letter-spacing: 0.5px; }
        .rod-linhas { max-height: 60vh; overflow-y: auto; -webkit-overflow-scrolling: touch; }
        .rod-linha { padding: 7px 8px; font-size: 12.5px; color: #1a1a1a; }
        .rod-linha-par { background: rgba(74,222,128,0.12); }
        .rod-col-num { text-align: right; color: #666; font-size: 10.5px; }
        .rod-col-nome { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 600; }
        .rod-col-palpite { text-align: center; font-weight: 700; }

        .viz-scroll-outer { overflow-x: auto; overflow-y: hidden; -webkit-overflow-scrolling: touch; border-radius: 10px;
          border: 1px solid rgba(247,245,239,0.14); margin-top: 6px; }
        .viz-tabela-wrap { display: flex; min-width: 460px; }
        .viz-lateral { writing-mode: vertical-rl; background: #2554C7; color: #F7F5EF;
          font-weight: 800; font-size: 13px; letter-spacing: 2px; display: flex; align-items: center; justify-content: center;
          padding: 10px 6px; flex-shrink: 0; }
        .viz-conteudo { flex: 1; min-width: 0; background: #F7F5EF; }
        .viz-cabecalho { background: #EDEAE0; border-bottom: 2px solid rgba(0,0,0,0.15); padding: 8px 8px 0; }
        .viz-cabecalho-topo { display: flex; justify-content: space-between; align-items: baseline; padding: 0 2px 6px; }
        .viz-rodada-nome { color: #1a1a1a; font-weight: 800; font-size: 13px; }
        .viz-rodada-data { color: #555; font-size: 10.5px; }
        .viz-confronto-final { display: flex; justify-content: space-between; align-items: center; background: rgba(37,84,199,0.1);
          border-radius: 6px; padding: 4px 8px; margin-bottom: 6px; }
        .viz-confronto-nomes { color: #1a1a1a; font-weight: 700; font-size: 11.5px; }
        .viz-confronto-placar { color: #2554C7; font-weight: 800; font-size: 13px; }
        .viz-colunas-header, .viz-linha { display: grid; grid-template-columns: 22px 110px 62px 30px 36px; column-gap: 4px; align-items: center; }
        .viz-colunas-header { padding: 4px 0; font-size: 10px; font-weight: 800;
          color: #1a1a1a; text-transform: uppercase; letter-spacing: 0.5px; }
        .viz-linhas { max-height: 60vh; overflow-y: auto; -webkit-overflow-scrolling: touch; }
        .viz-linha { padding: 7px 8px; font-size: 12px; color: #1a1a1a; }
        .viz-linha-par { background: rgba(74,222,128,0.12); }
        .viz-col-num { text-align: right; color: #666; font-size: 10.5px; }
        .viz-col-nome { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 600; }
        .viz-col-palpite { text-align: center; font-weight: 700; }
        .viz-palpite-wo { color: #E11D2E; font-weight: 800; font-size: 10.5px; }
        .viz-col-pts { text-align: center; }
        .viz-col-acum { text-align: right; font-weight: 700; color: #1a1a1a; }
        .btn-tela-cheia { width: 100%; background: rgba(242,194,48,0.15); border: 1px solid rgba(242,194,48,0.45); color: var(--floodlight);
          border-radius: 8px; padding: 9px; font-size: 12.5px; font-weight: 700; cursor: pointer; display: flex;
          align-items: center; justify-content: center; gap: 6px; margin-top: 10px; }

        .tela-cheia-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.75); z-index: 999;
          display: flex; align-items: center; justify-content: center; padding: 16px; box-sizing: border-box; }
        .tela-cheia-modal { background: #F7F5EF; border-radius: 14px; width: 100%; max-width: 640px; max-height: 92vh;
          display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 20px 60px rgba(0,0,0,0.6); }
        .tela-cheia-topo { display: flex; align-items: center; justify-content: space-between; background: #EDEAE0;
          padding: 10px 14px; border-bottom: 2px solid rgba(0,0,0,0.15); flex-shrink: 0; }
        .tela-cheia-topo strong { color: #1a1a1a; font-size: 14px; }
        .tela-cheia-fechar { background: rgba(0,0,0,0.08); border: none; color: #1a1a1a; border-radius: 50%;
          width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; cursor: pointer; flex-shrink: 0; }
        .tela-cheia-fechar:hover { background: rgba(0,0,0,0.15); }
        .tela-cheia-scroll { overflow: auto; -webkit-overflow-scrolling: touch; flex: 1; min-height: 0; }
        .tela-cheia-scroll .viz-tabela-wrap, .tela-cheia-scroll .clx-tabela-wrap, .tela-cheia-scroll .rod-tabela-wrap { min-width: unset; width: max-content; }
        .tela-cheia-scroll .viz-linhas, .tela-cheia-scroll .clx-linhas, .tela-cheia-scroll .rod-linhas { max-height: none; overflow: visible; }

        .aviso-armazenamento { display: flex; gap: 10px; align-items: flex-start; background: rgba(242,194,48,0.1);
          border: 1px solid rgba(242,194,48,0.4); border-radius: 10px; padding: 12px; margin-bottom: 14px; color: var(--chalk); }
        .aviso-armazenamento svg { flex-shrink: 0; color: var(--floodlight); margin-top: 1px; }
        .aviso-armazenamento strong { font-size: 12.5px; color: var(--floodlight-soft); }
        .aviso-armazenamento p { margin: 4px 0 8px; font-size: 11.5px; line-height: 1.5; color: var(--muted); }
        .btn-aviso-exportar { background: rgba(242,194,48,0.18); border: 1px solid rgba(242,194,48,0.5); color: var(--floodlight);
          border-radius: 7px; padding: 8px 12px; font-size: 12px; font-weight: 700; cursor: pointer; display: inline-flex;
          align-items: center; gap: 6px; }
      `}</style>

      <div className="phone-frame">
        {ehVisitante && screen !== "login" && (
          <div className="faixa-visitante">
            <div>👀 MODO VISITANTE — dados de exemplo, só para olhar</div>
            {visAviso ? <div className="fv-aviso">Isso só funciona para quem tem cadastro. Cadastre-se para participar! 🐉</div> : null}
            <div className="fv-linha">
              <button className="fv-cad" onClick={() => handleSairVisitante(true)}>QUERO ME CADASTRAR</button>
              <button className="fv-sair" onClick={() => handleSairVisitante(false)}>SAIR</button>
            </div>
          </div>
        )}
        <div className="field-lines" />

        {screen !== "splash" && screen !== "login" && (
          <div className="topbar">
            <p className="brand-mini">BOLÃO DO DRAGÃO</p>
            <p className="brand-versao">VERSÃO ON LINE</p>
          </div>
        )}

        {screen === "splash" && (
          <div className="screen splash" onClick={() => setScreen("login")}>
            <div className="splash-img-wrap">
              <img className="splash-img" src={DRAGAO_IMG} alt="Bolão do Dragão" />
            </div>
            <div className="splash-centro">
              <img className="splash-escudo" src={ESCUDO_ATLETICO} alt="Atlético Clube Goianiense" />
              <p className="splash-frase">APP DE PALPITES DE PLACARES DOS JOGOS<br />DO ATLÉTICO CLUBE GOIANIENSE</p>
            </div>
            <div className="splash-foot">
              <div className="bar"><div className="bar-fill" /></div>
              <div className="hint">toque para entrar em campo…</div>
            </div>
          </div>
        )}

        {screen === "login" && (
          <div className="screen tela-login">
            <div className="login-logo-wrap">
              <img className="login-logo" src={DRAGAO_IMG} alt="Bolão do Dragão" />
            </div>
            <h2 className="title login-titulo">Entrar</h2>
            {loginSucessoMsg && <div className="msg-sucesso"><Check size={15} />{loginSucessoMsg}</div>}
            {loginMsg && <div className="msg-error"><AlertCircle size={15} />{loginMsg}</div>}
            <div>
              <div className="field">
                <label><UserIcon size={12} /> Nome do jogador</label>
                <div className="input-wrap">
                  <UserIcon size={16} />
                  <input value={loginContato} onChange={(e) => setLoginContato(e.target.value)} placeholder="Seu nome de jogador"
                    autoComplete="off" name="login-nome-bolao" />
                </div>
              </div>
              <div className="field">
                <label><Lock size={12} /> Senha</label>
                <div className="input-wrap">
                  <Lock size={16} />
                  <input type={mostrarSenhaLogin ? "text" : "password"} value={loginSenha} onChange={(e) => setLoginSenha(e.target.value)} placeholder="Sua senha"
                    autoComplete="new-password" name="login-senha-bolao" />
                  <button type="button" className="btn-olho" onClick={() => setMostrarSenhaLogin((v) => !v)} tabIndex={-1}>
                    {mostrarSenhaLogin ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <button className="btn-primary" type="button" onClick={handleLogin} disabled={loadingLogin}>
                {loadingLogin ? <><Loader2 size={16} className="spin" /> ENTRANDO…</> : <>ENTRAR <ArrowRight size={16} /></>}
              </button>
            </div>
            <button className="link-btn" onClick={() => { limparCadastro(); setScreen("cadastro"); }}>
              Ainda não tem cadastro? Cadastre-se aqui
            </button>
          </div>
        )}

        {screen === "resultadoFinal" && currentUser && (() => {
          const top = resFinal.linhas.slice(0, 10);
          const serieDe = (id) => resFinal.series.find((x) => x.participanteId === id);
          const spark = (id) => {
            const v = (serieDe(id) || { valores: [] }).valores;
            if (v.length < 2) return null;
            const max = Math.max(...v, 1);
            const pts = v.map((val, i) => `${(i / (v.length - 1)) * 76 + 2},${26 - (val / max) * 22}`).join(" ");
            return <svg width="80" height="28" viewBox="0 0 80 28" aria-label="Evolução da pontuação"><polyline points={pts} fill="none" stroke="#F2C230" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" /></svg>;
          };
          const chips = (l) => (
            <div className="rf-chips">
              <span className="rf-chip c-crav">CRAV {l.cravadas}</span><span className="rf-chip c-x4">X4 {l.quatro}</span>
              <span className="rf-chip c-x3">X3 {l.tres}</span><span className="rf-chip c-x1">X1 {l.um}</span>
              <span className="rf-chip c-x0">X0 {l.zero}</span><span className="rf-chip c-wo">WO {l.wo}</span>
            </div>
          );
          const destaque = (l, pos) => (
            <div className={`rf-destaque ${pos === 1 ? "rf-campeao" : "rf-vice"}`}>
              <div className="rf-destaque-topo">
                <Icone3D tipo={pos === 1 ? "campeao" : "hall"} size={pos === 1 ? 64 : 52} />
                <div className="rf-rotulo">{pos === 1 ? "CAMPEÃO" : "VICE-CAMPEÃO"}</div>
              </div>
              {l.foto_url && <img className="rf-foto" src={l.foto_url} alt={l.nome} />}
              <div className="rf-nome">{l.nome}</div>
              <div className="rf-pontos">{l.pontos}<small> pts</small></div>
              {chips(l)}
              <div className="rf-spark">{spark(l.id)}</div>
            </div>
          );
          return (
            <div className="screen">
              <button className="btn-voltar" onClick={() => setScreen("menu")}><ArrowLeft size={16} /> VOLTAR</button>
              <h2 className="title">{compFinalizada ? "Resultado Final" : "Classificação (parcial)"}</h2>
              <p className="pontuacao-legenda" style={{ marginTop: -8 }}>
                <strong>{compNome}</strong>{compFinalizada ? " — competição finalizada." : " — a competição ainda não foi finalizada."}
              </p>
              {loadingResFinal && <div className="log-empty"><Loader2 size={14} className="spin" /> Calculando…</div>}
              {!loadingResFinal && top.length === 0 && <div className="log-empty">Ainda não há participantes pontuando.</div>}
              {top[0] && destaque(top[0], 1)}
              {top[1] && destaque(top[1], 2)}
              {top.length > 2 && <div className="section-label" style={{ marginTop: 14 }}>Do 3º ao {top.length}º colocado</div>}
              <div className="list">
                {top.slice(2).map((l, i) => (
                  <div className="rf-linha" key={l.id}>
                    <div className="rf-pos">{i + 3}º</div>
                    <div className="rf-meio">
                      <div className="rf-linha-nome">{l.nome}</div>
                      {chips(l)}
                    </div>
                    <div className="rf-direita">
                      <div className="rf-linha-pontos">{l.pontos}<small> pts</small></div>
                      {spark(l.id)}
                    </div>
                  </div>
                ))}
              </div>
              <p className="legenda-dica">Os números CRAV, X4, X3, X1, X0 e WO mostram quantos jogos cada um fez em cada faixa de pontuação. A linha dourada é a evolução da pontuação rodada a rodada.</p>
            </div>
          );
        })()}

        {screen === "pdfIndividual" && currentUser && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen("menu")}><ArrowLeft size={16} /> VOLTAR</button>
            <h2 className="title">Gerar PDF por Participante</h2>
            <p className="pontuacao-legenda" style={{ marginTop: -8 }}>
              {currentUser.is_admin ? "" : "Você gera somente o seu próprio PDF. "}Cria a ficha individual de <strong>{compNome}</strong>: pontuação, comparação com os demais, Hall da Fama, liderança, últimos colocados,
              placares e times mais palpitados e o jogo a jogo.
            </p>
            {pdfIndMsg && <div className="msg-sucesso"><Check size={15} />{pdfIndMsg}</div>}
            {pdfIndErro && <div className="msg-error"><AlertCircle size={15} />{pdfIndErro}</div>}
            <div className="field">
              <label><Users size={12} /> Participante</label>
              <div className="input-wrap select-wrap">
                <select value={currentUser.is_admin ? pdfIndId : currentUser.id} onChange={(e) => setPdfIndId(e.target.value)} disabled={!currentUser.is_admin}>
                  {[...usersComp].filter((u) => currentUser.is_admin || u.id === currentUser.id).sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")).map((u) => (
                    <option key={u.id} value={u.id}>{u.nome}{u.id === currentUser.id ? " (eu)" : ""}</option>
                  ))}
                </select>
              </div>
            </div>
            <button className="btn-primary" onClick={() => gerarPdfIndividual(currentUser.is_admin ? pdfIndId : currentUser.id)} disabled={pdfIndOcupado}>
              {pdfIndOcupado ? <><Loader2 size={16} className="spin" /> GERANDO PDF…</> : <><Download size={16} /> GERAR PDF INDIVIDUAL</>}
            </button>
            <p className="pontuacao-legenda" style={{ marginTop: 12 }}>Palpites POSTAR IN-BOX de jogos que ainda não começaram não entram na análise.</p>
          </div>
        )}

        {screen === "exportarPdf" && currentUser && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen("menu")}><ArrowLeft size={16} /> VOLTAR</button>
            <h2 className="title">GERAR PDF DO BOLÃO</h2>
            <p className="pontuacao-legenda" style={{ marginTop: -8 }}>Cria um arquivo PDF com as informações de <strong>{compNome}</strong> (somente desta competição) para guardar ou enviar aos participantes.</p>
            {!ehDono && !compFinalizada ? (
              <div className="msg-error"><AlertCircle size={15} />O PDF do bolão fica disponível depois que o Administrador encerrar a competição.</div>
            ) : (
              <>
                {pdfMsg && <div className="msg-sucesso"><Check size={15} />{pdfMsg}</div>}
                {pdfErro && <div className="msg-error"><AlertCircle size={15} />{pdfErro}</div>}
                <div className="pdf-opcoes">
                  <label><input type="checkbox" checked={pdfOpcoesEstado.classificacao} onChange={(e) => setPdfOpcoes((o) => ({ ...o, classificacao: e.target.checked }))} />
                    <span><strong>{compFinalizada ? "Classificação final" : "Classificação"}</strong><small>Pontos, cravadas e faixas de cada participante{compFinalizada ? ", com campeão e vice" : ""}</small></span></label>
                  <label><input type="checkbox" checked={pdfOpcoesEstado.jogos} onChange={(e) => setPdfOpcoes((o) => ({ ...o, jogos: e.target.checked }))} />
                    <span><strong>Jogos e resultados</strong><small>Todas as rodadas e fases, com data, hora e placar</small></span></label>
                  <label><input type="checkbox" checked={pdfOpcoesEstado.palpites} onChange={(e) => setPdfOpcoes((o) => ({ ...o, palpites: e.target.checked }))} />
                    <span><strong>Palpites de todos, rodada a rodada</strong><small>Palpite, pontos e acumulado de cada participante (pode ter várias páginas)</small></span></label>
                </div>
                <button className="btn-primary" onClick={() => gerarPdfCompeticao()} disabled={pdfOcupado}>
                  {pdfOcupado ? <><Loader2 size={16} className="spin" /> GERANDO PDF…</> : <><Download size={16} /> GERAR PDF</>}
                </button>
              </>
            )}
          </div>
        )}

        {screen === "finalizarCompeticao" && currentUser && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen("menu")}><ArrowLeft size={16} /> VOLTAR</button>
            <h2 className="title">Finalizar Competição</h2>
            {!currentUser.is_admin ? (
              <div className="msg-error"><AlertCircle size={15} />Só o Administrador acessa essa tela.</div>
            ) : (
              <>
                {jogoErro && <div className="msg-error"><AlertCircle size={15} />{jogoErro}</div>}
                <div className="playoff-box">
                  <strong><Trophy size={13} /> Encerramento da competição</strong>
                  {compFinalizada ? (
                    <>
                      <p className="playoff-final">★ Competição FINALIZADA — a Classificação atual é a CLASSIFICAÇÃO FINAL. Novos jogos e palpites estão bloqueados.</p>
                      {compAtiva && compAtiva.finalizada_por && (
                        <p className="finalizada-por">
                          Finalizada por <strong>{compAtiva.finalizada_por.nome || "—"}</strong>
                          {compAtiva.finalizada_por.id !== idDono ? " (Membro da Comissão)" : " (Administrador)"}
                          {compAtiva.finalizada_em ? ` em ${new Date(compAtiva.finalizada_em).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}` : ""}
                        </p>
                      )}
                      {ehDono ? (
                        <button type="button" className="btn-confirmar-nao" onClick={() => handleFinalizarCompeticao(false)}>
                          {compAtiva && compAtiva.finalizada_por && compAtiva.finalizada_por.id !== idDono ? "REVERTER finalização (reabrir competição)" : "Reabrir competição"}
                        </button>
                      ) : (
                        <p className="finalizada-por">Somente o Administrador pode reabrir a competição.</p>
                      )}
                    </>
                  ) : confirmarFinalizar ? (
                    <>
                      <p>Finalizar a competição agora? A Classificação atual vira a <strong>CLASSIFICAÇÃO FINAL</strong>.</p>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button type="button" className="btn-confirmar-sim" onClick={() => handleFinalizarCompeticao(true)}>Sim, finalizar</button>
                        <button type="button" className="btn-confirmar-nao" onClick={() => setConfirmarFinalizar(false)}>Não</button>
                      </div>
                    </>
                  ) : (
                    <>
                      <p>Se o time não se classificou ou saiu da disputa, finalize aqui: a Classificação atual fica como CLASSIFICAÇÃO FINAL.</p>
                      <button type="button" className="btn-limpar-palpite" style={{ marginTop: 0 }} onClick={() => setConfirmarFinalizar(true)}>FINALIZAR COMPETIÇÃO</button>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {screen === "recados" && currentUser && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen(compAtivaId ? "menu" : "competicoesHome")}><ArrowLeft size={16} /> VOLTAR</button>
            <div className="resenha-topo">
              <Icone3D tipo="recados" size={52} />
              <h2 className="title" style={{ margin: 0 }}>RECADOS E AVALIAÇÃO</h2>
            </div>
            <p className="pontuacao-legenda">Conte o que achou do app e deixe seu recado. Ele aparece para todos depois que o Administrador aprovar.</p>

            <div className="recado-media">
              {notasRecados.length > 0
                ? (<><span className="recado-estrelas">{estrelasTxt(Math.round(mediaRecados))}</span><strong>{mediaRecados.toFixed(1).replace(".", ",")}</strong> <small>({notasRecados.length} {notasRecados.length === 1 ? "avaliação" : "avaliações"})</small></>)
                : <small>Ainda sem avaliações.</small>}
            </div>

            <form className="recado-form" onSubmit={handleEnviarRecado}>
              <div className="recado-nota" role="radiogroup" aria-label="Sua nota">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button type="button" key={n} className={`recado-estrela ${n <= recadoNota ? "on" : ""}`}
                    aria-label={`${n} estrela${n > 1 ? "s" : ""}`} onClick={() => setRecadoNota(recadoNota === n ? 0 : n)}>★</button>
                ))}
              </div>
              <textarea className="recado-texto" value={recadoTexto} maxLength={400} rows={3}
                placeholder="Escreva seu recado (opcional se der nota)" onChange={(e) => setRecadoTexto(e.target.value)} />
              {recadoErro && <div className="msg-error"><AlertCircle size={15} />{recadoErro}</div>}
              {recadoMsg && <div className="msg-sucesso">{recadoMsg}</div>}
              <button type="submit" className="btn-liberar-mini" disabled={recadoOcupado}>{recadoOcupado ? "Enviando..." : "ENVIAR"}</button>
            </form>

            {currentUser.is_admin && recadosPendLista.length > 0 && (
              <>
                <h3 className="recado-sub">Aguardando aprovação ({recadosPendLista.length})</h3>
                {recadosPendLista.map((r) => (
                  <div className="list-item recado-item" key={r.id}>
                    <div className="recado-cab"><strong>{String(r.autor || "").toUpperCase()}</strong>{r.nota ? <span className="recado-estrelas">{estrelasTxt(r.nota)}</span> : null}</div>
                    {r.texto && <div className="recado-corpo">{r.texto}</div>}
                    <div className="recado-acoes">
                      <button type="button" className="btn-confirmar-sim" onClick={() => handleModerarRecado(r.id, "aprovar")}>Aprovar</button>
                      <button type="button" className="btn-confirmar-nao" onClick={() => handleModerarRecado(r.id, "recusar")}>Recusar</button>
                    </div>
                  </div>
                ))}
              </>
            )}

            {!currentUser.is_admin && recadosMeus.length > 0 && (
              <>
                <h3 className="recado-sub">Seus recados em análise</h3>
                {recadosMeus.map((r) => (
                  <div className="list-item recado-item" key={r.id}>
                    <div className="recado-cab"><small>Aguardando aprovação</small>{r.nota ? <span className="recado-estrelas">{estrelasTxt(r.nota)}</span> : null}</div>
                    {r.texto && <div className="recado-corpo">{r.texto}</div>}
                  </div>
                ))}
              </>
            )}

            <h3 className="recado-sub">Recados da galera</h3>
            {recadosAprovados.length === 0 && <div className="log-empty">Nenhum recado publicado ainda.</div>}
            {recadosAprovados.map((r) => (
              <div className="list-item recado-item" key={r.id}>
                <div className="recado-cab"><strong>{String(r.autor || "").toUpperCase()}</strong>{r.nota ? <span className="recado-estrelas">{estrelasTxt(r.nota)}</span> : null}</div>
                {r.texto && <div className="recado-corpo">{r.texto}</div>}
                <div className="recado-acoes">
                  <small>{formatarHoraChat(r.ts)}</small>
                  {currentUser.is_admin && <button type="button" className="chat-apagar" title="Excluir" onClick={() => handleModerarRecado(r.id, "excluir")}><Trash2 size={13} /></button>}
                </div>
              </div>
            ))}
          </div>
        )}

        {screen === "resenha" && currentUser && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen(compAtivaId ? "menu" : "competicoesHome")}><ArrowLeft size={16} /> VOLTAR</button>
            <div className="resenha-topo">
              {resenhaEscudo ? <img className="resenha-escudo" src={resenhaEscudo} alt="Escudo" /> : <Icone3D tipo="times" size={52} />}
              <h2 className="title" style={{ margin: 0 }}>RESENHA DO BOLÃO</h2>
            </div>
            {currentUser.is_admin && (
              <div className="resenha-admin">
                <label className="btn-liberar-mini comp-logo-btn">
                  Trocar escudo
                  <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleEscolherEscudoResenha} />
                </label>
                {resenhaEscudoCustom && <button type="button" className="btn-confirmar-nao" onClick={handleRemoverEscudoResenha}>Voltar ao padrão</button>}
              </div>
            )}
            <p className="pontuacao-legenda">Bate-papo de todos os participantes do app. Respeite a galera e bom jogo!</p>
            {chatErro && <div className="msg-error"><AlertCircle size={15} />{chatErro}</div>}

            <div className="chat-lista">
              {chatMsgs.length === 0 && <div className="log-empty">Nenhuma mensagem ainda. Seja o primeiro a puxar a resenha!</div>}
              {chatMsgs.map((m) => {
                const minha = m.autorId === currentUser.id;
                const conta = users.find((u) => u.id === m.autorId);
                const podeApagar = currentUser.is_admin || minha;
                return (
                  <div className={`chat-linha ${minha ? "minha" : ""}`} key={m.id}>
                    {!minha && (conta && conta.foto_url ? <img className="chat-avatar" src={conta.foto_url} alt={m.autor} /> : <Icone3D tipo="pessoa" size={26} />)}
                    <div className="chat-balao">
                      {!minha && <div className="chat-autor">{String(m.autor || "").toUpperCase()}</div>}
                      <div className="chat-texto">{m.texto}</div>
                      <div className="chat-meta">
                        <span>{formatarHoraChat(m.ts)}</span>
                        {podeApagar && <button type="button" className="chat-apagar" title="Apagar mensagem" onClick={() => handleExcluirMensagem(m.id)}><Trash2 size={11} /></button>}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={chatFimRef} />
            </div>

            <form className="chat-form" onSubmit={handleEnviarMensagem}>
              <input type="text" value={chatTexto} onChange={(e) => setChatTexto(e.target.value)} maxLength={CHAT_MAX_CARACTERES}
                placeholder="Escreva sua mensagem…" autoComplete="off" />
              <button type="submit" className="chat-enviar" disabled={chatEnviando || !chatTexto.trim()}>
                {chatEnviando ? <Loader2 size={16} className="spin" /> : <>ENVIAR</>}
              </button>
            </form>
          </div>
        )}

        {screen === "trocarSenha" && currentUser && (
          <div className="screen tela-login">
            <div className="login-logo-wrap"><img className="login-logo" src={DRAGAO_IMG} alt="Bolão do Dragão" /></div>
            <h2 className="title login-titulo">Crie sua nova senha</h2>
            <p className="pontuacao-legenda">Olá, <strong>{currentUser.nome}</strong>! O Administrador redefiniu o seu acesso. Cadastre agora uma nova senha — ela será a sua senha daqui para frente.</p>
            {novaSenhaObrigErro && <div className="msg-error"><AlertCircle size={15} />{novaSenhaObrigErro}</div>}
            <form onSubmit={handleTrocarSenhaObrigatoria}>
              <div className="field">
                <label><Lock size={12} /> Nova senha</label>
                <div className="input-wrap"><Lock size={16} />
                  <input type="password" value={novaSenhaObrig} onChange={(e) => setNovaSenhaObrig(e.target.value)} placeholder="Mínimo 4 caracteres" autoComplete="new-password" />
                </div>
              </div>
              <div className="field">
                <label><Lock size={12} /> Repita a nova senha</label>
                <div className="input-wrap"><Lock size={16} />
                  <input type="password" value={novaSenhaObrigConf} onChange={(e) => setNovaSenhaObrigConf(e.target.value)} placeholder="Repita a senha" autoComplete="new-password" />
                </div>
              </div>
              <button className="btn-primary" type="submit" disabled={novaSenhaObrigOcupado}>
                {novaSenhaObrigOcupado ? <><Loader2 size={16} className="spin" /> SALVANDO…</> : <><Save size={16} /> SALVAR NOVA SENHA</>}
              </button>
            </form>
          </div>
        )}

        {screen === "cadastro" && (
          <div className="screen">
            <h2 className="title">Cadastro do jogador</h2>
            {cadastroErro && <div className="msg-error"><AlertCircle size={15} />{cadastroErro}</div>}
            <div>
              <div className="foto-row">
                <div className="foto-circle">{foto ? <img src={foto} alt="Prévia" /> : <Icone3D tipo="camera" size={54} />}</div>
                <button type="button" className="foto-btn" onClick={() => fileInputRef.current && fileInputRef.current.click()}>
                  <Camera size={14} /> {foto ? "Trocar foto" : "Adicionar foto (opcional)"}
                </button>
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFoto} style={{ display: "none" }} />
              </div>
              <div className="field">
                <label><UserIcon size={12} /> Nome do jogador (login — não pode ser alterado) · máx. 15 letras</label>
                <div className="input-wrap"><UserIcon size={16} /><input value={nome} maxLength={15} onChange={(e) => setNome(e.target.value.slice(0, 15))} placeholder="Seu nome (até 15 letras)" /></div>
              </div>
              <div className="field">
                <label><Phone size={12} /> Celular (obrigatório)</label>
                <div className="input-wrap"><Phone size={16} /><input value={celular} onChange={(e) => setCelular(formatarCelular(e.target.value))} placeholder="(00) 00000-0000" /></div>
              </div>
              <div className="field">
                <label><Mail size={12} /> E-mail (opcional)</label>
                <div className="input-wrap"><Mail size={16} /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@exemplo.com" /></div>
              </div>
              <div className="field">
                <label><Lock size={12} /> Senha</label>
                <div className="input-wrap">
                  <Lock size={16} />
                  <input type={mostrarSenhaCadastro ? "text" : "password"} value={senha} onChange={(e) => setSenha(e.target.value)} placeholder="Crie uma senha" />
                  <button type="button" className="btn-olho" onClick={() => setMostrarSenhaCadastro((v) => !v)} tabIndex={-1}>
                    {mostrarSenhaCadastro ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div className="field">
                <label><Lock size={12} /> Confirmar senha</label>
                <div className="input-wrap">
                  <Lock size={16} />
                  <input type={mostrarConfirmarSenhaCadastro ? "text" : "password"} value={confirmarSenha} onChange={(e) => setConfirmarSenha(e.target.value)} placeholder="Repita a senha" />
                  <button type="button" className="btn-olho" onClick={() => setMostrarConfirmarSenhaCadastro((v) => !v)} tabIndex={-1}>
                    {mostrarConfirmarSenhaCadastro ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <button className="btn-primary" type="button" onClick={handleCadastro} disabled={loadingCadastro}>
                {loadingCadastro ? <><Loader2 size={16} className="spin" /> ENVIANDO…</> : <><Check size={16} /> CADASTRAR</>}
              </button>
            </div>
            <button className="link-btn" onClick={() => setScreen("login")}>Já tem cadastro? Entrar</button>
          </div>
        )}

        {screen === "menu" && currentUser && (
          <div className="screen">
            <div className="profile-card">
              {currentUser.foto_url ? (
                <img className="avatar" src={currentUser.foto_url} alt={currentUser.nome} />
              ) : (
                <div className="avatar avatar-vazio avatar-3d"><Icone3D tipo="pessoa" size={54} /></div>
              )}
              <div>
                <div className="profile-name">{currentUser.nome}</div>
                <span className={`badge ${currentUser.is_admin ? "badge-admin" : "badge-jogador"}`}>
                  {currentUser.is_admin ? <Shield size={11} /> : <Trophy size={11} />}
                  {papelRotulo}
                </span>
              </div>
            </div>

            <div className="comp-barra">
              <div className="comp-barra-centro">
                <small>Competição</small>
                {compAtiva && compAtiva.logo ? renderLogoComp(compAtiva, 72) : <Icone3D tipo="comps" size={64} />}
                <strong>{compNome}{compFinalizada && <span className="tag-encerrado">BOLÃO ENCERRADO</span>}</strong>
              </div>
              <button className="comp-trocar" onClick={irParaCompeticoes}>Trocar</button>
            </div>

            {compFinalizada && pdfMsg && <div className="msg-sucesso"><Check size={15} />{pdfMsg}</div>}
            {compFinalizada && pdfErro && <div className="msg-error"><AlertCircle size={15} />{pdfErro}</div>}
            <div className="section-label">Menu principal</div>

            <div className="menu-grade">
              <button className="menu-tile" onClick={() => setScreen("perfil")}>
                <span className="menu-tile-icon"><Icone3D tipo="grupo" /></span>
                <strong>Participantes</strong>
                <small>Veja quem já entrou</small>
              </button>
              {currentUser.is_admin && !(compFinalizada && !ehDono) && (
                <button className="menu-tile" onClick={() => setScreen("aprovarParticipantes")}>
                  {usersPendentes.length > 0 && (
                    <span className="badge-pendente">{usersPendentes.length}</span>
                  )}
                  <span className="menu-tile-icon"><Icone3D tipo="aprovar" /></span>
                  <strong>Aprovar Participantes</strong>
                  <small>
                    {usersPendentes.length > 0
                      ? `${usersPendentes.length} aguardando`
                      : "Nenhum pedido pendente"}
                  </small>
                </button>
              )}
              <button className="menu-tile" onClick={() => setScreen("times")}>
                <span className="menu-tile-icon"><Icone3D tipo="times" /></span>
                <strong>Times</strong>
                <small>{currentUser.is_admin ? "Cadastre os escudos" : "Veja os times"}</small>
              </button>
              <button className="menu-tile" onClick={() => setScreen("jogos")}>
                <span className="menu-tile-icon"><Icone3D tipo="jogos" /></span>
                <strong>Jogos</strong>
                <small>{currentUser.is_admin ? "Cadastre as rodadas" : "Veja a tabela"}</small>
              </button>
              <button className="menu-tile" onClick={() => { setParticipanteAlvoId(""); setScreen("palpitesHub"); }}>
                <span className="menu-tile-icon"><Icone3D tipo="palpites" /></span>
                <strong>Palpites</strong>
                <small>Aposte e veja os palpites de todos</small>
              </button>
              <button className="menu-tile" onClick={() => setScreen("pontuacao")}>
                <span className="menu-tile-icon"><Icone3D tipo="pontuacao" /></span>
                <strong>Pontuação</strong>
                <small>Por participante</small>
              </button>
              <button className="menu-tile" onClick={() => setScreen("classificacaoLista")}>
                <span className="menu-tile-icon"><Icone3D tipo="classificacao" /></span>
                <strong>Classificação</strong>
                <small>Total por tipo de acerto</small>
              </button>
              <button className="menu-tile" onClick={() => setScreen("desempenho")}>
                <span className="menu-tile-icon"><Icone3D tipo="desempenho" /></span>
                <strong>Desempenho</strong>
                <small>Gráfico desde a 1ª rodada</small>
              </button>
              <button className="menu-tile" onClick={() => setScreen("hallDaFama")}>
                <span className="menu-tile-icon"><Icone3D tipo="hall" /></span>
                <strong>Hall da Fama</strong>
                <small>Melhores, rodada e rebaixamento</small>
              </button>
              <button className="menu-tile" onClick={abrirEdicaoPerfil}>
                <span className="menu-tile-icon"><Icone3D tipo="perfil" /></span>
                <strong>Meu Perfil</strong>
                <small>Dados, senha e foto</small>
              </button>
              {currentUser.is_admin && (
                <button className="menu-tile" onClick={() => { setCompErro(""); setCompMsg(""); setScreen("competicoesAdmin"); }}>
                  <span className="menu-tile-icon"><Icone3D tipo="comps" /></span>
                  <strong>Competições</strong>
                  <small>Crie e gerencie campeonatos</small>
                </button>
              )}
              {currentUser.is_admin && !(compFinalizada && !ehDono) && (
                <button className="menu-tile" onClick={() => setScreen("liberarPalpites")}>
                  <span className="menu-tile-icon"><Icone3D tipo="liberar" /></span>
                  <strong>Liberar Palpites</strong>
                  <small>Libere rodadas</small>
                </button>
              )}
              {currentUser.is_admin && !(compFinalizada && !ehDono) && (
                <button className="menu-tile" onClick={() => setScreen("postarResultado")}>
                  <span className="menu-tile-icon"><Icone3D tipo="resultado" /></span>
                  <strong>Postar Resultado</strong>
                  <small>Placar final de cada rodada</small>
                </button>
              )}
              {currentUser.is_admin && !(compFinalizada && !ehDono) && compAtiva && (
                <button className="menu-tile" onClick={() => { setCompErro(""); setCompMsg(""); setCompRenomearNome(compAtiva.nome); setCompRenomearLogo(undefined); setCompRenomearLink(compAtiva.link || ""); setScreen("compEditar"); }}>
                  <span className="menu-tile-icon"><Icone3D tipo="web" /></span>
                  <strong>Editar / Link</strong>
                  <small>Nome, logo e link da classificação</small>
                </button>
              )}
              {compAtiva && compAtiva.link && (
                <button className="menu-tile" onClick={() => window.open(compAtiva.link, "_blank", "noopener,noreferrer")}>
                  <span className="menu-tile-icon"><Icone3D tipo="web" /></span>
                  <strong>Link da Classificação</strong>
                  <small>{compNome} · fora do app</small>
                </button>
              )}
              {compFinalizada && (
                <button className="menu-tile" onClick={() => setScreen("resultadoFinal")}>
                  <span className="menu-tile-icon"><Icone3D tipo="campeao" /></span>
                  <strong>Resultado Final</strong>
                  <small>Campeão, vice e os 10 primeiros</small>
                </button>
              )}
              <button className={`menu-tile ${compFinalizada || ehDono ? "" : "menu-tile-inativo"}`} onClick={() => { if (!compFinalizada && !ehDono) return; setPdfErro(""); setPdfMsg(""); setScreen("exportarPdf"); }}>
                <span className="menu-tile-icon"><Icone3D tipo="pdf" /></span>
                <strong>GERAR PDF DO BOLÃO</strong>
                <small>{compNome}</small>
              </button>
              <button className="menu-tile" onClick={() => { setPdfIndErro(""); setPdfIndMsg(""); setPdfIndId(currentUser.id); setScreen("pdfIndividual"); }}>
                <span className="menu-tile-icon"><Icone3D tipo="pdf" /></span>
                <strong>Gerar PDF por Participante</strong>
                <small>Ficha e análise individual</small>
              </button>
              {currentUser.is_admin && (
                <button className="menu-tile" onClick={() => { setJogoErro(""); setConfirmarFinalizar(false); setScreen("finalizarCompeticao"); }}>
                  <span className="menu-tile-icon"><Icone3D tipo="finalizar" /></span>
                  <strong>Finalizar Competição</strong>
                  <small>{compFinalizada ? (ehDono ? "Finalizada — reverter/reabrir" : "Finalizada") : "Encerrar e fixar a classificação"}</small>
                </button>
              )}
              {ehDono && (
                <button className="menu-tile" onClick={() => setScreen("backup")}>
                  <span className="menu-tile-icon"><Icone3D tipo="backup" /></span>
                  <strong>Exportar / Importar</strong>
                  <small>Mova os dados entre links</small>
                </button>
              )}
            </div>

            <button className="btn-logout" onClick={handleLogout}><LogOut size={15} /> Sair</button>

            {ehDono && (
              <div className="zona-perigo">
                <div className="section-label">Zona de perigo (Admin)</div>
                {resetErro && <div className="msg-error"><AlertCircle size={15} />{resetErro}</div>}
                {!confirmarReset ? (
                  <button className="btn-reset" onClick={() => setConfirmarReset(true)}>
                    <Trash2 size={15} /> Resetar tudo (zerar app)
                  </button>
                ) : (
                  <div className="confirmar-reset-box">
                    <p>
                      Tem certeza? Isso apaga <strong>todos</strong> os participantes (inclusive você), todas as competições
                      com seus jogos e palpites. Não tem como desfazer.
                    </p>
                    {competicoes.some((c) => c.finalizada) && (
                      <>
                        <p>
                          <strong>ATENÇÃO:</strong> estas competições encerradas serão apagadas junto, com a classificação final:{" "}
                          <strong>{competicoes.filter((c) => c.finalizada).map((c) => c.nome).join(", ")}</strong>.
                          Antes, gere o <strong>PDF do Bolão</strong> de cada uma e faça o <strong>Exportar</strong> (backup).
                        </p>
                        <div className="field">
                          <label>Para confirmar, digite ZERAR</label>
                          <div className="input-wrap"><input value={resetTexto} onChange={(e) => setResetTexto(e.target.value)} placeholder="ZERAR" /></div>
                        </div>
                      </>
                    )}
                    <div className="confirmar-reset-botoes">
                      <button className="btn-reset-confirmar" onClick={handleResetGeral} disabled={loadingReset || (competicoes.some((c) => c.finalizada) && resetTexto.trim().toUpperCase() !== "ZERAR")}>
                        {loadingReset ? <><Loader2 size={14} className="spin" /> Zerando…</> : "Sim, zerar tudo"}
                      </button>
                      <button className="btn-reset-cancelar" onClick={() => { setConfirmarReset(false); setResetTexto(""); }}>Cancelar</button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {ehDono && (
              <div className="aviso-armazenamento">
                <AlertCircle size={16} />
                <div>
                  <strong>Antes de pedir uma correção ou atualização pro Claude</strong>
                  <p>
                    O armazenamento só funciona no link <strong>publicado</strong> — durante testes no preview do
                    chat, nada é salvo de verdade. E editar o código pode gerar uma versão nova, com os dados
                    zerados. Pra não perder nada, <strong>exporte os dados agora</strong> e importe de novo depois
                    que a correção for publicada.
                  </p>
                  <button className="btn-aviso-exportar" onClick={() => setScreen("backup")}>
                    <Database size={13} /> Ir pra Exportar / Importar
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {screen === "perfil" && currentUser && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen("menu")}><ArrowLeft size={16} /> VOLTAR</button>
            <h2 className="title">Participantes</h2>

            <div className="profile-card">
              {currentUser.foto_url ? (
                <img className="avatar" src={currentUser.foto_url} alt={currentUser.nome} />
              ) : (
                <div className="avatar avatar-vazio avatar-3d"><Icone3D tipo="pessoa" size={54} /></div>
              )}
              <div>
                <div className="profile-name">{currentUser.nome}</div>
                <span className={`badge ${currentUser.is_admin ? "badge-admin" : "badge-jogador"}`}>
                  {currentUser.is_admin ? <Shield size={11} /> : <Trophy size={11} />}
                  {papelRotulo}
                </span>
              </div>
            </div>

            {promoverMsg && <div className="msg-sucesso"><Check size={15} />{promoverMsg}</div>}
            {promoverErro && <div className="msg-error"><AlertCircle size={15} />{promoverErro}</div>}
            {excluirErro && <div className="msg-error"><AlertCircle size={15} />{excluirErro}</div>}

            <div className="section-label">
              Participantes ({usersComp.length}/50) {loadingLista && <Loader2 size={12} className="spin" />}
            </div>
            <div className="list">
              {[...usersComp].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")).map((u) =>
                senhaResetId === u.id ? (
                  <div className="list-item senha-reset" key={u.id}>
                    <span className="n">Senha provisória para <strong>{u.nome}</strong></span>
                    <input className="comp-renomear-input" type="text" value={senhaResetValor} maxLength={30} placeholder="Ex.: 1234"
                      onChange={(e) => setSenhaResetValor(e.target.value)} autoComplete="off" />
                    <button className="btn-liberar-mini" onClick={() => handleRedefinirSenha(u.id, u.nome)} disabled={senhaResetOcupado}>
                      {senhaResetOcupado ? <Loader2 size={12} className="spin" /> : <><Check size={12} /> Salvar</>}
                    </button>
                    <button className="btn-confirmar-nao" onClick={() => setSenhaResetId(null)}>Cancelar</button>
                  </div>
                ) : confirmarExclusaoId === u.id ? (
                  <div className="list-item confirmar-exclusao" key={u.id}>
                    <span className="n">Excluir <strong>{u.nome}</strong> de <strong>{compNome}</strong>? Os palpites dele(a) nesta competição serão apagados. Outras competições não são afetadas.</span>
                    <button className="btn-confirmar-sim" onClick={() => handleExcluirParticipante(u.id)} disabled={excluindoId === u.id}>
                      {excluindoId === u.id ? <Loader2 size={12} className="spin" /> : "Sim"}
                    </button>
                    <button className="btn-confirmar-nao" onClick={() => setConfirmarExclusaoId(null)}>Não</button>
                  </div>
                ) : (
                  <div className="list-item part-item" key={u.id}>
                    <div className="part-linha1">
                      {u.foto_url ? <img src={u.foto_url} alt={u.nome} /> : <div className="avatar-mini-vazio avatar-3d"><Icone3D tipo="pessoa" size={34} /></div>}
                      <span className="n">{u.nome}</span>
                      <span className={`tag-papel ${u.is_admin ? "" : "tag-papel-comum"}`}>
                        {u.is_admin ? <Shield size={11} /> : <Trophy size={11} />} {u.id === idDono ? "Administrador" : u.is_admin ? "Membro da Comissão" : "Participante"}
                      </span>
                    </div>
                    {currentUser.is_admin && (u.id !== idDono) && (
                      <div className="part-linha2">
                        {u.id !== currentUser.id && (
                          <button className="btn-promover" title="Definir senha provisória" onClick={() => { setSenhaResetId(u.id); setSenhaResetValor(""); setPromoverErro(""); setPromoverMsg(""); }}>
                            <Lock size={11} /> Senha
                          </button>
                        )}
                        {!u.is_admin && (
                          <button className="btn-promover" onClick={() => handlePromoverAdmin(u.id, u.nome)} disabled={promovendoId === u.id}>
                            {promovendoId === u.id ? <Loader2 size={12} className="spin" /> : <><Shield size={11} /> Promover a Comissão</>}
                          </button>
                        )}
                        {u.is_admin && (ehDono || u.id === currentUser.id) && (
                          <button className="btn-promover" onClick={() => handleSairDaComissao(u.id, u.nome)} disabled={promovendoId === u.id}>
                            {promovendoId === u.id ? <Loader2 size={12} className="spin" /> : <><LogOut size={11} /> {u.id === currentUser.id ? "Sair da Comissão" : "Tirar da Comissão"}</>}
                          </button>
                        )}
                        {u.id !== currentUser.id && (
                          <button className="jogo-del" title="Excluir da competição" onClick={() => setConfirmarExclusaoId(u.id)}>
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {screen === "aprovarParticipantes" && currentUser && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen("menu")}><ArrowLeft size={16} /> VOLTAR</button>
            <h2 className="title">Participantes — {compNome}</h2>
            <p className="pontuacao-legenda">
              Aqui você escolhe <strong>quem participa de {compNome}</strong>. Quem pedir entrada aparece em
              “Aguardando aprovação”; você também pode adicionar qualquer pessoa já cadastrada.
            </p>

            {!currentUser.is_admin ? (
              <div className="msg-error"><AlertCircle size={15} />Só o Administrador acessa essa tela.</div>
            ) : (
              <>
                {excluirErro && <div className="msg-error"><AlertCircle size={15} />{excluirErro}</div>}

                <div className="tipo-jogo-seletor">
                  <button type="button" className={abaAprovar === "participantes" ? "ativo" : ""} onClick={() => setAbaAprovar("participantes")}>
                    Participantes ({usersComp.length})
                  </button>
                  <button type="button" className={abaAprovar === "aguardando" ? "ativo" : ""} onClick={() => setAbaAprovar("aguardando")}>
                    Aguardando ({usersPendentes.length})
                  </button>
                  <button type="button" className={abaAprovar === "adicionar" ? "ativo" : ""} onClick={() => setAbaAprovar("adicionar")}>
                    Adicionar ({usersForaDaComp.length})
                  </button>
                </div>

                <button type="button" className="btn-confirmar-nao" style={{ marginBottom: 10 }} onClick={atualizarListasAprovacao}>
                  ↻ Atualizar lista
                </button>

                {abaAprovar === "aguardando" && (<>
                <div className="section-label">Aguardando aprovação ({usersPendentes.length})</div>
                <div className="list">
                  {usersPendentes.length === 0 && (
                    <div className="log-empty">Nenhum pedido aguardando aprovação no momento.</div>
                  )}
                  {usersPendentes.map((u) =>
                    confirmarRecusaId === u.id ? (
                      <div className="list-item confirmar-exclusao" key={u.id}>
                        <span className="n">Recusar o pedido de <strong>{u.nome}</strong>?</span>
                        <button className="btn-confirmar-sim" onClick={() => handleRecusarParticipante(u.id)} disabled={recusandoId === u.id}>
                          {recusandoId === u.id ? <Loader2 size={12} className="spin" /> : "Sim"}
                        </button>
                        <button className="btn-confirmar-nao" onClick={() => setConfirmarRecusaId(null)}>Não</button>
                      </div>
                    ) : (
                      <div className="list-item" key={u.id}>
                        {u.foto_url ? <img src={u.foto_url} alt={u.nome} /> : <div className="avatar-mini-vazio avatar-3d"><Icone3D tipo="pessoa" size={34} /></div>}
                        <span className="n">{u.nome}</span>
                        <button className="btn-liberar-mini" onClick={() => handleAprovarParticipante(u.id)} disabled={aprovandoId === u.id}>
                          {aprovandoId === u.id ? <Loader2 size={12} className="spin" /> : <><Check size={12} /> Aprovar</>}
                        </button>
                        <button className="jogo-del" title="Recusar pedido" onClick={() => setConfirmarRecusaId(u.id)}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    )
                  )}
                </div>
                </>)}

                {abaAprovar === "adicionar" && (<>
                <div className="section-label">Adicionar quem já tem cadastro ({usersForaDaComp.length})</div>
                <div className="list">
                  {usersForaDaComp.length === 0 && (
                    <div className="log-empty">Todos os cadastrados já estão nesta competição ou aguardando.</div>
                  )}
                  {[...usersForaDaComp].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")).map((u) => (
                    <div className="list-item" key={u.id}>
                      {u.foto_url ? <img src={u.foto_url} alt={u.nome} /> : <div className="avatar-mini-vazio avatar-3d"><Icone3D tipo="pessoa" size={34} /></div>}
                      <span className="n">{u.nome}</span>
                      <button className="btn-liberar-mini" onClick={() => handleAprovarParticipante(u.id)} disabled={aprovandoId === u.id}>
                        {aprovandoId === u.id ? <Loader2 size={12} className="spin" /> : <><Check size={12} /> Adicionar</>}
                      </button>
                    </div>
                  ))}
                </div>

                </>)}

                {abaAprovar === "participantes" && (<>
                <div className="section-label" style={{ marginTop: 6 }}>Participantes de {compNome} ({usersComp.length})</div>
                <div className="list">
                  {[...usersComp].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")).map((u) => (
                    <div className="list-item senha-reset" key={u.id}>
                      {u.foto_url ? <img src={u.foto_url} alt={u.nome} /> : <div className="avatar-mini-vazio avatar-3d"><Icone3D tipo="pessoa" size={34} /></div>}
                      <span className="n">{u.nome}</span>
                      {u.is_admin && <Shield size={13} color="#F2C230" />}
                      {u.id !== currentUser.id && u.id !== idDono && (confirmarRemoverMembroId === u.id ? (
                        <>
                          <span className="confirm-txt">Tirar de {compNome}?</span>
                          <button className="btn-confirmar-sim" disabled={membroOcupadoId === u.id}
                            onClick={async () => { await handleRemoverMembro(u.id); setConfirmarRemoverMembroId(null); }}>
                            {membroOcupadoId === u.id ? <Loader2 size={12} className="spin" /> : "Sim"}
                          </button>
                          <button className="btn-confirmar-nao" onClick={() => setConfirmarRemoverMembroId(null)}>Não</button>
                        </>
                      ) : (
                        <button className="jogo-del" title="Tirar desta competição" onClick={() => setConfirmarRemoverMembroId(u.id)}>
                          <X size={14} />
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
                </>)}
              </>
            )}
          </div>
        )}

        {screen === "competicoesHome" && currentUser && (
          <div className="screen">
            <div className="profile-card">
              {currentUser.foto_url ? (
                <img className="avatar" src={currentUser.foto_url} alt={currentUser.nome} />
              ) : (
                <div className="avatar avatar-vazio avatar-3d"><Icone3D tipo="pessoa" size={54} /></div>
              )}
              <div>
                <div className="profile-name">{currentUser.nome}</div>
                <span className={`badge ${currentUser.is_admin ? "badge-admin" : "badge-jogador"}`}>
                  {currentUser.is_admin ? <Shield size={11} /> : <Trophy size={11} />}
                  {papelRotulo}
                </span>
                <div className="perfil-mini">
                  {currentUser.celular ? <span>📱 {formatarCelular(currentUser.celular)}</span> : null}
                  {currentUser.email ? <span>✉️ {currentUser.email}</span> : null}
                </div>
              </div>
            </div>
            <button className="btn-resenha" onClick={abrirEdicaoPerfil}>
              <Icone3D tipo="pessoa" size={52} />
              <span className="comp-btn-nome">MEU PERFIL<small className="comp-sub" style={{ display: "block" }}>foto ou ícone, celular, e-mail e senha — valem para todas as competições</small></span>
            </button>

            {!currentUser.is_admin && (<>
              <h2 className="title">Competições</h2>
              <p className="pontuacao-legenda">Escolha o campeonato em que você quer entrar. Se ainda não participa, é só pedir — o Administrador libera.</p>
            </>)}

            {compMsg && <div className="msg-sucesso"><Check size={15} />{compMsg}</div>}
            {compErro && <div className="msg-error"><AlertCircle size={15} />{compErro}</div>}

            {!currentUser.is_admin && (<div className="comp-lista-botoes">
              {competicoes.length === 0 && <div className="log-empty">Nenhuma competição cadastrada ainda.</div>}
              {competicoes.map((c) => {
                const st = c.membros ? c.membros[currentUser.id] : undefined;
                const rotuloSt = st === "aprovado" ? "Você participa — toque para entrar" : (compSituacao(c) === "encerrada" && !st) ? "Competição encerrada" : (compSituacao(c) === "nao_aberta" && !st) ? "Ainda não aberta" : st === "pendente" ? "Pedido aguardando aprovação" : "Toque para pedir participação";
                return (
                  <div className="comp-item-part" key={c.id}>
                    <button className="btn-resenha comp-btn" onClick={() => handleClicarCompeticao(c)} disabled={compOcupadaId === c.id}>
                      {compOcupadaId === c.id ? <Loader2 size={26} className="spin" /> : (c.logo ? renderLogoComp(c, 44) : <Icone3D tipo="comps" size={44} />)}
                      <span className="comp-btn-nome">
                        {c.nome}{c.finalizada && <span className="tag-encerrado">BOLÃO ENCERRADO</span>}{compSituacao(c) === "nao_aberta" && <span className="tag-encerrado">AINDA NÃO ABERTA</span>}
                        <small className="comp-sub">{rotuloSt}</small>
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>)}

            {compPerguntaId && (() => {
              const cp = competicoes.find((x) => x.id === compPerguntaId);
              if (!cp) return null;
              return (
                <div className="tela-cheia-overlay" onClick={() => setCompPerguntaId(null)}>
                  <div className="comp-pergunta" onClick={(e) => e.stopPropagation()}>
                    {cp.logo ? renderLogoComp(cp, 64) : <Icone3D tipo="comps" size={64} />}
                    <h3>{cp.nome}</h3>
                    <p>Você ainda não participa desta competição.<br />Quer pedir para participar?</p>
                    <div className="comp-pergunta-botoes">
                      <button className="btn-confirmar-sim" onClick={() => { setCompPerguntaId(null); handleSolicitarEntrada(cp.id); }}>SIM</button>
                      <button className="btn-confirmar-nao" onClick={() => setCompPerguntaId(null)}>NÃO</button>
                    </div>
                  </div>
                </div>
              );
            })()}

            {currentUser.is_admin && (
              <button className="btn-resenha" onClick={() => { setCompErro(""); setCompMsg(""); setScreen("competicoesAdmin"); }}>
                <Icone3D tipo="comps" size={52} />
                <span>COMPETIÇÕES</span>
              </button>
            )}
            {currentUser.is_admin && (
              <button className="btn-resenha" onClick={() => { setPbMsg(""); setPbBusca(""); setPbAba("ativos"); setScreen("participantesBolao"); }}>
                <Icone3D tipo="pessoa" size={52} />
                <span>PARTICIPANTES DO BOLÃO</span>
                {users.filter((u) => u.aprovado === false && !u.excluido).length > 0 && <span className="badge-nova">{users.filter((u) => u.aprovado === false && !u.excluido).length}</span>}
              </button>
            )}

            <button className="btn-resenha" onClick={abrirResenha}>
              <Icone3D tipo="resenha" size={52} img={resenhaEscudo} />
              <span>RESENHA DO BOLÃO</span>
              {chatNaoLidas > 0 && <span className="badge-nova">{chatNaoLidas > 99 ? "99+" : chatNaoLidas}</span>}
            </button>

            <button className="btn-resenha" onClick={() => { setRecadoErro(""); setRecadoMsg(""); setScreen("recados"); }}>
              <Icone3D tipo="recados" size={52} />
              <span>RECADOS E AVALIAÇÃO</span>
              {currentUser.is_admin && recadosPendentes > 0 && <span className="badge-nova">{recadosPendentes}</span>}
            </button>
            <button className="btn-logout" onClick={handleLogout}><LogOut size={15} /> Sair</button>
          </div>
        )}

        {screen === "participantesBolao" && currentUser && (() => {
          const donoId = idDoDono(users);
          const pendentes = users.filter((u) => u.aprovado === false && !u.excluido);
          const termo = pbBusca.trim().toUpperCase();
          const nAtivos = users.filter((u) => u.aprovado !== false && !u.excluido).length;
          const nExcluidos = users.filter((u) => u.excluido).length;
          const aba = pbAba === "excluidos" && ehDono ? "excluidos" : "ativos";
          const todos = users
            .filter((u) => u.aprovado !== false && (aba === "excluidos" ? !!u.excluido : !u.excluido))
            .filter((u) => !termo || String(u.nome).toUpperCase().includes(termo))
            .slice().sort((x, y) => String(x.nome).localeCompare(String(y.nome), "pt-BR"));
          return (
            <div className="screen">
              <button className="btn-voltar" onClick={() => setScreen("competicoesHome")}><ArrowLeft size={16} /> VOLTAR</button>
              <h2 className="title">Participantes do Bolão</h2>
              {!currentUser.is_admin ? (
                <div className="msg-error"><AlertCircle size={15} />Só o Administrador ou a Comissão acessa essa tela.</div>
              ) : (
                <>
                  <p className="pontuacao-legenda">Todas as pessoas com cadastro aprovado em algum momento, de qualquer competição.</p>
                  {pbMsg && <div className="msg-sucesso"><Check size={15} />{pbMsg}</div>}

                  <div className="tipo-jogo-seletor">
                    <button type="button" className={aba === "ativos" ? "ativo" : ""} onClick={() => setPbAba("ativos")}>
                      Ativos ({nAtivos})
                    </button>
                    <button type="button" className={aba === "excluidos" ? "ativo" : ""} onClick={() => { if (ehDono) setPbAba("excluidos"); else setPbMsg("A lista de excluídos só pode ser aberta pelo Administrador."); }}>
                      {ehDono ? "" : "🔒 "}Excluídos ({nExcluidos})
                    </button>
                  </div>

                  {aba === "ativos" && (<>
                  <div className="section-label">Cadastros aguardando aprovação ({pendentes.length})</div>
                  <div className="list">
                    {pendentes.length === 0 && <div className="log-empty">Nenhum cadastro novo aguardando.</div>}
                    {pendentes.map((u) => (
                      <div className="list-item pb-item" key={u.id}>
                        {u.foto_url ? <img src={u.foto_url} alt={u.nome} /> : <div className="avatar-mini-vazio avatar-3d"><Icone3D tipo="pessoa" size={34} /></div>}
                        <span className="n">{u.nome}<small className="pb-sub">{u.celular || "sem celular"}{u.email ? ` · ${u.email}` : ""}</small></span>
                        <button className="btn-liberar-mini" onClick={() => handleAprovarCadastro(u)} disabled={pbOcupadoId === u.id}>
                          {pbOcupadoId === u.id ? <Loader2 size={12} className="spin" /> : "Aprovar"}
                        </button>
                        <button className="btn-confirmar-nao" onClick={() => handleRecusarCadastro(u)} disabled={pbOcupadoId === u.id}>Recusar</button>
                      </div>
                    ))}
                  </div>

                  </>)}
                  <div className="section-label">{aba === "excluidos" ? `Participantes excluídos (${nExcluidos})` : `Participantes ativos (${nAtivos})`}</div>
                  {aba === "excluidos" && <p className="pontuacao-legenda" style={{ marginTop: 0 }}>Pessoas que saíram do Bolão. O nome continua nas competições encerradas, que não são alteradas.</p>}
                  <div className="input-wrap" style={{ marginBottom: 10 }}>
                    <input value={pbBusca} onChange={(e) => setPbBusca(e.target.value)} placeholder="Buscar pelo nome…" />
                  </div>
                  <div className="list">
                    {todos.length === 0 && <div className="log-empty">{aba === "excluidos" ? "Nenhum participante excluído." : "Nenhum participante encontrado."}</div>}
                    {todos.map((u) => {
                      const comps = competicoes.filter((c) => c.membros && c.membros[u.id] === "aprovado").map((c) => c.nome + (c.finalizada ? " (encerrada)" : ""));
                      const papel = u.id === donoId ? "Administrador" : u.is_admin ? "Comissão" : "Jogador";
                      return (
                        pbExcluirId === u.id ? (
                          <div className="list-item confirmar-exclusao pb-item" key={u.id} style={{ flexWrap: "wrap" }}>
                            <span className="n">
                              Excluir <strong>{u.nome}</strong> do Bolão?
                              <small className="pb-sub">
                                {competicoes.some((c) => !c.finalizada && c.membros && c.membros[u.id]) ? "Sai das competições abertas (" + competicoes.filter((c) => !c.finalizada && c.membros && c.membros[u.id]).map((c) => c.nome).join(", ") + ") e os palpites dela(e) nelas são apagados. " : ""}
                                {competicoes.some((c) => c.finalizada && c.membros && c.membros[u.id]) ? "Nas competições ENCERRADAS (" + competicoes.filter((c) => c.finalizada && c.membros && c.membros[u.id]).map((c) => c.nome).join(", ") + ") o nome e os pontos continuam intactos. " : ""}
                                O acesso (senha, celular, e-mail) é apagado.
                              </small>
                            </span>
                            <button className="btn-confirmar-sim" onClick={() => handleExcluirDoBolao(u)} disabled={pbOcupadoId === u.id}>
                              {pbOcupadoId === u.id ? <Loader2 size={12} className="spin" /> : "Sim, excluir"}
                            </button>
                            <button className="btn-confirmar-nao" onClick={() => setPbExcluirId(null)}>Não</button>
                          </div>
                        ) : (
                        <div className="list-item pb-item" key={u.id} style={u.excluido ? { opacity: 0.6 } : undefined}>
                          {u.foto_url ? <img src={u.foto_url} alt={u.nome} /> : <div className="avatar-mini-vazio avatar-3d"><Icone3D tipo="pessoa" size={34} /></div>}
                          <span className="n">
                            {u.nome} <span className={`badge ${u.is_admin ? "badge-admin" : "badge-jogador"}`}>{papel}</span>
                            {u.excluido && <span className="tag-encerrado">CADASTRO EXCLUÍDO</span>}
                            <small className="pb-sub">{u.excluido ? (u.excluido_em ? "Excluído em " + new Date(u.excluido_em).toLocaleDateString("pt-BR") : "Saiu do app") : (u.celular || "sem celular") + (u.email ? ` · ${u.email}` : "")}</small>
                            <small className="pb-sub">{comps.length ? "Competições: " + comps.join(", ") : "Nenhuma competição no momento"}</small>
                            {u.criado_em && <small className="pb-sub">Cadastro em {new Date(u.criado_em).toLocaleDateString("pt-BR")}</small>}
                          </span>
                          {ehDono && u.id !== donoId && !u.excluido && (
                            <button className="jogo-del" title="Excluir participante" onClick={() => { setPbMsg(""); setPbExcluirId(u.id); }}><Trash2 size={14} /></button>
                          )}
                        </div>
                        )
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          );
        })()}

        {screen === "competicoesAdmin" && currentUser && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => (compAtivaId ? setScreen("menu") : setScreen("competicoesHome"))}><ArrowLeft size={16} /> VOLTAR</button>
            <h2 className="title">Competições</h2>

            {!currentUser.is_admin ? (
              <div className="msg-error"><AlertCircle size={15} />Só o Administrador acessa essa tela.</div>
            ) : (
              <>
                {compMsg && <div className="msg-sucesso"><Check size={15} />{compMsg}</div>}
                {compErro && <div className="msg-error"><AlertCircle size={15} />{compErro}</div>}

                <p className="pontuacao-legenda" style={{ marginTop: 0 }}>
                  🟢 {competicoes.filter((c) => compSituacao(c) === "aberta").length} aberta(s) · 🟡 {competicoes.filter((c) => compSituacao(c) === "nao_aberta").length} ainda não aberta(s) · 🔴 {competicoes.filter((c) => compSituacao(c) === "encerrada").length} encerrada(s)
                </p>
                {[["aberta", "🟢 ABERTAS AGORA", "Aceitam pedidos de participação e inclusão pelo Administrador/Comissão."], ["nao_aberta", "🟡 AINDA NÃO ABERTAS", "Participantes ainda não podem pedir entrada."], ["encerrada", "🔴 ENCERRADAS", "Somente consulta — a lista de participantes não pode ser alterada."]].map(([sit, tituloSit, subSit]) => {
                const listaSit = competicoes.filter((c) => compSituacao(c) === sit);
                return (
                <div key={sit}>
                <div className="section-label">{tituloSit} ({listaSit.length})</div>
                <p className="pontuacao-legenda" style={{ marginTop: 0 }}>{subSit}</p>
                <div className="comp-lista-botoes comp-lista-livre">
                  {listaSit.length === 0 && <div className="log-empty">Nenhuma competição aqui.</div>}
                  {listaSit.map((c) => {
                    const qtd = Object.values(c.membros || {}).filter((v) => v === "aprovado").length;
                    const pend = Object.values(c.membros || {}).filter((v) => v === "pendente").length;
                    if (compExcluirId === c.id) {
                      return (
                        <div className="list-item confirmar-exclusao" key={c.id}>
                          <span className="n">Excluir <strong>{c.nome}</strong> com todos os jogos e palpites?</span>
                          <button className="btn-confirmar-sim" onClick={() => handleExcluirCompeticao(c.id)} disabled={compOcupadaId === c.id}>
                            {compOcupadaId === c.id ? <Loader2 size={12} className="spin" /> : "Sim"}
                          </button>
                          <button className="btn-confirmar-nao" onClick={() => setCompExcluirId(null)}>Não</button>
                        </div>
                      );
                    }
                    return (
                      <div className="comp-bloco" key={c.id}>
                        <button className="btn-resenha comp-btn" onClick={() => entrarNaCompeticao(c.id)} disabled={compOcupadaId === c.id}>
                          {compOcupadaId === c.id ? <Loader2 size={26} className="spin" /> : (c.logo ? renderLogoComp(c, 38) : <Icone3D tipo="comps" size={38} />)}
                          <span className="comp-btn-nome">
                            {c.nome}{c.finalizada && <span className="tag-encerrado">BOLÃO ENCERRADO</span>}{compSituacao(c) === "nao_aberta" && <span className="tag-encerrado">AINDA NÃO ABERTA</span>}
                            <small className="comp-sub">{qtd}/{MAX_PARTICIPANTES} participante(s){pend > 0 ? ` · ${pend} aguardando` : ""}{c.link ? " · 🌐 link da classificação cadastrado" : " · sem link da classificação"}</small>
                          </span>
                        </button>
                        <div className="comp-acoes">
                          {!c.finalizada && (
                            <button type="button" className="btn-liberar-mini" onClick={() => incluirParticipantes(c)} disabled={compOcupadaId === c.id}>
                              + Incluir
                            </button>
                          )}
                          {!c.finalizada && (
                            <button type="button" className="btn-liberar-mini" onClick={() => handleSituacaoComp(c)} disabled={compOcupadaId === c.id}>
                              {compSituacao(c) === "aberta" ? "Fechar" : "Abrir"}
                            </button>
                          )}
                          {ehDono && c.id !== COMP_LEGADA_ID && (
                            <button className="jogo-del" title="Excluir competição" onClick={() => setCompExcluirId(c.id)}>
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
                </div>
                );
                })}
                {ehDono && (
                  <button className="btn-resenha comp-criar-btn" onClick={() => setCompCriarAberto((v) => !v)}>
                    <Icone3D tipo="comps" size={44} />
                    <span>{compCriarAberto ? "FECHAR" : "CRIAR COMPETIÇÃO"}</span>
                  </button>
                )}
                {ehDono ? (compCriarAberto && <form onSubmit={handleCriarCompeticao}>
                  <div className="field">
                    <label><Trophy size={12} /> Nome da nova competição</label>
                    <div className="input-wrap">
                      <input type="text" placeholder="Ex.: Brasileirão Série B 2027" value={compNomeForm}
                        onChange={(e) => setCompNomeForm(e.target.value)} maxLength={60} />
                    </div>
                  </div>
                  <div className="field">
                    <label><Camera size={12} /> Logo oficial (opcional)</label>
                    <div className="comp-logo-linha">
                      {compLogoForm ? <img className="comp-logo-prev" src={compLogoForm} alt="Logo" /> : <Icone3D tipo="comps" size={44} />}
                      <label className="btn-liberar-mini comp-logo-btn">
                        {compLogoForm ? "Trocar imagem" : "Escolher imagem"}
                        <input type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => handleEscolherLogo(e, "novo")} />
                      </label>
                      {compLogoForm && <button type="button" className="btn-confirmar-nao" onClick={() => setCompLogoForm(null)}>Remover</button>}
                    </div>
                  </div>
                  <label className="comp-aberta-check">
                    <input type="checkbox" checked={compAbertaForm} onChange={(e) => setCompAbertaForm(e.target.checked)} />
                    <span>Já criar <strong>ABERTA</strong> para os participantes pedirem entrada (desmarque para criar como "ainda não aberta")</span>
                  </label>
                  <button className="btn-primary" type="submit" disabled={loadingComp}>
                    {loadingComp ? <><Loader2 size={16} className="spin" /> CRIANDO…</> : <><Save size={16} /> CRIAR COMPETIÇÃO</>}
                  </button>
                </form>) : (
                  <p className="pontuacao-legenda">Criar e excluir competições é permitido apenas ao Administrador.</p>
                )}

              </>
            )}
          </div>
        )}

        {screen === "compEditar" && currentUser && compAtiva && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen("menu")}><ArrowLeft size={16} /> VOLTAR</button>
            <h2 className="title">Editar Competição</h2>
            {compMsg && <div className="msg-sucesso"><Check size={15} />{compMsg}</div>}
            {compErro && <div className="msg-error"><AlertCircle size={15} />{compErro}</div>}
            {!currentUser.is_admin ? (
              <div className="msg-error"><AlertCircle size={15} />Só o Administrador ou a Comissão acessa essa tela.</div>
            ) : (
                        <div className="comp-edicao-card" >
                          <div className="comp-edicao-titulo">Editando competição</div>

                          <div className="comp-edicao-campo">
                            <label>Nome da competição</label>
                            <input className="comp-renomear-input" value={compRenomearNome} maxLength={60}
                              onChange={(e) => setCompRenomearNome(e.target.value)} />
                          </div>

                          <div className="comp-edicao-campo">
                            <label>Logo</label>
                            <div className="comp-logo-linha">
                              {(() => { const lg = compRenomearLogo === undefined ? compAtiva.logo : compRenomearLogo; return lg ? <img className="comp-logo-prev" src={lg} alt="Logo" /> : <Icone3D tipo="comps" size={44} />; })()}
                              <label className="btn-liberar-mini comp-logo-btn">
                                Trocar imagem
                                <input type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => handleEscolherLogo(e, "editar")} />
                              </label>
                              {(compRenomearLogo === undefined ? compAtiva.logo : compRenomearLogo) && (
                                <button type="button" className="btn-confirmar-nao" onClick={() => setCompRenomearLogo(null)}>Tirar logo</button>
                              )}
                            </div>
                          </div>

                          <div className="comp-edicao-campo comp-edicao-link">
                            <label><Icone3D tipo="web" size={22} /> Link da Classificação de {compRenomearNome || compAtiva.nome}</label>
                            <input className="comp-renomear-input" value={compRenomearLink} maxLength={300} inputMode="url"
                              placeholder="Cole aqui o endereço do site (ex.: www.meusite.com/classificacao)" onChange={(e) => setCompRenomearLink(e.target.value)} />
                            <small>Os participantes ganham um botão que abre esse site fora do app. Deixe em branco para não mostrar o botão.</small>
                            {compRenomearLink.trim() && (
                              <button type="button" className="btn-liberar-mini" onClick={() => window.open(/^https?:\/\//i.test(compRenomearLink.trim()) ? compRenomearLink.trim() : "https://" + compRenomearLink.trim(), "_blank", "noopener,noreferrer")}>
                                Testar link
                              </button>
                            )}
                          </div>

                          <div className="comp-edicao-botoes">
                            <button className="btn-confirmar-sim" onClick={() => handleRenomearCompeticao(compAtiva.id)} disabled={compOcupadaId === compAtiva.id}>
                              {compOcupadaId === compAtiva.id ? <Loader2 size={12} className="spin" /> : <><Check size={12} /> Salvar</>}
                            </button>
                            <button className="btn-confirmar-nao" onClick={() => setScreen("menu")}>Cancelar</button>
                          </div>
                        </div>
            )}
          </div>
        )}

        {screen === "times" && currentUser && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen("menu")}><ArrowLeft size={16} /> VOLTAR</button>
            <h2 className="title">Times</h2>

            {!currentUser.is_admin ? (
              <div className="msg-error"><AlertCircle size={15} />Só o Administrador pode cadastrar times. Você pode ver a lista abaixo.</div>
            ) : (
              <>
                {clubeErro && <div className="msg-error"><AlertCircle size={15} />{clubeErro}</div>}
                <div className="field">
                  <label><Shield size={12} /> Nome do time</label>
                  <div className="input-wrap">
                    <input value={nomeClubeForm} onChange={(e) => setNomeClubeForm(e.target.value)} placeholder="Ex: Atlético-GO" />
                  </div>
                </div>
                <div className="field">
                  <label><Camera size={12} /> Escudo do time</label>
                  <input ref={fileInputClubeRef} type="file" accept="image/*" onChange={handleEscudoClube} style={{ display: "none" }} />
                  <button type="button" className="btn-secundario" onClick={() => fileInputClubeRef.current?.click()}>
                    <Camera size={14} /> {escudoClubeForm ? "Trocar imagem" : "Escolher imagem"}
                  </button>
                  {escudoClubeForm && (
                    <div className="escudo-preview-wrap">
                      <img className="escudo-preview" src={escudoClubeForm} alt="Prévia do escudo" />
                    </div>
                  )}
                </div>
                <button className="btn-primary" type="button" onClick={handleAdicionarClube} disabled={loadingClube}>
                  {loadingClube ? <><Loader2 size={16} className="spin" /> SALVANDO…</> : <><Check size={16} /> ADICIONAR TIME</>}
                </button>
              </>
            )}

            <div className="section-label" style={{ marginTop: 18 }}>
              <Shield size={13} /> Times cadastrados {loadingClubesLista && <Loader2 size={12} className="spin" />}
            </div>
            <div className="list">
              {clubes.length === 0 && <div className="log-empty">Nenhum time cadastrado ainda.</div>}
              {clubes.map((c) => {
                if (confirmarExclusaoClubeId === c.id) {
                  return (
                    <div className="list-item confirmar-exclusao" key={c.id}>
                      <span className="n">Apagar <strong>{c.nome}</strong>?</span>
                      <button className="btn-confirmar-sim" onClick={() => handleExcluirClube(c.id)} disabled={excluindoClubeId === c.id}>
                        {excluindoClubeId === c.id ? <Loader2 size={12} className="spin" /> : "Sim"}
                      </button>
                      <button className="btn-confirmar-nao" onClick={() => setConfirmarExclusaoClubeId(null)}>Não</button>
                    </div>
                  );
                }
                return (
                  <div key={c.id} className="clube-item">
                    {renderEscudo(c.id, c.nome, 40)}
                    <span className="clube-nome">{c.nome}</span>
                    {currentUser.is_admin && (
                      <button className="jogo-del" title="Apagar time" onClick={() => setConfirmarExclusaoClubeId(c.id)}><Trash2 size={15} /></button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {screen === "jogos" && currentUser && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen("menu")}><ArrowLeft size={16} /> VOLTAR</button>
            <h2 className="title">Jogos — {compNome}</h2>

            {!currentUser.is_admin || (compFinalizada && !ehDono) ? (
              <div className="msg-error"><AlertCircle size={15} />{compFinalizada && !ehDono ? "BOLÃO ENCERRADO — somente visualização." : "Só o Administrador pode cadastrar jogos. Você pode ver os jogos abaixo."}</div>
            ) : (
              <>
                {jogoErro && <div className="msg-error"><AlertCircle size={15} />{jogoErro}</div>}
                {!compFinalizada && (
                  <div className="tipo-jogo-seletor">
                    <button type="button" className={tipoJogoForm === "rodada" ? "ativo" : ""} onClick={() => setTipoJogoForm("rodada")}>Rodada normal</button>
                    <button type="button" className={tipoJogoForm === "fase" ? "ativo" : ""} onClick={() => setTipoJogoForm("fase")}>Fase extra (Play-off, Semifinal…)</button>
                  </div>
                )}
                {tipoJogoForm === "rodada" && !compFinalizada && (
                  <div className="field">
                    <label><Trophy size={12} /> Nome da rodada (opcional)</label>
                    <div className="input-wrap">
                      <input type="text" list="sugestoes-turno" value={nomeRodadaForm} maxLength={40}
                        onChange={(e) => setNomeRodadaForm(e.target.value)} placeholder="Ex.: 1º Turno" />
                      <datalist id="sugestoes-turno">
                        <option value="1º Turno" /><option value="2º Turno" /><option value="Turno Único" /><option value="Fase de Grupos" /><option value="Classificatória" />
                      </datalist>
                    </div>
                  </div>
                )}
                {tipoJogoForm === "fase" && !compFinalizada && (
                  <div className="field">
                    <label><Trophy size={12} /> Título da fase</label>
                    <div className="input-wrap">
                      <input type="text" list="sugestoes-fase" value={faseTituloForm} maxLength={40}
                        onChange={(e) => setFaseTituloForm(e.target.value)} placeholder="Ex.: Semifinal" />
                      <datalist id="sugestoes-fase">
                        <option value="Play-off" /><option value="Oitavas de Final" /><option value="Quartas de Final" />
                        <option value="Semifinal" /><option value="Final" /><option value="Jogo de Ida" /><option value="Jogo de Volta" />
                      </datalist>
                    </div>
                  </div>
                )}
                <div>
                  <div className="row-2">
                    <div className="field rodada-input" style={tipoJogoForm === "fase" ? { display: "none" } : undefined}>
                      <label><Hash size={12} /> Rodada</label>
                      <div className="input-wrap">
                        <input type="number" min="1" max={MAX_JOGOS} value={rodadaForm}
                          onChange={(e) => setRodadaForm(e.target.value)} placeholder="1" />
                      </div>
                    </div>
                    <div className="field data-input">
                      <label><Calendar size={12} /> Data</label>
                      <div className="input-wrap">
                        <input type="date" value={dataForm} onChange={(e) => setDataForm(e.target.value)} />
                      </div>
                    </div>
                    <div className="field hora-input">
                      <label><Clock size={12} /> Hora</label>
                      <div className="input-wrap">
                        <input type="time" value={horaForm} onChange={(e) => setHoraForm(e.target.value)} />
                      </div>
                    </div>
                  </div>
                  <div className="field">
                    <label><Shield size={12} /> Time mandante</label>
                    <div className="input-wrap select-wrap">
                      <select value={mandanteClubeIdForm} onChange={(e) => setMandanteClubeIdForm(e.target.value)}>
                        <option value="">Selecione o time…</option>
                        {clubes.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="field">
                    <label><Shield size={12} /> Time visitante</label>
                    <div className="input-wrap select-wrap">
                      <select value={visitanteClubeIdForm} onChange={(e) => setVisitanteClubeIdForm(e.target.value)}>
                        <option value="">Selecione o time…</option>
                        {clubes.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}
                      </select>
                    </div>
                    {clubes.length === 0 && (
                      <small className="dica-sem-clube">Nenhum time cadastrado ainda — cadastre primeiro na tela "Times".</small>
                    )}
                  </div>
                  <button className="btn-primary" type="button" onClick={handleAdicionarJogo} disabled={loadingJogo}>
                    {loadingJogo ? <><Loader2 size={16} className="spin" /> SALVANDO…</> : <><Check size={16} /> ADICIONAR JOGO</>}
                  </button>
                </div>
              </>
            )}

            <div className="section-label" style={{ marginTop: 18 }}>
              <ClipboardList size={13} /> Jogos cadastrados {loadingJogosLista && <Loader2 size={12} className="spin" />}
            </div>

            {jogos.length === 0 ? (
              <div className="log-empty">Nenhum jogo cadastrado ainda.</div>
            ) : (() => {
              const idx = Math.min(indiceJogoCarrossel, jogos.length - 1);
              const j = jogos[idx];
              const temResultado = j.resultadoMandante !== null && j.resultadoMandante !== undefined;
              const jaComecou = jogoJaComecou(j);
              return (
                <div className="jogo-carrossel">
                  <div className="carrossel-nav">
                    <button className="carrossel-seta" onClick={() => setIndiceJogoCarrossel((i) => Math.max(0, i - 1))} disabled={idx === 0}>
                      <ChevronLeft size={18} />
                    </button>
                    <span className="carrossel-rodada-pill">{rotuloJogo(j)}</span>
                    <button className="carrossel-seta" onClick={() => setIndiceJogoCarrossel((i) => Math.min(jogos.length - 1, i + 1))} disabled={idx === jogos.length - 1}>
                      <ChevronRight size={18} />
                    </button>
                  </div>

                  {confirmarExclusaoJogoId === j.id ? (
                    <div className="cartao-jogo">
                      <p style={{ textAlign: "center", marginBottom: 12, color: "var(--chalk)" }}>
                        Apagar <strong>{rotuloJogoCurto(j)} — {j.mandante} x {j.visitante}</strong>?
                      </p>
                      <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
                        <button className="btn-confirmar-sim" onClick={() => handleExcluirJogo(j.id)} disabled={excluindoJogoId === j.id}>
                          {excluindoJogoId === j.id ? <Loader2 size={12} className="spin" /> : "Sim"}
                        </button>
                        <button className="btn-confirmar-nao" onClick={() => setConfirmarExclusaoJogoId(null)}>Não</button>
                      </div>
                    </div>
                  ) : editJogoId === j.id ? (
                    <div className="cartao-jogo jogo-edicao">
                      <div className="comp-edicao-titulo">Alterar jogo — {rotuloJogo(j)}</div>
                      {editJogoErro && <div className="msg-error"><AlertCircle size={15} />{editJogoErro}</div>}
                      <div className="field">
                        <label><Trophy size={12} /> {j.rodada > MAX_JOGOS ? "Título da fase" : "Nome da rodada (opcional)"}</label>
                        <div className="input-wrap"><input type="text" value={editJogo.nome} maxLength={40} placeholder={j.rodada > MAX_JOGOS ? "Ex.: Semifinal" : "Ex.: 1º Turno"}
                          onChange={(e) => setEditJogo((o) => ({ ...o, nome: e.target.value }))} /></div>
                      </div>
                      <div className="row-2">
                        <div className="field data-input"><label><Calendar size={12} /> Data</label>
                          <div className="input-wrap"><input type="date" value={editJogo.data} onChange={(e) => setEditJogo((o) => ({ ...o, data: e.target.value }))} /></div></div>
                        <div className="field hora-input"><label><Clock size={12} /> Hora</label>
                          <div className="input-wrap"><input type="time" value={editJogo.hora} onChange={(e) => setEditJogo((o) => ({ ...o, hora: e.target.value }))} /></div></div>
                      </div>
                      <div className="field"><label><Shield size={12} /> Time mandante</label>
                        <div className="input-wrap select-wrap"><select value={editJogo.mandanteId} onChange={(e) => setEditJogo((o) => ({ ...o, mandanteId: e.target.value }))}>
                          <option value="">{j.mandante} (atual)</option>
                          {clubes.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}</select></div></div>
                      <div className="field"><label><Shield size={12} /> Time visitante</label>
                        <div className="input-wrap select-wrap"><select value={editJogo.visitanteId} onChange={(e) => setEditJogo((o) => ({ ...o, visitanteId: e.target.value }))}>
                          <option value="">{j.visitante} (atual)</option>
                          {clubes.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}</select></div></div>
                      <div className="comp-edicao-botoes">
                        <button className="btn-confirmar-sim" onClick={handleSalvarEdicaoJogo} disabled={editJogoOcupado}>
                          {editJogoOcupado ? <Loader2 size={12} className="spin" /> : <><Check size={12} /> Salvar alterações</>}
                        </button>
                        <button className="btn-confirmar-nao" onClick={() => setEditJogoId(null)}>Cancelar</button>
                      </div>
                    </div>
                  ) : (
                    <div className="cartao-jogo">
                      {currentUser.is_admin && !(compFinalizada && !ehDono) && (
                        <button className="cartao-jogo-apagar" title="Apagar jogo" onClick={() => setConfirmarExclusaoJogoId(j.id)}>
                          <Trash2 size={16} />
                        </button>
                      )}
                      <div className="cartao-jogo-data">{j.data?.split("-").reverse().join("/")} · {j.hora}</div>
                      <div className="cartao-jogo-confronto">
                        <div className="cartao-time">
                          {renderEscudo(j.mandanteClubeId, j.mandante, 56)}
                          <span className="cartao-time-nome">{j.mandante}</span>
                        </div>
                        <div className="cartao-placar">
                          <span className="cartao-placar-caixa">{temResultado ? j.resultadoMandante : "–"}</span>
                          <span className="cartao-placar-x">x</span>
                          <span className="cartao-placar-caixa">{temResultado ? j.resultadoVisitante : "–"}</span>
                        </div>
                        <div className="cartao-time">
                          {renderEscudo(j.visitanteClubeId, j.visitante, 56)}
                          <span className="cartao-time-nome">{j.visitante}</span>
                        </div>
                      </div>
                      {currentUser.is_admin && !(compFinalizada && !ehDono) && (
                        <button type="button" className="btn-liberar-mini btn-alterar-jogo" onClick={() => abrirEdicaoJogo(j)}>✎ Alterar jogo (data, hora, times, nome)</button>
                      )}
                      <span className="cartao-status">
                        {temResultado
                          ? `Resultado final: ${j.resultadoMandante} x ${j.resultadoVisitante}`
                          : jaComecou
                          ? "Encerrado — aguardando resultado"
                          : j.liberado
                          ? "🟢 Palpites liberados"
                          : "🔒 Palpites fechados"}
                      </span>
                    </div>
                  )}
                  <span className="carrossel-contador">{idx + 1} de {jogos.length}</span>
                </div>
              );
            })()}

            <div className="scoreboard">
              <span className="scoreboard-label">Jogos cadastrados</span>
              <span className="scoreboard-count">{String(jogos.filter((j) => j.rodada <= MAX_JOGOS).length).padStart(2, "0")}/{MAX_JOGOS}</span>
            </div>
          </div>
        )}

        {screen === "palpitesHub" && currentUser && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen("menu")}><ArrowLeft size={16} /> VOLTAR</button>
            <h2 className="title">Palpites</h2>
            <p className="pontuacao-legenda">Aposte no placar dos jogos ou veja os palpites de todos os participantes, rodada a rodada.</p>

            <button className="menu-item" onClick={() => { setParticipanteAlvoId(""); setScreen("palpites"); }}>
              <span className="menu-item-icon menu-item-3d"><Icone3D tipo="palpites" size={42} /></span>
              <span className="menu-item-text">
                <strong>Postar Palpites</strong>
                <small>Aposte no placar de cada jogo</small>
              </span>
              <ChevronRight size={16} />
            </button>
            <button className="menu-item" onClick={() => setScreen("palpitesVisualizar")}>
              <span className="menu-item-icon menu-item-3d"><Icone3D tipo="jogos" size={42} /></span>
              <span className="menu-item-text">
                <strong>Palpites de Todos</strong>
                <small>Veja o palpite de todo mundo em cada rodada já realizada</small>
              </span>
              <ChevronRight size={16} />
            </button>
            <button className="menu-item" onClick={() => { setRodadaSelecionadaId(""); setScreen("rodada"); }}>
              <span className="menu-item-icon menu-item-3d"><Icone3D tipo="grupo" size={42} /></span>
              <span className="menu-item-text">
                <strong>Palpites da Rodada</strong>
                <small>Veja quem já apostou em cada jogo</small>
              </span>
              <ChevronRight size={16} />
            </button>
          </div>
        )}

        {screen === "palpites" && currentUser && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen("palpitesHub")}><ArrowLeft size={16} /> VOLTAR</button>
            <h2 className="title">{participanteAlvoId ? "Palpites do participante" : "Postar Palpites"}</h2>

            {currentUser.is_admin && (
              <div className="field">
                <label><Users size={12} /> Registrar palpite em nome de</label>
                <div className="input-wrap select-wrap">
                  <select value={participanteAlvoId} onChange={(e) => setParticipanteAlvoId(e.target.value)}>
                    <option value="">Eu mesmo (Administrador)</option>
                    {[...usersComp].filter((u) => u.id !== currentUser.id).sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")).map((u) => (
                      <option key={u.id} value={u.id}>{u.nome}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {palpiteErro && <div className="msg-error"><AlertCircle size={15} />{palpiteErro}</div>}

            <div className="section-label">
              <Target size={13} /> Aposte no placar {(loadingJogosLista || loadingPalpites) && <Loader2 size={12} className="spin" />}
            </div>

            {jogos.length === 0 && !loadingJogosLista ? (
              <div className="log-empty">Nenhum jogo cadastrado ainda. Peça pro Administrador cadastrar os jogos.</div>
            ) : jogos.length > 0 && (() => {
              const idx = Math.min(indicePalpiteCarrossel, jogos.length - 1);
              const j = jogos[idx];
              const par = placaresForm[j.id] || { mandante: "", visitante: "" };
              const salvo = jogosSalvos[j.id];
              const jaComecou = jogoJaComecou(j);
              const naoLiberado = !j.liberado;
              const bolaoEncerrado = compFinalizada && !ehDono;
              const encerrado = ((jaComecou || naoLiberado) && !currentUser.is_admin) || bolaoEncerrado;
              return (
                <div className="jogo-carrossel">
                  <div className="carrossel-nav">
                    <button className="carrossel-seta" onClick={() => setIndicePalpiteCarrossel((i) => Math.max(0, i - 1))} disabled={idx === 0}>
                      <ChevronLeft size={18} />
                    </button>
                    <span className="carrossel-rodada-pill">{rotuloJogo(j)}</span>
                    <button className="carrossel-seta" onClick={() => setIndicePalpiteCarrossel((i) => Math.min(jogos.length - 1, i + 1))} disabled={idx === jogos.length - 1}>
                      <ChevronRight size={18} />
                    </button>
                  </div>

                  <div className="cartao-jogo">
                    <div className="cartao-jogo-data">{j.data?.split("-").reverse().join("/")} · {j.hora}</div>
                    <div className="cartao-jogo-confronto">
                      <div className="cartao-time">
                        {renderEscudo(j.mandanteClubeId, j.mandante, 56)}
                        <span className="cartao-time-nome">{j.mandante}</span>
                      </div>
                      <div className="cartao-placar">
                        <input
                          className="cartao-placar-caixa"
                          type="number" min="0" inputMode="numeric"
                          value={par.mandante}
                          onChange={(e) => atualizarPlacarForm(j.id, "mandante", e.target.value)}
                          placeholder="0" disabled={encerrado}
                        />
                        <span className="cartao-placar-x">x</span>
                        <input
                          className="cartao-placar-caixa"
                          type="number" min="0" inputMode="numeric"
                          value={par.visitante}
                          onChange={(e) => atualizarPlacarForm(j.id, "visitante", e.target.value)}
                          placeholder="0" disabled={encerrado}
                        />
                      </div>
                      <div className="cartao-time">
                        {renderEscudo(j.visitanteClubeId, j.visitante, 56)}
                        <span className="cartao-time-nome">{j.visitante}</span>
                      </div>
                    </div>

                    {encerrado ? (
                      <span className="cartao-status">
                        {bolaoEncerrado ? "BOLÃO ENCERRADO — somente visualização" : jaComecou ? "Jogo já começou — palpites encerrados" : "Aguardando o Administrador liberar essa rodada"}
                      </span>
                    ) : (
                      <label className="inbox-opcao">
                        <input type="checkbox" checked={!!inboxForm[j.id]}
                          onChange={(e) => { setInboxForm((prev) => ({ ...prev, [j.id]: e.target.checked })); setJogosSalvos((prev) => ({ ...prev, [j.id]: false })); }} />
                        <span><strong>POSTAR IN-BOX</strong><small>Oculta o seu placar<br />dos outros até<br />o jogo começar</small></span>
                      </label>
                    )}
                    {!encerrado && (
                      <button
                        className={`btn-palpite ${salvo ? "salvo" : ""}`}
                        style={{ marginTop: 16 }}
                        onClick={() => handleSalvarPalpite(j.id)}
                        disabled={salvandoJogoId === j.id}
                      >
                        {salvandoJogoId === j.id ? (
                          <><Loader2 size={13} className="spin" /> Salvando…</>
                        ) : salvo ? (
                          <><Check size={13} /> Palpite salvo</>
                        ) : (
                          "Salvar palpite"
                        )}
                      </button>
                    )}
                    {salvo && inboxForm[j.id] && <div className="inbox-valida">🔒 POSTAGEM IN-BOX VÁLIDA</div>}
                    {currentUser.is_admin && (
                      <button
                        className="btn-limpar-palpite"
                        onClick={() => handleLimparPalpite(j.id)}
                        disabled={salvandoJogoId === j.id}
                        title="Apaga o palpite salvo e volta o placar para vazio"
                      >
                        <Trash2 size={12} /> Limpar palpite (voltar a vazio)
                      </button>
                    )}
                  </div>
                  <span className="carrossel-contador">{idx + 1} de {jogos.length}</span>
                </div>
              );
            })()}
          </div>
        )}


        {screen === "palpitesVisualizar" && currentUser && (() => {
          const idx = rodadasVisualizacao.length > 0
            ? (rodadaVisualizarId
                ? Math.max(0, rodadasVisualizacao.findIndex((r) => r.id === rodadaVisualizarId))
                : rodadasVisualizacao.length - 1)
            : -1;
          const jogoAtual = idx >= 0 ? rodadasVisualizacao[idx] : null;
          return (
            <div className="screen">
              <button className="btn-voltar" onClick={() => setScreen("palpitesHub")}><ArrowLeft size={16} /> VOLTAR</button>
              <h2 className="title">Palpites de Todos</h2>

              {rodadasVisualizacao.length === 0 && !loadingVisualizacao && (
                <div className="log-empty">Ainda não há nenhuma rodada com resultado final registrado.</div>
              )}

              {rodadasVisualizacao.length > 0 && (
                <div className="carrossel-nav">
                  <button className="carrossel-seta" onClick={() => setRodadaVisualizarId(rodadasVisualizacao[Math.max(0, idx - 1)].id)} disabled={idx <= 0}>
                    <ChevronLeft size={18} />
                  </button>
                  <span className="carrossel-rodada-pill">
                    {jogoAtual ? rotuloJogo(jogoAtual) : "—"}
                  </span>
                  <button className="carrossel-seta" onClick={() => setRodadaVisualizarId(rodadasVisualizacao[Math.min(rodadasVisualizacao.length - 1, idx + 1)].id)} disabled={idx >= rodadasVisualizacao.length - 1}>
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}

              {loadingVisualizacao && <div className="log-empty"><Loader2 size={14} className="spin" /> Carregando…</div>}

              {jogoAtual && (
                <>
                <div className="viz-scroll-outer">
                <div className="viz-tabela-wrap">
                  <span className="viz-lateral">PALPITES DE TODOS</span>
                  <div className="viz-conteudo">
                    <div className="viz-cabecalho">
                      <div className="viz-cabecalho-topo">
                        <span className="viz-rodada-nome">{rotuloJogoLongo(jogoAtual)}</span>
                        <span className="viz-rodada-data">{jogoAtual.data?.split("-").reverse().join("/")} {jogoAtual.hora}</span>
                      </div>
                      <div className="viz-confronto-final">
                        <span className="viz-confronto-nomes">{jogoAtual.mandante} x {jogoAtual.visitante}</span>
                        <span className="viz-confronto-placar">{jogoAtual.resultadoMandante} x {jogoAtual.resultadoVisitante}</span>
                      </div>
                      <div className="viz-colunas-header">
                        <span className="viz-col-num">#</span>
                        <span className="viz-col-nome">Participantes</span>
                        <span className="viz-col-palpite">Palpite</span>
                        <span className="viz-col-pts">PTS</span>
                        <span className="viz-col-acum">Acum</span>
                      </div>
                    </div>
                    <div className="viz-linhas">
                      {jogoAtual.linhas.map((l, i) => {
                        const ptsClasse = l.isWO ? "pcor-wo"
                          : l.pontos === 6 ? "pcor-crav"
                          : l.pontos === 4 ? "pcor-x4"
                          : l.pontos === 3 ? "pcor-x3"
                          : l.pontos === 1 ? "pcor-x1"
                          : "pcor-0";
                        return (
                          <div className={`viz-linha ${i % 2 === 0 ? "viz-linha-par" : ""}`} key={l.participanteId}>
                            <span className="viz-col-num">{i + 1}</span>
                            <span className="viz-col-nome" title={l.nome}>{l.nome}</span>
                            <span className={`viz-col-palpite ${l.isWO ? "viz-palpite-wo" : ""}`}>
                              {l.isWO ? "WO x WO" : l.oculto ? "✱ x ✱" : `${l.placarMandante} x ${l.placarVisitante}`}
                            </span>
                            <span className={`viz-col-pts pcor-badge ${ptsClasse}`}>{l.isWO ? "WO" : l.pontos}</span>
                            <span className="viz-col-acum">{l.acumulado}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
                </div>
                <button className="btn-tela-cheia" type="button" onClick={() => abrirTelaCheia("palpites")}>
                  <ExternalLink size={14} /> Ver em tela cheia
                </button>
                </>
              )}
            </div>
          );
        })()}

        {screen === "rodada" && currentUser && (() => {
          const idx = jogos.length > 0 ? Math.max(0, jogos.findIndex((j) => j.id === rodadaSelecionadaId)) : -1;
          const jogoAtual = idx >= 0 ? jogos[idx] : null;
          return (
            <div className="screen">
              <button className="btn-voltar" onClick={() => setScreen("palpitesHub")}><ArrowLeft size={16} /> VOLTAR</button>
              <h2 className="title">Palpites da Rodada</h2>

              {jogos.length === 0 && <div className="log-empty">Nenhum jogo cadastrado ainda.</div>}

              {jogos.length > 0 && (
                <div className="carrossel-nav">
                  <button className="carrossel-seta" onClick={() => setRodadaSelecionadaId(jogos[Math.max(0, idx - 1)].id)} disabled={idx <= 0}>
                    <ChevronLeft size={18} />
                  </button>
                  <span className="carrossel-rodada-pill">
                    {jogoAtual ? rotuloJogo(jogoAtual) : "—"}
                  </span>
                  <button className="carrossel-seta" onClick={() => setRodadaSelecionadaId(jogos[Math.min(jogos.length - 1, idx + 1)].id)} disabled={idx >= jogos.length - 1}>
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}

              {loadingRodada && <div className="log-empty"><Loader2 size={14} className="spin" /> Carregando…</div>}

              {jogoAtual && !loadingRodada && (
                <div className="rod-scroll-outer">
                  <div className="rod-tabela-wrap">
                    <span className="rod-lateral">PALPITES DA RODADA</span>
                    <div className="rod-conteudo">
                      <div className="rod-cabecalho">
                        <div className="rod-cabecalho-topo">
                          <span className="rod-rodada-nome">{rotuloJogoLongo(jogoAtual)}</span>
                          <span className="rod-rodada-data">{jogoAtual.data?.split("-").reverse().join("/")} {jogoAtual.hora}</span>
                        </div>
                        <div className="rod-confronto-final">
                          <span className="rod-confronto-nomes">{jogoAtual.mandante} x {jogoAtual.visitante}</span>
                          {jogoAtual.resultadoMandante !== null && jogoAtual.resultadoMandante !== undefined && (
                            <span className="rod-confronto-placar">{jogoAtual.resultadoMandante} x {jogoAtual.resultadoVisitante}</span>
                          )}
                        </div>
                        <div className="rod-colunas-header">
                          <span className="rod-col-num">#</span>
                          <span className="rod-col-nome">Participantes</span>
                          <span className="rod-col-palpite">Palpite</span>
                        </div>
                      </div>
                      {rodadaTodos.some((p) => p.oculto) && <div className="inbox-legenda">🔒 ✱ x ✱ = POSTAGEM IN-BOX VÁLIDA<br />O placar aparece<br />quando o jogo começar</div>}
                      <div className="rod-linhas">
                        {rodadaTodos.map((p, i) => (
                          <div className={`rod-linha ${i % 2 === 0 ? "rod-linha-par" : ""}`} key={i}>
                            <span className="rod-col-num">{i + 1}</span>
                            <span className="rod-col-nome" title={p.nome}>{p.nome}</span>
                            <span className="rod-col-palpite">
                              {p.registrado ? (p.oculto ? <span className="inbox-oculto" title="POSTAGEM IN-BOX VÁLIDA">✱ x ✱</span> : `${p.placarMandante} x ${p.placarVisitante}`) : ""}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {jogoAtual && !loadingRodada && (
                <button className="btn-tela-cheia" type="button" onClick={() => abrirTelaCheia("rodada")}>
                  <ExternalLink size={14} /> Ver em tela cheia
                </button>
              )}
            </div>
          );
        })()}

        {screen === "pontuacao" && currentUser && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen("menu")}><ArrowLeft size={16} /> VOLTAR</button>
            <h2 className="title">Pontuação</h2>
            <p className="pontuacao-legenda">
              Cravada = 6 pts &nbsp;·&nbsp; Vencedor + gols = 4 pts &nbsp;·&nbsp; Vencedor/Empate = 3 pts &nbsp;·&nbsp; Só os gols = 1 pt
            </p>

            {loadingPontuacao && <div className="log-empty"><Loader2 size={14} className="spin" /> Carregando…</div>}

            {classificacao.length === 0 && !loadingPontuacao && (
              <div className="log-empty">Ainda não há jogos com resultado final registrado.</div>
            )}

            {classificacao.length > 0 && (
              <>
              <div className="clx-scroll-outer">
              <div className="clx-tabela-wrap">
                <span className="clx-lateral">PONTUAÇÃO</span>
                <div className="clx-conteudo">
                  <div className="clx-cabecalho">
                    <div className="clx-cabecalho-topo">
                      <span className="clx-titulo-principal" style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 4, textAlign: "center" }}>{renderLogoComp(compAtiva, 44)}<span>{compNome}</span></span>
                      <span className="clx-titulo-sub">Participantes — Pontuação</span>
                    </div>
                    <div className="clx-colunas-header clx-grid-pontuacao">
                      <span className="clx-h-nome"></span>
                      <span className="clx-h-pontos">PTS</span>
                      <span className="clx-h-tipo">CRAV</span>
                      <span className="clx-h-tipo">X 4</span>
                      <span className="clx-h-tipo">X 3</span>
                      <span className="clx-h-tipo">X 1</span>
                      <span className="clx-h-tipo">X 0</span>
                      <span className="clx-h-tipo">WO</span>
                    </div>
                  </div>
                  <div className="clx-linhas">
                    {[...classificacao].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")).map((c, i) => (
                      <div className={`clx-linha clx-grid-pontuacao ${i % 2 === 0 ? "clx-linha-par" : ""}`} key={c.id}>
                        <span className="clx-col-nome" title={c.nome}>{c.nome}</span>
                        <span className="clx-col-pontos pcor-badge pcor-pts">{c.pontos}</span>
                        <span className="clx-col-num-tipo pcor-badge pcor-crav">{c.cravadas}</span>
                        <span className="clx-col-num-tipo pcor-badge pcor-x4">{c.quatro}</span>
                        <span className="clx-col-num-tipo pcor-badge pcor-x3">{c.tres}</span>
                        <span className="clx-col-num-tipo pcor-badge pcor-x1">{c.um}</span>
                        <span className="clx-col-num-tipo pcor-badge pcor-0">{c.zero}</span>
                        <span className="clx-col-num-tipo pcor-badge pcor-wo">{c.wo}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              </div>
              <button className="btn-tela-cheia" type="button" onClick={() => abrirTelaCheia("pontuacao")}>
                <ExternalLink size={14} /> Ver em tela cheia
              </button>
              </>
            )}
          </div>
        )}

        {screen === "classificacaoLista" && currentUser && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen("menu")}><ArrowLeft size={16} /> VOLTAR</button>
            <h2 className="title">Classificação</h2>

            {loadingPontuacao && <div className="log-empty"><Loader2 size={14} className="spin" /> Carregando…</div>}

            {classificacao.length === 0 && !loadingPontuacao && (
              <div className="log-empty">Ainda não há jogos com resultado final registrado.</div>
            )}

            {classificacao.length > 0 && (
              <>
              <div className="clx-scroll-outer">
              <div className="clx-tabela-wrap">
                <span className="clx-lateral">CLASSIFICAÇÃO</span>
                <div className="clx-conteudo">
                  <div className="clx-cabecalho">
                    <div className="clx-cabecalho-topo">
                      <span className="clx-titulo-principal" style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 4, textAlign: "center" }}>{renderLogoComp(compAtiva, 44)}<span>{compNome}</span></span>
                      <span className="clx-titulo-sub">{compFinalizada ? "★ CLASSIFICAÇÃO FINAL ★" : "Participantes - Classificação"}</span>
                    </div>
                    <div className="clx-colunas-header clx-grid-classificacao">
                      <span className="clx-h-num"></span>
                      <span className="clx-h-nome"></span>
                      <span className="clx-h-pontos">PTS</span>
                      <span className="clx-h-tipo">CRAV</span>
                      <span className="clx-h-tipo">X 4</span>
                      <span className="clx-h-tipo">X 3</span>
                      <span className="clx-h-tipo">X 1</span>
                    </div>
                  </div>
                  <div className="clx-linhas">
                    {classificacao.map((c, i) => {
                      const total = classificacao.length;
                      const top4 = i < 4;
                      const ultimos4 = !top4 && total > 4 && i >= total - 4;
                      const posClasse = top4 ? "clx-pos-alta" : ultimos4 ? "clx-pos-baixa" : "clx-pos-media";
                      const nomeClasse = top4 ? "clx-nome-alta" : ultimos4 ? "clx-nome-baixa" : "";
                      return (
                        <div className={`clx-linha clx-grid-classificacao ${i % 2 === 0 ? "clx-linha-par" : ""}`} key={c.id}>
                          <span className={`clx-col-num ${posClasse}`}>{i + 1}</span>
                          <span className={`clx-col-nome ${nomeClasse}`} title={c.nome}>{c.nome}</span>
                          <span className="clx-col-pontos pcor-badge pcor-pts">{c.pontos}</span>
                          <span className="clx-col-num-tipo pcor-badge pcor-crav">{c.cravadas}</span>
                          <span className="clx-col-num-tipo pcor-badge pcor-x4">{c.quatro}</span>
                          <span className="clx-col-num-tipo pcor-badge pcor-x3">{c.tres}</span>
                          <span className="clx-col-num-tipo pcor-badge pcor-x1">{c.um}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              </div>
              <button className="btn-tela-cheia" type="button" onClick={() => abrirTelaCheia("classificacao")}>
                <ExternalLink size={14} /> Ver em tela cheia
              </button>
              </>
            )}
          </div>
        )}

        {screen === "desempenho" && currentUser && (() => {
          // reforça aqui, na exibição, a ordem por pontuação (maior pra menor) — não depende só do
          // que a API já manda ordenado, garantindo que gráfico, legenda e tooltip nunca fiquem alfabéticos
          const totalFinal = (s) => (s.valores.length ? s.valores[s.valores.length - 1] : 0);
          const seriesOrdenada = filtrarSeriesDesempenho([...evolucaoSeries].sort(
            (a, b) => totalFinal(b) - totalFinal(a) || a.nome.localeCompare(b.nome, "pt-BR")
          ));
          const dadosGrafico = evolucaoRodadas.map((r, idx) => {
            const ponto = { rodada: `R${r}` };
            seriesOrdenada.forEach((s) => { ponto[s.nome] = s.valores[idx]; });
            return ponto;
          });
          return (
            <div className="screen">
              <button className="btn-voltar" onClick={() => setScreen("menu")}><ArrowLeft size={16} /> VOLTAR</button>
              <h2 className="title">Desempenho</h2>
              <p className="pontuacao-legenda">
                {currentUser.is_admin && verTodosDesempenho
                  ? "Evolução da pontuação acumulada de todos os participantes, rodada a rodada."
                  : "Evolução da pontuação acumulada dos 10 primeiros colocados e a sua, rodada a rodada."}
              </p>
              {currentUser.is_admin && evolucaoSeries.length > 10 && (
                <button type="button" className="btn-confirmar-nao" style={{ marginBottom: 8 }} onClick={() => setVerTodosDesempenho((v) => !v)}>
                  {verTodosDesempenho ? "Mostrar só os 10 primeiros" : "Ver todos os participantes"}
                </button>
              )}

              {loadingDesempenho && <div className="log-empty"><Loader2 size={14} className="spin" /> Calculando evolução…</div>}
              {evolucaoRodadas.length === 0 && !loadingDesempenho && (
                <div className="log-empty">Ainda não há jogos com resultado final registrado.</div>
              )}

              {evolucaoRodadas.length > 0 && (
                <div className="grafico-wrap">
                  <ResponsiveContainer width="100%" height={230}>
                    <LineChart data={dadosGrafico} margin={{ top: 8, right: 10, left: -18, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(247,245,239,0.12)" />
                      <XAxis dataKey="rodada" tick={{ fill: "#C99C9C", fontSize: 10 }} axisLine={{ stroke: "rgba(247,245,239,0.2)" }} />
                      <YAxis tick={{ fill: "#C99C9C", fontSize: 10 }} axisLine={{ stroke: "rgba(247,245,239,0.2)" }} />
                      <Tooltip contentStyle={{ background: "#1a0808", border: "1px solid rgba(242,194,48,0.3)", fontSize: 12 }} />
                      {seriesOrdenada.map((s, i) => {
                        const emDestaque = !participanteDestacadoId || participanteDestacadoId === s.participanteId;
                        return (
                          <Line key={s.participanteId} type="monotone" dataKey={s.nome} stroke={corDesempenho(i, seriesOrdenada.length)}
                            strokeWidth={participanteDestacadoId === s.participanteId ? 3.5 : 2}
                            strokeOpacity={emDestaque ? 1 : 0.12}
                            dot={emDestaque ? { r: 2 } : false} activeDot={emDestaque ? { r: 4 } : false}
                            isAnimationActive={false} />
                        );
                      })}
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}

              {seriesOrdenada.length > 0 && (
                <>
                <p className="legenda-dica">
                  {participanteDestacadoId
                    ? "Toque de novo no nome pra voltar a ver todo mundo."
                    : "Com muita gente cadastrada as linhas se sobrepõem — toque no nome de alguém pra destacar só a linha dele."}
                </p>
                <div className="legenda-grafico">
                  {seriesOrdenada.map((s, i) => {
                    const emDestaque = !participanteDestacadoId || participanteDestacadoId === s.participanteId;
                    return (
                      <button
                        type="button"
                        className="legenda-item legenda-item-clicavel"
                        key={s.participanteId}
                        style={{ opacity: emDestaque ? 1 : 0.4 }}
                        onClick={() => setParticipanteDestacadoId((atual) => (atual === s.participanteId ? null : s.participanteId))}
                      >
                        <span className="legenda-dot" style={{ background: corDesempenho(i, seriesOrdenada.length) }} />
                        <span>{s.nome}</span>
                      </button>
                    );
                  })}
                </div>
                </>
              )}

              {evolucaoRodadas.length > 0 && (
                <button className="btn-tela-cheia" type="button" onClick={() => abrirTelaCheia("desempenho")}>
                  <ExternalLink size={14} /> Ver em tela cheia
                </button>
              )}
            </div>
          );
        })()}

        {screen === "hallDaFama" && currentUser && (() => {
          const top4Geral = hallGeral.slice(0, 4);
          const total = hallGeral.length;
          const ultimos4Geral = total > 4 ? hallGeral.slice(Math.max(4, total - 4)) : [];
          const idxRodada = hallPorRodada.length ? Math.min(indiceHallRodada, hallPorRodada.length - 1) : 0;
          const rodadaAtual = hallPorRodada[idxRodada];
          return (
            <div className="screen">
              <button className="btn-voltar" onClick={() => setScreen("menu")}><ArrowLeft size={16} /> VOLTAR</button>
              <h2 className="title title-centralizado">Hall da Fama</h2>

              {loadingHall && <div className="log-empty"><Loader2 size={14} className="spin" /> Calculando o Hall da Fama…</div>}
              {!loadingHall && hallGeral.length === 0 && (
                <div className="log-empty">Ainda não há jogos com resultado final registrado.</div>
              )}

              {!loadingHall && hallGeral.length > 0 && (
                <>
                  {/* -------- Pódio geral (fixo, do início até a rodada mais recente) -------- */}
                  <div className="hall-secao">
                    <div className="hall-titulo hall-titulo-ouro"><Icone3D tipo="hall" size={26} /> Hall da Fama — Geral</div>
                    {renderPodioTop4(top4Geral)}
                  </div>

                  {/* -------- Top 4 por rodada (navega com as setas) -------- */}
                  {rodadaAtual && (
                    <div className="hall-secao">
                      <div className="hall-titulo"><Icone3D tipo="campeao" size={26} /> Top 4 da Rodada</div>
                      <div className="carrossel-nav">
                        <button className="carrossel-seta" onClick={() => setIndiceHallRodada((i) => Math.max(0, i - 1))} disabled={idxRodada === 0}>
                          <ChevronLeft size={18} />
                        </button>
                        <span className="carrossel-rodada-pill">{rotuloRodadaNum(rodadaAtual.rodada)}</span>
                        <button className="carrossel-seta" onClick={() => setIndiceHallRodada((i) => Math.min(hallPorRodada.length - 1, i + 1))} disabled={idxRodada === hallPorRodada.length - 1}>
                          <ChevronRight size={18} />
                        </button>
                      </div>
                      {renderPodioTop4(rodadaAtual.top4, false)}
                      <span className="carrossel-contador">{idxRodada + 1} de {hallPorRodada.length}</span>
                    </div>
                  )}

                  {/* -------- Zona de rebaixamento (fixo, os 4 últimos do geral) -------- */}
                  {ultimos4Geral.length > 0 && (
                    <div className="hall-secao">
                      <div className="hall-titulo hall-titulo-rebaixamento">Zona de Rebaixamento</div>
                      <div className="hall-grid">
                        {ultimos4Geral.map((p) => {
                          const posicao = total - ultimos4Geral.length + ultimos4Geral.indexOf(p) + 1;
                          return (
                            <div className="hall-card hall-card-rebaixamento" key={p.id}>
                              <span className="hall-pos-badge hall-pos-badge-rebaixamento">{posicao}º</span>
                              <div className="hall-avatar">
                                {p.foto_url ? <img src={p.foto_url} alt={p.nome} /> : <Icone3D tipo="pessoa" size={46} />}
                              </div>
                              <span className="hall-nome" title={p.nome}>{p.nome}</span>
                              <span className="hall-pontos">{p.pontos} pts</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })()}

        {screen === "editarPerfil" && currentUser && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen(compAtivaId ? "menu" : "competicoesHome")}><ArrowLeft size={16} /> VOLTAR</button>
            <h2 className="title">Meu Perfil</h2>

            {perfilErro && <div className="msg-error"><AlertCircle size={15} />{perfilErro}</div>}
            {perfilSucesso && <div className="msg-sucesso"><Check size={15} />{perfilSucesso}</div>}

            <div className="foto-row">
              <div className="foto-circle">{fotoEdit ? <img src={fotoEdit} alt="Prévia" /> : <Icone3D tipo="camera" size={54} />}</div>
              <button type="button" className="foto-btn" onClick={() => fileInputEditRef.current && fileInputEditRef.current.click()}>
                <Camera size={14} /> {fotoEdit ? "Trocar foto" : "Adicionar foto"}
              </button>
              <input ref={fileInputEditRef} type="file" accept="image/*" onChange={handleFotoEdit} style={{ display: "none" }} />
            </div>

            <div className="field">
              <label><UserIcon size={12} /> Nome do jogador (login — não pode ser alterado)</label>
              <div className="input-wrap input-wrap-disabled"><UserIcon size={16} /><input value={currentUser.nome} disabled /></div>
            </div>
            <div className="field">
              <label><Phone size={12} /> Celular</label>
              <div className="input-wrap"><Phone size={16} /><input value={celularEdit} onChange={(e) => setCelularEdit(formatarCelular(e.target.value))} /></div>
            </div>
            <div className="field">
              <label><Mail size={12} /> E-mail (opcional)</label>
              <div className="input-wrap"><Mail size={16} /><input type="email" value={emailEdit} onChange={(e) => setEmailEdit(e.target.value)} /></div>
            </div>
            <div className="field">
              <label><Lock size={12} /> Nova senha (deixe em branco pra manter a atual)</label>
              <div className="input-wrap">
                <Lock size={16} />
                <input type={mostrarSenhaPerfil ? "text" : "password"} value={novaSenhaEdit} onChange={(e) => setNovaSenhaEdit(e.target.value)} placeholder="••••••" />
                <button type="button" className="btn-olho" onClick={() => setMostrarSenhaPerfil((v) => !v)} tabIndex={-1}>
                  {mostrarSenhaPerfil ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div className="field">
              <label><Lock size={12} /> Confirmar nova senha</label>
              <div className="input-wrap">
                <Lock size={16} />
                <input type={mostrarConfirmarSenhaPerfil ? "text" : "password"} value={confirmarNovaSenhaEdit} onChange={(e) => setConfirmarNovaSenhaEdit(e.target.value)} placeholder="••••••" />
                <button type="button" className="btn-olho" onClick={() => setMostrarConfirmarSenhaPerfil((v) => !v)} tabIndex={-1}>
                  {mostrarConfirmarSenhaPerfil ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button className="btn-primary" type="button" onClick={handleSalvarPerfil} disabled={loadingPerfil}>
              {loadingPerfil ? <><Loader2 size={16} className="spin" /> SALVANDO…</> : <><Save size={16} /> SALVAR ALTERAÇÕES</>}
            </button>

            {!ehDono && !ehVisitante && (
              <div className="zona-perigo">
                <div className="section-label">Excluir meu cadastro</div>
                {!confirmarExcluirCad ? (
                  <button className="btn-reset" onClick={() => setConfirmarExcluirCad(true)}>
                    <Trash2 size={15} /> Excluir meu cadastro
                  </button>
                ) : (
                  <div className="confirmar-reset-box">
                    <p>
                      Tem certeza? Seu <strong>acesso (login e senha), celular, e-mail e foto serão apagados</strong> e você
                      sai das competições que ainda estão abertas, com seus palpites apagados.
                    </p>
                    <p>
                      Nas competições <strong>já encerradas</strong>, seu <strong>nome e sua pontuação continuam</strong> na
                      classificação final. Não tem como desfazer.
                    </p>
                    <div className="field">
                      <label>Para confirmar, digite EXCLUIR</label>
                      <div className="input-wrap"><input value={excluirCadTexto} onChange={(e) => setExcluirCadTexto(e.target.value)} placeholder="EXCLUIR" /></div>
                    </div>
                    <div className="confirmar-reset-botoes">
                      <button className="btn-reset-confirmar" onClick={handleExcluirCadastro} disabled={excluindoCad || excluirCadTexto.trim().toUpperCase() !== "EXCLUIR"}>
                        {excluindoCad ? <><Loader2 size={14} className="spin" /> Excluindo…</> : "Sim, excluir meu cadastro"}
                      </button>
                      <button className="btn-reset-cancelar" onClick={() => { setConfirmarExcluirCad(false); setExcluirCadTexto(""); }}>Cancelar</button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {screen === "postarResultado" && currentUser && currentUser.is_admin && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen("menu")}><ArrowLeft size={16} /> VOLTAR</button>
            <h2 className="title">Postar Resultado</h2>
            <p className="pontuacao-legenda">
              Registre o placar final de cada rodada assim que o jogo terminar — é esse resultado que alimenta
              os cálculos de pontuação da rodada, a pontuação geral e a classificação.
            </p>

            {resultadoErro && <div className="msg-error"><AlertCircle size={15} />{resultadoErro}</div>}

            {jogos.length === 0 && <div className="log-empty">Nenhum jogo cadastrado ainda.</div>}

            {jogos.map((j) => {
              const temResultado = j.resultadoMandante !== null && j.resultadoMandante !== undefined;
              const resForm = resultadosForm[j.id] || {
                mandante: temResultado ? String(j.resultadoMandante) : "",
                visitante: temResultado ? String(j.resultadoVisitante) : "",
              };
              return (
                <div className="lib-rodada-card" key={j.id}>
                  <div className="lib-rodada-topo">
                    <span className="lib-rodada-confronto">{rotuloJogoCurto(j)} — {j.mandante} x {j.visitante}</span>
                  </div>
                  <div className="lib-rodada-data">{j.data?.split("-").reverse().join("/")} {j.hora}</div>

                  {temResultado ? (
                    <span className="tag-resultado">Resultado postado: {j.resultadoMandante} x {j.resultadoVisitante}</span>
                  ) : jogoJaComecou(j) ? (
                    <span className="tag-encerrado">Jogo já começou — poste o resultado assim que terminar</span>
                  ) : (
                    <span className="lib-status-fechado">Aguardando o início do jogo</span>
                  )}

                  <div className="palpite-confronto" style={{ marginTop: 10 }}>
                    <span className="palpite-time">{j.mandante}</span>
                    <input className="placar-input" type="number" min="0" inputMode="numeric"
                      value={resForm.mandante}
                      onChange={(e) => atualizarResultadoForm(j.id, "mandante", e.target.value, resForm)} placeholder="0" />
                    <span className="palpite-x">x</span>
                    <input className="placar-input" type="number" min="0" inputMode="numeric"
                      value={resForm.visitante}
                      onChange={(e) => atualizarResultadoForm(j.id, "visitante", e.target.value, resForm)} placeholder="0" />
                    <span className="palpite-time palpite-time-dir">{j.visitante}</span>
                  </div>
                  <button className="btn-salvar-resultado" onClick={() => handleSalvarResultado(j.id)} disabled={salvandoResultadoId === j.id}>
                    {salvandoResultadoId === j.id
                      ? <><Loader2 size={13} className="spin" /> Salvando…</>
                      : <><Save size={13} /> {temResultado ? "Atualizar resultado" : "Salvar resultado final"}</>}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {screen === "liberarPalpites" && currentUser && currentUser.is_admin && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen("menu")}><ArrowLeft size={16} /> VOLTAR</button>
            <h2 className="title">Liberar Palpites</h2>
            <p className="pontuacao-legenda">Libere a rodada em que os participantes podem apostar e avise quem ainda não postou.</p>

            {liberarErro && <div className="msg-error"><AlertCircle size={15} />{liberarErro}</div>}

            {jogos.length === 0 && <div className="log-empty">Nenhum jogo cadastrado ainda.</div>}

            {jogos.map((j) => (
              <div className="lib-rodada-card" key={j.id}>
                <div className="lib-rodada-topo">
                  <span className="lib-rodada-confronto">{rotuloJogoCurto(j)} — {j.mandante} x {j.visitante}</span>
                </div>
                <div className="lib-rodada-data">{j.data?.split("-").reverse().join("/")} {j.hora}</div>
                <div className="lib-rodada-status">
                  {j.liberado
                    ? <span className="lib-status-liberado">🟢 Liberada</span>
                    : <span className="lib-status-fechado">🔴 Fechada</span>}
                </div>

                <div className="lib-rodada-botoes">
                  {j.liberado ? (
                    <button className="btn-fechar" onClick={() => handleLiberarRodada(j.id, false)} disabled={loadingLiberar}>
                      {loadingLiberar ? <Loader2 size={13} className="spin" /> : "Fechar rodada"}
                    </button>
                  ) : (
                    <button className="btn-liberar" onClick={() => handleLiberarRodada(j.id, true)} disabled={loadingLiberar}>
                      {loadingLiberar ? <Loader2 size={13} className="spin" /> : <><Check size={14} /> LIBERAR RODADA</>}
                    </button>
                  )}
                </div>

                <button
                  className="btn-whatsapp"
                  type="button"
                  onClick={() => handleCopiarWhatsApp(j)}
                  disabled={gerandoWhatsAppId === j.id}
                >
                  {gerandoWhatsAppId === j.id
                    ? <Loader2 size={13} className="spin" />
                    : <><MessageCircle size={14} /> Copiar lista para o WhatsApp</>}
                </button>

                {textoWhatsAppId === j.id && (
                  <div className="whatsapp-box">
                    <textarea
                      className="whatsapp-texto"
                      readOnly
                      value={textoWhatsApp}
                      onFocus={(e) => e.target.select()}
                    />
                    <div className="whatsapp-acoes">
                      <button
                        type="button"
                        className="btn-copiar-mini"
                        onClick={async () => {
                          try {
                            await navigator.clipboard.writeText(textoWhatsApp);
                            setCopiadoWhatsApp(true);
                          } catch {
                            // se falhar, o texto já está selecionável na caixa acima
                          }
                        }}
                      >
                        <Copy size={13} /> Copiar
                      </button>
                      <a
                        className="link-whatsapp"
                        href={`https://wa.me/?text=${encodeURIComponent(textoWhatsApp)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle size={13} /> Abrir no WhatsApp
                      </a>
                    </div>
                    {copiadoWhatsApp && (
                      <span className="copiado-tag"><Check size={11} /> Copiado pra área de transferência!</span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {screen === "backup" && currentUser && ehDono && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen("menu")}><ArrowLeft size={16} /> VOLTAR</button>
            <h2 className="title">Exportar / Importar dados</h2>
            <p className="pontuacao-legenda">
              Toda vez que o app é republicado, os dados ficam guardados num banco novo e separado do link antigo.
              Use esta tela pra levar os dados de um link pro outro.
            </p>

            <div className="backup-section">
              <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}><Icone3D tipo="backup" size={28} /> Exportar (deste link)</h3>
              <p className="backup-hint">
                Gera um texto com todos os participantes, jogos e palpites cadastrados aqui. Copie e guarde —
                você vai colar isso na tela de Importar do link novo.
              </p>
              <button className="btn-primary" type="button" onClick={handleExportarDados} disabled={loadingExport}>
                {loadingExport ? <><Loader2 size={16} className="spin" /> GERANDO…</> : <><Copy size={16} /> GERAR E COPIAR DADOS</>}
              </button>
              {textoExportado && (
                <>
                  <textarea
                    className="backup-textarea"
                    style={{ marginTop: 10 }}
                    readOnly
                    value={textoExportado}
                    onFocus={(e) => e.target.select()}
                  />
                  {copiadoExport && (
                    <span className="copiado-tag"><Check size={11} /> Copiado pra área de transferência!</span>
                  )}
                </>
              )}
            </div>

            <div className="backup-section">
              <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}><Icone3D tipo="backup" size={28} /> Importar (de outro link)</h3>
              <div className="backup-aviso">
                <AlertCircle size={14} />
                <span>Atenção: importar <strong>sobrescreve</strong> todos os participantes, jogos e palpites que já estão neste link.</span>
              </div>
              {importErro && <div className="msg-error"><AlertCircle size={15} />{importErro}</div>}
              {importSucesso && <div className="msg-sucesso"><Check size={15} />{importSucesso}</div>}
              <textarea
                className="backup-textarea"
                placeholder="Cole aqui o texto exportado do link antigo…"
                value={textoImportar}
                onChange={(e) => setTextoImportar(e.target.value)}
              />
              <button className="btn-primary" style={{ marginTop: 10 }} type="button" onClick={handleImportarDados} disabled={loadingImport}>
                {loadingImport ? <><Loader2 size={16} className="spin" /> IMPORTANDO…</> : <><Save size={16} /> IMPORTAR DADOS</>}
              </button>
            </div>
          </div>
        )}

      </div>

      {telaCheiaTipo === "palpites" && (() => {
        const jogoAtual = rodadasVisualizacao.find((r) => r.id === rodadaVisualizarId)
          || rodadasVisualizacao[rodadasVisualizacao.length - 1];
        if (!jogoAtual) return null;
        return (
          <div className="tela-cheia-overlay" onClick={fecharTelaCheia}>
            <div className="tela-cheia-modal" onClick={(e) => e.stopPropagation()}>
              <div className="tela-cheia-topo">
                <strong>Palpites de Todos</strong>
                <button className="tela-cheia-fechar" onClick={fecharTelaCheia}><X size={17} /></button>
              </div>
              <div className="tela-cheia-scroll">
                <div className="viz-tabela-wrap">
                  <span className="viz-lateral">PALPITES DE TODOS</span>
                  <div className="viz-conteudo">
                    <div className="viz-cabecalho">
                      <div className="viz-cabecalho-topo">
                        <span className="viz-rodada-nome">{rotuloJogoLongo(jogoAtual)}</span>
                        <span className="viz-rodada-data">{jogoAtual.data?.split("-").reverse().join("/")} {jogoAtual.hora}</span>
                      </div>
                      <div className="viz-confronto-final">
                        <span className="viz-confronto-nomes">{jogoAtual.mandante} x {jogoAtual.visitante}</span>
                        <span className="viz-confronto-placar">{jogoAtual.resultadoMandante} x {jogoAtual.resultadoVisitante}</span>
                      </div>
                      <div className="viz-colunas-header">
                        <span className="viz-col-num">#</span>
                        <span className="viz-col-nome">Participantes</span>
                        <span className="viz-col-palpite">Palpite</span>
                        <span className="viz-col-pts">PTS</span>
                        <span className="viz-col-acum">Acum</span>
                      </div>
                    </div>
                    <div className="viz-linhas">
                      {jogoAtual.linhas.map((l, i) => {
                        const ptsClasse = l.isWO ? "pcor-wo"
                          : l.pontos === 6 ? "pcor-crav"
                          : l.pontos === 4 ? "pcor-x4"
                          : l.pontos === 3 ? "pcor-x3"
                          : l.pontos === 1 ? "pcor-x1"
                          : "pcor-0";
                        return (
                          <div className={`viz-linha ${i % 2 === 0 ? "viz-linha-par" : ""}`} key={l.participanteId}>
                            <span className="viz-col-num">{i + 1}</span>
                            <span className="viz-col-nome" title={l.nome}>{l.nome}</span>
                            <span className={`viz-col-palpite ${l.isWO ? "viz-palpite-wo" : ""}`}>
                              {l.isWO ? "WO x WO" : l.oculto ? "✱ x ✱" : `${l.placarMandante} x ${l.placarVisitante}`}
                            </span>
                            <span className={`viz-col-pts pcor-badge ${ptsClasse}`}>{l.isWO ? "WO" : l.pontos}</span>
                            <span className="viz-col-acum">{l.acumulado}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {telaCheiaTipo === "rodada" && (() => {
        const jogoAtual = jogos.find((j) => j.id === rodadaSelecionadaId);
        if (!jogoAtual) return null;
        return (
          <div className="tela-cheia-overlay" onClick={fecharTelaCheia}>
            <div className="tela-cheia-modal" onClick={(e) => e.stopPropagation()}>
              <div className="tela-cheia-topo">
                <strong>Palpites da Rodada</strong>
                <button className="tela-cheia-fechar" onClick={fecharTelaCheia}><X size={17} /></button>
              </div>
              <div className="tela-cheia-scroll">
                <div className="rod-tabela-wrap">
                  <span className="rod-lateral">PALPITES DA RODADA</span>
                  <div className="rod-conteudo">
                    <div className="rod-cabecalho">
                      <div className="rod-cabecalho-topo">
                        <span className="rod-rodada-nome">{rotuloJogoLongo(jogoAtual)}</span>
                        <span className="rod-rodada-data">{jogoAtual.data?.split("-").reverse().join("/")} {jogoAtual.hora}</span>
                      </div>
                      <div className="rod-confronto-final">
                        <span className="rod-confronto-nomes">{jogoAtual.mandante} x {jogoAtual.visitante}</span>
                        {jogoAtual.resultadoMandante !== null && jogoAtual.resultadoMandante !== undefined && (
                          <span className="rod-confronto-placar">{jogoAtual.resultadoMandante} x {jogoAtual.resultadoVisitante}</span>
                        )}
                      </div>
                      <div className="rod-colunas-header">
                        <span className="rod-col-num">#</span>
                        <span className="rod-col-nome">Participantes</span>
                        <span className="rod-col-palpite">Palpite</span>
                      </div>
                    </div>
                    {rodadaTodos.some((p) => p.oculto) && <div className="inbox-legenda">🔒 ✱ x ✱ = POSTAGEM IN-BOX VÁLIDA<br />O placar aparece<br />quando o jogo começar</div>}
                    <div className="rod-linhas">
                      {rodadaTodos.map((p, i) => (
                        <div className={`rod-linha ${i % 2 === 0 ? "rod-linha-par" : ""}`} key={i}>
                          <span className="rod-col-num">{i + 1}</span>
                          <span className="rod-col-nome" title={p.nome}>{p.nome}</span>
                          <span className="rod-col-palpite">
                            {p.registrado ? (p.oculto ? <span className="inbox-oculto" title="POSTAGEM IN-BOX VÁLIDA">✱ x ✱</span> : `${p.placarMandante} x ${p.placarVisitante}`) : ""}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {telaCheiaTipo === "classificacao" && (
        <div className="tela-cheia-overlay" onClick={fecharTelaCheia}>
          <div className="tela-cheia-modal" onClick={(e) => e.stopPropagation()}>
            <div className="tela-cheia-topo">
              <strong>Classificação</strong>
              <button className="tela-cheia-fechar" onClick={fecharTelaCheia}><X size={17} /></button>
            </div>
            <div className="tela-cheia-scroll">
              <div className="clx-tabela-wrap">
                <span className="clx-lateral">CLASSIFICAÇÃO</span>
                <div className="clx-conteudo">
                  <div className="clx-cabecalho">
                    <div className="clx-cabecalho-topo">
                      <span className="clx-titulo-principal" style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 4, textAlign: "center" }}>{renderLogoComp(compAtiva, 44)}<span>{compNome}</span></span>
                      <span className="clx-titulo-sub">{compFinalizada ? "★ CLASSIFICAÇÃO FINAL ★" : "Participantes - Classificação"}</span>
                    </div>
                    <div className="clx-colunas-header clx-grid-classificacao">
                      <span className="clx-h-num"></span>
                      <span className="clx-h-nome"></span>
                      <span className="clx-h-pontos">PTS</span>
                      <span className="clx-h-tipo">CRAV</span>
                      <span className="clx-h-tipo">X 4</span>
                      <span className="clx-h-tipo">X 3</span>
                      <span className="clx-h-tipo">X 1</span>
                    </div>
                  </div>
                  <div className="clx-linhas">
                    {classificacao.map((c, i) => {
                      const total = classificacao.length;
                      const top4 = i < 4;
                      const ultimos4 = !top4 && total > 4 && i >= total - 4;
                      const posClasse = top4 ? "clx-pos-alta" : ultimos4 ? "clx-pos-baixa" : "clx-pos-media";
                      const nomeClasse = top4 ? "clx-nome-alta" : ultimos4 ? "clx-nome-baixa" : "";
                      return (
                        <div className={`clx-linha clx-grid-classificacao ${i % 2 === 0 ? "clx-linha-par" : ""}`} key={c.id}>
                          <span className={`clx-col-num ${posClasse}`}>{i + 1}</span>
                          <span className={`clx-col-nome ${nomeClasse}`} title={c.nome}>{c.nome}</span>
                          <span className="clx-col-pontos pcor-badge pcor-pts">{c.pontos}</span>
                          <span className="clx-col-num-tipo pcor-badge pcor-crav">{c.cravadas}</span>
                          <span className="clx-col-num-tipo pcor-badge pcor-x4">{c.quatro}</span>
                          <span className="clx-col-num-tipo pcor-badge pcor-x3">{c.tres}</span>
                          <span className="clx-col-num-tipo pcor-badge pcor-x1">{c.um}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {telaCheiaTipo === "pontuacao" && (
        <div className="tela-cheia-overlay" onClick={fecharTelaCheia}>
          <div className="tela-cheia-modal" onClick={(e) => e.stopPropagation()}>
            <div className="tela-cheia-topo">
              <strong>Pontuação</strong>
              <button className="tela-cheia-fechar" onClick={fecharTelaCheia}><X size={17} /></button>
            </div>
            <div className="tela-cheia-scroll">
              <div className="clx-tabela-wrap">
                <span className="clx-lateral">PONTUAÇÃO</span>
                <div className="clx-conteudo">
                  <div className="clx-cabecalho">
                    <div className="clx-cabecalho-topo">
                      <span className="clx-titulo-principal" style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 4, textAlign: "center" }}>{renderLogoComp(compAtiva, 44)}<span>{compNome}</span></span>
                      <span className="clx-titulo-sub">Participantes — Pontuação</span>
                    </div>
                    <div className="clx-colunas-header clx-grid-pontuacao">
                      <span className="clx-h-nome"></span>
                      <span className="clx-h-pontos">PTS</span>
                      <span className="clx-h-tipo">CRAV</span>
                      <span className="clx-h-tipo">X 4</span>
                      <span className="clx-h-tipo">X 3</span>
                      <span className="clx-h-tipo">X 1</span>
                      <span className="clx-h-tipo">X 0</span>
                      <span className="clx-h-tipo">WO</span>
                    </div>
                  </div>
                  <div className="clx-linhas">
                    {[...classificacao].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")).map((c, i) => (
                      <div className={`clx-linha clx-grid-pontuacao ${i % 2 === 0 ? "clx-linha-par" : ""}`} key={c.id}>
                        <span className="clx-col-nome" title={c.nome}>{c.nome}</span>
                        <span className="clx-col-pontos pcor-badge pcor-pts">{c.pontos}</span>
                        <span className="clx-col-num-tipo pcor-badge pcor-crav">{c.cravadas}</span>
                        <span className="clx-col-num-tipo pcor-badge pcor-x4">{c.quatro}</span>
                        <span className="clx-col-num-tipo pcor-badge pcor-x3">{c.tres}</span>
                        <span className="clx-col-num-tipo pcor-badge pcor-x1">{c.um}</span>
                        <span className="clx-col-num-tipo pcor-badge pcor-0">{c.zero}</span>
                        <span className="clx-col-num-tipo pcor-badge pcor-wo">{c.wo}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {telaCheiaTipo === "desempenho" && (() => {
        const totalFinal = (s) => (s.valores.length ? s.valores[s.valores.length - 1] : 0);
        const seriesOrdenada = filtrarSeriesDesempenho([...evolucaoSeries].sort(
          (a, b) => totalFinal(b) - totalFinal(a) || a.nome.localeCompare(b.nome, "pt-BR")
        ));
        const dadosGrafico = evolucaoRodadas.map((r, idx) => {
          const ponto = { rodada: `R${r}` };
          seriesOrdenada.forEach((s) => { ponto[s.nome] = s.valores[idx]; });
          return ponto;
        });
        return (
          <div className="tela-cheia-overlay dmax" onClick={fecharTelaCheia}>
            <div className="tela-cheia-modal-escuro" onClick={(e) => e.stopPropagation()}>
              <div className="tela-cheia-topo-escuro">
                <strong>Desempenho — evolução da pontuação</strong>
                <button className="tela-cheia-fechar-escuro" onClick={fecharTelaCheia}><X size={17} /></button>
              </div>
              <div className="desempenho-zoom-barra">
                <button type="button" onClick={() => setZoomDesempenho((z) => Math.max(1, +(z - 0.5).toFixed(1)))} disabled={zoomDesempenho <= 1}>−</button>
                <span>{Math.round(zoomDesempenho * 100)}%</span>
                <button type="button" onClick={() => setZoomDesempenho((z) => Math.min(6, +(z + 0.5).toFixed(1)))} disabled={zoomDesempenho >= 6}>+</button>
                <button type="button" onClick={() => setZoomDesempenho(1)}>Ajustar</button>
                <small>Arraste para navegar no gráfico</small>
              </div>
              <div className="tela-cheia-scroll">
                <div className="grafico-wrap-cheio desempenho-navega">
                  <div style={{ width: `${zoomDesempenho * 100}%` }}>
                  <ResponsiveContainer width="100%" height={Math.round(Math.max(320, (typeof window !== "undefined" ? window.innerHeight : 700) - 230) * (1 + (zoomDesempenho - 1) * 0.6))}>
                    <LineChart data={dadosGrafico} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(247,245,239,0.12)" />
                      <XAxis dataKey="rodada" tick={{ fill: "#C99C9C", fontSize: 11 }} axisLine={{ stroke: "rgba(247,245,239,0.2)" }} />
                      <YAxis tick={{ fill: "#C99C9C", fontSize: 11 }} axisLine={{ stroke: "rgba(247,245,239,0.2)" }} />
                      <Tooltip contentStyle={{ background: "#1a0808", border: "1px solid rgba(242,194,48,0.3)", fontSize: 12 }} />
                      {seriesOrdenada.map((s, i) => {
                        const emDestaque = !participanteDestacadoId || participanteDestacadoId === s.participanteId;
                        return (
                          <Line key={s.participanteId} type="monotone" dataKey={s.nome} stroke={corDesempenho(i, seriesOrdenada.length)}
                            strokeWidth={participanteDestacadoId === s.participanteId ? 4 : 2}
                            strokeOpacity={emDestaque ? 1 : 0.12}
                            dot={emDestaque ? { r: 2 } : false} activeDot={emDestaque ? { r: 5 } : false}
                            isAnimationActive={false} />
                        );
                      })}
                    </LineChart>
                  </ResponsiveContainer>
                  </div>
                </div>
                {seriesOrdenada.length > 0 && (
                  <>
                  <p className="legenda-dica">
                    {participanteDestacadoId
                      ? "Toque de novo no nome pra voltar a ver todo mundo."
                      : "Toque no nome de alguém pra destacar só a linha dele."}
                  </p>
                  <div className="legenda-grafico legenda-grafico-cheia">
                    {seriesOrdenada.map((s, i) => {
                      const emDestaque = !participanteDestacadoId || participanteDestacadoId === s.participanteId;
                      return (
                        <button
                          type="button"
                          className="legenda-item legenda-item-clicavel"
                          key={s.participanteId}
                          style={{ opacity: emDestaque ? 1 : 0.4 }}
                          onClick={() => setParticipanteDestacadoId((atual) => (atual === s.participanteId ? null : s.participanteId))}
                        >
                          <span className="legenda-dot" style={{ background: corDesempenho(i, seriesOrdenada.length) }} />
                          <span>{s.nome}</span>
                        </button>
                      );
                    })}
                  </div>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
