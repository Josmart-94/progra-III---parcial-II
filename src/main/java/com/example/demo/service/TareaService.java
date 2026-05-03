package com.example.demo.service;
import com.example.demo.model.Tarea;
import com.example.demo.repository.TareaRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TareaService {
private final TareaRepository repo;
public TareaService(TareaRepository repo){this.repo=repo;}
public List<Tarea> listar(){return repo.findAll();}
public Tarea guardar(Tarea t){return repo.save(t);}
public Tarea obtener(Long id){return repo.findById(id).orElse(null);}
public Tarea actualizar(Long id,Tarea n){
Tarea t=repo.findById(id).orElse(null);
if(t!=null){t.setTitulo(n.getTitulo());t.setDescripcion(n.getDescripcion());return repo.save(t);}
return null;}
public void eliminar(Long id){repo.deleteById(id);}
}