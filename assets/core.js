/* MFML core registry. Loaded first; data files call MFML.addTopic / addProblems / ... */
window.MFML = (function(){
  const M = {topics:{}, problems:[], pById:{}, formulas:[], quiz:[], mocks:[], visuals:{}, meta:null, expected:null};
  M.addTopic = t => { M.topics[t.id] = Object.assign(M.topics[t.id]||{}, t); };
  M.addProblems = arr => arr.forEach(p => { if(M.pById[p.id]){console.warn('dup problem id',p.id);return;} M.problems.push(p); M.pById[p.id]=p; });
  M.addFormulas = arr => arr.forEach(f => M.formulas.push(f));
  M.addQuiz = arr => arr.forEach(q => M.quiz.push(q));
  M.addMocks = arr => arr.forEach(m => M.mocks.push(m));
  M.addVisual = (name, fn) => { M.visuals[name] = fn; };
  return M;
})();
