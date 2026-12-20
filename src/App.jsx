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
const DRAGAO_IMG = "data:image/jpeg;base64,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";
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
    if (screen !== "aprovarParticipantes" && screen !== "menu" && screen !== "competicoesHome" && screen !== "participantesBolao" && screen !== "competicoesAbertas") return;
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
          c.id === id && c.membros[currentUser.id] !== "aprovado" ? { ...c, membros: { ...c.membros, [currentUser.id]: "aprovado" } } : c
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

  // ---------- RESENHA DO BOLÃO (bate-papo da competição) ----------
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
    if (!texto || chatEnviando || !compAtivaRef.current) return;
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
        .chat-enviar { background: #F2C230; color: #1a1a1a; border: none; border-radius: 10px; width: 46px; cursor: pointer;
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
                {chatEnviando ? <Loader2 size={16} className="spin" /> : <ArrowRight size={18} />}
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
              <button className="menu-tile" onClick={abrirResenha}>
                <span className="menu-tile-icon"><Icone3D tipo="resenha" img={resenhaEscudo} /></span>
                <strong>Resenha do Bolão{chatNaoLidas > 0 && <span className="badge-nova">{chatNaoLidas > 99 ? "99+" : chatNaoLidas}</span>}</strong>
                <small>Bate-papo de todos</small>
              </button>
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
              <button className="btn-resenha" onClick={() => { setCompErro(""); setCompMsg(""); setScreen("competicoesAbertas"); }}>
                <Icone3D tipo="comps" size={52} />
                <span>COMPETIÇÕES ABERTAS</span>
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

        {screen === "competicoesAbertas" && currentUser && (
          <div className="screen">
            <button className="btn-voltar" onClick={() => setScreen("competicoesHome")}><ArrowLeft size={16} /> VOLTAR</button>
            <h2 className="title">Competições abertas</h2>
            {!currentUser.is_admin ? (
              <div className="msg-error"><AlertCircle size={15} />Só o Administrador ou a Comissão acessa essa tela.</div>
            ) : (
              <>
                {[["aberta", "🟢 ABERTAS AGORA", "Aceitam pedidos de participação."], ["nao_aberta", "🟡 AINDA NÃO ABERTAS", "Participantes ainda não podem pedir entrada."], ["encerrada", "🔴 ENCERRADAS", "Somente consulta."]].map(([sit, titulo, sub]) => {
                  const lista = competicoes.filter((c) => compSituacao(c) === sit);
                  return (
                    <div key={sit}>
                      <div className="section-label">{titulo} ({lista.length})</div>
                      <p className="pontuacao-legenda" style={{ marginTop: 0 }}>{sub}</p>
                      <div className="comp-lista-botoes comp-lista-livre">
                        {lista.length === 0 && <div className="log-empty">Nenhuma competição aqui.</div>}
                        {lista.map((c) => {
                          const qtd = Object.values(c.membros || {}).filter((v) => v === "aprovado").length;
                          const pend = Object.values(c.membros || {}).filter((v) => v === "pendente").length;
                          return (
                            <button className="btn-resenha comp-btn" key={c.id} onClick={() => entrarNaCompeticao(c.id)}>
                              {c.logo ? renderLogoComp(c, 38) : <Icone3D tipo="comps" size={38} />}
                              <span className="comp-btn-nome">
                                {c.nome}
                                <small className="comp-sub">{qtd}/{MAX_PARTICIPANTES} participantes{pend > 0 ? ` · ${pend} aguardando` : ""}</small>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
                <p className="pontuacao-legenda">Para abrir ou fechar as participações de uma competição, use a tela COMPETIÇÕES (botão Abrir / Fechar).</p>
              </>
            )}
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

                <div className="comp-lista-botoes comp-lista-livre">
                  {competicoes.map((c) => {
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
                            <small className="comp-sub">{qtd} participante(s){pend > 0 ? ` · ${pend} aguardando` : ""}{c.link ? " · 🌐 link da classificação cadastrado" : " · sem link da classificação"}</small>
                          </span>
                        </button>
                        <div className="comp-acoes">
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
